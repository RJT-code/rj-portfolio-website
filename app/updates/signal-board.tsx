"use client";

import { useEffect, useRef, useState } from "react";
import { formatSignalDate, signalCategories, type SignalArticle, type SignalCategory } from "@/lib/signal/types";

const filters = [
  ["all", "All Signals"],
  ...Object.entries(signalCategories) as [SignalCategory, string][],
] as const;

const recentBatch = 5;
const originalLink = { target: "_blank", rel: "noopener noreferrer" };

function SignalDate({ value }: { value: string | null }) {
  return value ? <time dateTime={value}>{formatSignalDate(value)}</time> : null;
}

function SignalMeta({ article }: { article: SignalArticle }) {
  return (
    <div className="signal-article-meta">
      <span>{article.publisher}</span>
      <span>{signalCategories[article.category]}</span>
      <SignalDate value={article.publishedAt} />
    </div>
  );
}

function FeaturedSignal({ article }: { article: SignalArticle }) {
  return (
    <article className="signal-feature" data-category={article.category} data-reveal>
      <div className="signal-feature-copy">
        <p className="eyebrow">Featured signal</p>
        <SignalMeta article={article} />
        <h2>{article.title}</h2>
        {article.excerpt && <p className="signal-excerpt">{article.excerpt}</p>}
        <a className="text-link signal-original" href={article.url} {...originalLink}>
          Read original <span aria-hidden="true">↗</span>
          <span className="sr-only"> on {article.publisher} (opens in a new tab)</span>
        </a>
      </div>
      <div className="signal-art" aria-hidden="true">
        <div className="signal-art-grid" />
        <div className="signal-art-orbit" />
        <span>{article.publisher}</span>
      </div>
    </article>
  );
}

function SecondarySignal({ article }: { article: SignalArticle }) {
  return (
    <article className="signal-card" data-category={article.category} data-reveal>
      <a href={article.url} {...originalLink}>
        <SignalMeta article={article} />
        <h3>{article.title}</h3>
        {article.excerpt && <p className="signal-excerpt">{article.excerpt}</p>}
        <span className="signal-arrow" aria-hidden="true">↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </article>
  );
}

export function SignalBoard({ articles }: { articles: readonly SignalArticle[] }) {
  const [category, setCategory] = useState<"all" | SignalCategory>("all");
  const [query, setQuery] = useState("");
  const [recentLimit, setRecentLimit] = useState(recentBatch);
  const results = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = articles.filter((article) => {
    if (category !== "all" && article.category !== category) return false;
    const searchable = [article.title, article.publisher, article.excerpt, signalCategories[article.category]].join(" ").toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
  const featured = matches.slice(0, 4).find((article) => article.kind === "story") ?? matches[0];
  const remaining = matches.filter((article) => article !== featured);
  const secondary = remaining.slice(0, 3);
  const recent = remaining.slice(3);
  const canLoadMore = recent.length > recentLimit;

  useEffect(() => {
    if (!results.current || typeof IntersectionObserver !== "function") return;
    let observer: IntersectionObserver | undefined;
    try {
      observer = new IntersectionObserver((entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-entered", "");
          observer?.unobserve(target);
        }
      }, { rootMargin: "0px 0px -10% 0px" });
      results.current.querySelectorAll("[data-reveal]:not([data-entered])").forEach((element) => observer?.observe(element));
    } catch {
      observer?.disconnect();
    }
    return () => observer?.disconnect();
  }, [category, query, recentLimit]);

  return (
    <>
      <div className="signal-controls">
        <div className="signal-filters" role="group" aria-label="Filter signals by category">
          {filters.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={category === value}
              aria-controls="signal-results"
              onClick={() => { setCategory(value); setRecentLimit(recentBatch); }}
            >
              {label}
            </button>
          ))}
        </div>
        <form className="signal-search" role="search" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="signal-search" className="sr-only">Search signals</label>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" />
          </svg>
          <input
            id="signal-search"
            ref={search}
            type="search"
            placeholder="Search signals"
            aria-controls="signal-results"
            value={query}
            onChange={(event) => { setQuery(event.target.value); setRecentLimit(recentBatch); }}
          />
        </form>
      </div>
      <p className="fine-print signal-count" role="status">
        {matches.length} {matches.length === 1 ? "signal" : "signals"}{recent.length > recentBatch && <> · Showing {4 + Math.min(recentLimit, recent.length)}</>}
      </p>

      <div className="signal-results" id="signal-results" ref={results} key={`${category}:${query.trim().toLowerCase()}`}>
        {featured ? (
          <>
            <FeaturedSignal article={featured} />
            {secondary.length > 0 && (
              <section className="signal-secondary" aria-labelledby="signal-latest">
                <h2 id="signal-latest" className="signal-section-title" data-reveal>Latest signals</h2>
                <div className="signal-grid" data-asymmetric={secondary.length === 3 || undefined}>
                  {secondary.map((article) => <SecondarySignal key={article.id} article={article} />)}
                </div>
              </section>
            )}
            {recent.length > 0 && (
              <section className="signal-recent" aria-labelledby="signal-recent-title" data-reveal>
                <h2 id="signal-recent-title" className="signal-section-title">Recent activity</h2>
                <ul id="signal-activity" role="list">
                  {recent.slice(0, recentLimit).map((article) => (
                    <li key={article.id} className="signal-row">
                      <a href={article.url} {...originalLink}>
                        <span className="signal-row-title">{article.title}<span className="sr-only"> (opens in a new tab)</span></span>
                        <SignalMeta article={article} />
                        <span className="signal-row-arrow" aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
                {recent.length > recentBatch && (
                  <button
                    type="button"
                    className="button button-outline signal-more"
                    aria-controls="signal-activity"
                    aria-disabled={!canLoadMore}
                    onClick={() => { if (canLoadMore) setRecentLimit(recentLimit + recentBatch); }}
                  >
                    {canLoadMore ? "Load more" : "All matching signals shown"}
                  </button>
                )}
              </section>
            )}
          </>
        ) : (
          <div className="signal-empty">
            <h2>No matching signals</h2>
            <p>Try another search or browse all categories.</p>
            <button type="button" className="button button-outline" onClick={() => {
              setCategory("all");
              setQuery("");
              setRecentLimit(recentBatch);
              search.current?.focus();
            }}>
              Clear search and filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
