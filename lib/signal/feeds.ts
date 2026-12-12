import "server-only";

import { unstable_cache } from "next/cache";
import { normalizeReleases, normalizeRss, orderSignals } from "./normalize";
import type { SignalArticle, SignalCategory } from "./types";

type Source = {
  id: string;
  publisher: string;
  category: SignalCategory;
  endpoint: string;
  format: "rss" | "releases";
  articleHost: string;
  articlePath: RegExp;
  topics?: readonly string[];
};

const sources: readonly Source[] = [
  {
    id: "openai", publisher: "OpenAI", category: "ai", format: "rss",
    endpoint: "https://openai.com/news/rss.xml",
    articleHost: "openai.com", articlePath: /^\/index\/[^/]+\/?$/,
    topics: ["Product", "Research", "Engineering", "Safety and Alignment"],
  },
  {
    id: "claude-code", publisher: "Claude Code", category: "tools", format: "releases",
    endpoint: "https://api.github.com/repos/anthropics/claude-code/releases?per_page=12",
    articleHost: "github.com", articlePath: /^\/anthropics\/claude-code\/releases\/tag\/[^/]+$/,
  },
  {
    id: "nextjs", publisher: "Next.js", category: "frameworks", format: "releases",
    endpoint: "https://api.github.com/repos/vercel/next.js/releases?per_page=100",
    articleHost: "github.com", articlePath: /^\/vercel\/next\.js\/releases\/tag\/[^/]+$/,
  },
  {
    id: "n8n", publisher: "n8n", category: "automation", format: "rss",
    endpoint: "https://blog.n8n.io/rss/",
    articleHost: "blog.n8n.io", articlePath: /^\/[a-z0-9][a-z0-9-]*\/?$/i,
  },
];

const refreshSeconds = 6 * 60 * 60;
const maxResponseBytes = 3 * 1024 * 1024;
const maxPerSource = 12;

type Snapshot = { articles: SignalArticle[]; updatedAt: string };

async function readBody(response: Response) {
  if (!response.body) throw new Error("Empty response");
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let body = "";
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) return body + decoder.decode();
      bytes += chunk.value.byteLength;
      if (bytes > maxResponseBytes) throw new Error("Response exceeds the feed size limit");
      body += decoder.decode(chunk.value, { stream: true });
    }
  } catch (error) {
    await reader.cancel().catch(() => undefined);
    throw error;
  } finally {
    reader.releaseLock();
  }
}

async function fetchSource(source: Source): Promise<Snapshot> {
  const response = await fetch(source.endpoint, {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(6500),
    headers: {
      "User-Agent": "RJ-Tolibas-Portfolio-Signal",
      Accept: source.format === "releases" ? "application/vnd.github+json" : "application/rss+xml, application/xml, text/xml",
    },
  });
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error(`${source.publisher} returned HTTP ${response.status}`);
  }
  const body = await readBody(response);
  const articles = source.format === "releases"
    ? normalizeReleases(JSON.parse(body) as unknown, source)
    : normalizeRss(body, source, source.topics);
  if (!articles.length) throw new Error(`${source.publisher} returned no usable articles`);
  return { articles: articles.slice(0, maxPerSource), updatedAt: new Date().toISOString() };
}

// Coalesce simultaneous misses and give a failing upstream a short per-instance cooldown.
// The durable data and six-hour stale behavior are handled by the Next.js Data Cache.
const pending = new Map<string, Promise<Snapshot>>();
const retryAfter = new Map<string, number>();

async function readSource(source: Source) {
  const existing = pending.get(source.id);
  if (existing) return existing;
  if ((retryAfter.get(source.id) ?? 0) > Date.now()) throw new Error(`${source.publisher} is temporarily unavailable`);

  const request = fetchSource(source).catch((error: unknown) => {
    retryAfter.set(source.id, Date.now() + 60_000);
    throw error;
  }).finally(() => pending.delete(source.id));
  pending.set(source.id, request);
  return request;
}

const readers = sources.map((source) => ({
  publisher: source.publisher,
  read: unstable_cache(() => readSource(source), ["signal-feed-v1", source.id], { revalidate: refreshSeconds }),
}));

export async function getSignalFeed() {
  const results = await Promise.allSettled(readers.map(({ read }) => read()));
  const articles: SignalArticle[] = [];
  const unavailable: string[] = [];
  let updatedAt: string | undefined;

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      articles.push(...result.value.articles);
      if (!updatedAt || result.value.updatedAt > updatedAt) updatedAt = result.value.updatedAt;
    } else {
      unavailable.push(readers[index].publisher);
    }
  });

  return { articles: orderSignals(articles), unavailable, updatedAt };
}
