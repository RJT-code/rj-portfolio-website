import { createHash } from "node:crypto";
import { SaxesParser } from "saxes";
import type { SignalArticle, SignalCategory } from "./types";

type Source = {
  publisher: string;
  category: SignalCategory;
  articleHost: string;
  articlePath: RegExp;
};

type RssItem = {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  categories: string[];
};

const entities: Record<string, string> = {
  amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " ", ndash: "–", mdash: "—", hellip: "…",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“",
};

function plainText(value: string) {
  return value
    .replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (token, entity: string) => {
      if (!entity.startsWith("#")) return Object.hasOwn(entities, entity) ? entities[entity] : token;
      const hex = entity[1]?.toLowerCase() === "x";
      const code = Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
      return code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff) ? String.fromCodePoint(code) : "";
    })
    .replace(/[\s\u0000-\u001f\u007f]+/g, " ")
    .trim();
}

function excerpt(value: string) {
  const text = plainText(value);
  if (!text) return "";
  const sample = text.split(" ").slice(0, 23).join(" ");
  if (sample.length <= 190) return sample.length < text.length ? `${sample}…` : sample;
  const head = sample.slice(0, 190);
  return `${head.slice(0, head.lastIndexOf(" ") > 0 ? head.lastIndexOf(" ") : 190)}…`;
}

function releaseExcerpt(body: string) {
  const notes = body
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[[^\]]*\]\([^\n)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^\n)]*\)/g, "$1");
  const first = notes.split(/\r?\n/).map((line) => line.trim())
    .find((line) => line && !/^(?:#|<|https?:|\*\*Full Changelog|[-*_]{3,})/i.test(line));
  return excerpt((first ?? "").replace(/^(?:[-*+] |\d+\. )/, "").replace(/[*_`]/g, ""));
}

function article(
  source: Source,
  input: { title: string; url: string; date: string; excerpt: string; kind: SignalArticle["kind"] },
): SignalArticle | null {
  const title = plainText(input.title);
  const url = input.url.trim();
  if (!title || title.length > 350 || url.length > 2000 || /[\s\\]/.test(url)) return null;

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" || parsed.hostname !== source.articleHost
    || parsed.port || parsed.username || parsed.password || !source.articlePath.test(parsed.pathname)) return null;

  const time = input.date ? Date.parse(input.date) : NaN;
  if (input.date && !Number.isFinite(time)) return null;

  // Identify tracking variants together while keeping the publisher's original href.
  parsed.hash = "";
  parsed.pathname = parsed.pathname.replace(/\/+$/, "") || "/";
  for (const key of [...parsed.searchParams.keys()]) {
    if (/^utm_/i.test(key)) parsed.searchParams.delete(key);
  }
  parsed.searchParams.sort();

  return {
    id: createHash("sha256").update(parsed.href).digest("hex").slice(0, 20),
    title,
    publisher: source.publisher,
    url,
    publishedAt: Number.isFinite(time) ? new Date(time).toISOString() : null,
    excerpt: input.excerpt,
    category: source.category,
    kind: input.kind,
  };
}

export function orderSignals(articles: readonly SignalArticle[]) {
  const ordered = [...articles].sort((first, second) =>
    (second.publishedAt ?? "").localeCompare(first.publishedAt ?? ""));
  const unique = new Map<string, SignalArticle>();
  for (const item of ordered) {
    if (!unique.has(item.id)) unique.set(item.id, item);
  }
  return [...unique.values()];
}

export function normalizeRss(xml: string, source: Source, topics?: readonly string[]) {
  const items: SignalArticle[] = [];
  const path: string[] = [];
  let channel = false;
  let current: RssItem | undefined;
  const parser = new SaxesParser();

  function collect(text: string) {
    if (!current || path.length < 4) return;
    const field = path[3];
    if (field === "title" || field === "link" || field === "pubDate" || field === "description") {
      if (current[field].length < 4000) current[field] += text.slice(0, 4000 - current[field].length);
    } else if (field === "category") {
      const index = current.categories.length - 1;
      if (index >= 0 && current.categories[index].length < 160) current.categories[index] += text.slice(0, 160);
    }
  }

  parser.on("doctype", () => { throw new Error("RSS document types are unsupported"); });
  parser.on("opentag", ({ name }) => {
    path.push(name);
    if (path.length === 2 && path[0] === "rss" && name === "channel") channel = true;
    if (path.length === 3 && path[0] === "rss" && path[1] === "channel" && name === "item") {
      current = { title: "", link: "", pubDate: "", description: "", categories: [] };
    }
    if (path.length === 4 && name === "category") current?.categories.push("");
  });
  parser.on("text", collect);
  parser.on("cdata", collect);
  parser.on("closetag", () => {
    if (path.length === 3 && current) {
      if (!topics || current.categories.some((category) => topics.includes(category.trim()))) {
        const item = article(source, {
          title: current.title, url: current.link, date: current.pubDate.trim(),
          excerpt: excerpt(current.description), kind: "story",
        });
        if (item) items.push(item);
      }
      current = undefined;
    }
    path.pop();
  });
  parser.write(xml).close();
  if (!channel) throw new Error("Expected an RSS channel");
  return orderSignals(items);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function normalizeReleases(data: unknown, source: Source) {
  if (!Array.isArray(data)) throw new Error("Expected a GitHub release list");
  const items: SignalArticle[] = [];
  for (const release of data as unknown[]) {
    if (!isRecord(release) || release.draft !== false || release.prerelease !== false
      || typeof release.html_url !== "string" || typeof release.published_at !== "string" || !release.published_at) continue;
    const title = typeof release.name === "string" && release.name.trim() ? release.name : release.tag_name;
    if (typeof title !== "string") continue;
    const item = article(source, {
      title, url: release.html_url, date: release.published_at,
      excerpt: typeof release.body === "string" ? releaseExcerpt(release.body) : "", kind: "release",
    });
    if (item) items.push(item);
  }
  return orderSignals(items);
}
