"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import type { ProjectCategory } from "@/data/projects";

const filters = [
  ["all", "All projects"],
  ["design", "UI/UX design"],
  ["development", "Full-stack"],
] as const;

type Filter = (typeof filters)[number][0];
type Item = { slug: string; category: ProjectCategory; card: ReactNode };
export type GallerySearchParams = Record<string, string | string[] | undefined>;

const pageSize = 4;

function galleryHref(searchParams: GallerySearchParams, filter: Filter, page: number) {
  const query = new URLSearchParams();

  for (const [key, values] of Object.entries(searchParams)) {
    if (key === "category" || key === "page" || values === undefined) continue;
    for (const value of typeof values === "string" ? [values] : values) query.append(key, value);
  }

  if (filter !== "all") query.set("category", filter);
  if (page > 1) query.set("page", String(page));

  const search = query.toString();
  return search ? `/projects?${search}` : "/projects";
}

type PaginationProps = {
  label: string;
  page: number;
  pageCount: number;
  hrefForPage: (page: number) => string;
  onNavigate: () => void;
};

function ProjectPagination({ label, page, pageCount, hrefForPage, onNavigate }: PaginationProps) {
  return (
    <nav className="project-pagination" aria-label={label}>
      {page > 1 ? (
        <Link href={hrefForPage(page - 1)} scroll={false} onNavigate={onNavigate} rel="prev">Previous</Link>
      ) : (
        <button type="button" disabled>Previous</button>
      )}
      {Array.from({ length: pageCount }, (_, index) => {
        const number = index + 1;
        const current = number === page;
        return (
          <Link
            key={number}
            href={hrefForPage(number)}
            scroll={false}
            onNavigate={current ? undefined : onNavigate}
            aria-current={current ? "page" : undefined}
            aria-label={`Page ${number}`}
          >
            {number}
          </Link>
        );
      })}
      {page < pageCount ? (
        <Link href={hrefForPage(page + 1)} scroll={false} onNavigate={onNavigate} rel="next">Next</Link>
      ) : (
        <button type="button" disabled>Next</button>
      )}
    </nav>
  );
}

export function ProjectFilters({ items, searchParams }: { items: readonly Item[]; searchParams: GallerySearchParams }) {
  const filter = filters.find(([value]) => value === searchParams.category)?.[0] ?? "all";
  const matching = items.filter(({ category }) => filter === "all" || category === filter);
  const count = matching.length;
  const pageCount = Math.max(1, Math.ceil(count / pageSize));
  const requestedPage = searchParams.page;
  const page = typeof requestedPage === "string" && /^[1-9]\d*$/.test(requestedPage)
    ? Math.min(Number(requestedPage), pageCount)
    : 1;
  const start = (page - 1) * pageSize;
  const visible = matching.slice(start, start + pageSize);
  const visibleSlugs = new Set(visible.map(({ slug }) => slug));
  const end = start + visible.length;
  const positions = visible.length === 1 ? String(end) : `${start + 1}–${end}`;
  const range = count ? `Showing ${positions} of ${count} projects` : "No projects found";

  const controls = useRef<HTMLDivElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const returnToControls = useRef(false);

  useEffect(() => {
    results.current?.querySelectorAll<HTMLDetailsElement>(".project-details[open]").forEach((panel) => { panel.open = false; });
    results.current?.querySelectorAll<HTMLDialogElement>(".project-details-sheet[open]").forEach((sheet) => sheet.close());
    if (!returnToControls.current) return;
    returnToControls.current = false;
    controls.current?.focus({ preventScroll: true });
    controls.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [page, filter]);

  const pagination = {
    page,
    pageCount,
    hrefForPage: (number: number) => galleryHref(searchParams, filter, number),
    onNavigate: () => { returnToControls.current = true; },
  };

  return (
    <>
      <div className="project-toolbar" ref={controls} role="region" aria-label="Gallery controls" tabIndex={-1}>
        <div className="filter-group" role="group" aria-label="Filter projects">
          {filters.map(([value, label]) => (
            <Link
              key={value}
              href={galleryHref(searchParams, value, value === filter ? page : 1)}
              aria-current={filter === value || undefined}
              aria-controls="project-results"
              scroll={false}
            >
              {label}
            </Link>
          ))}
        </div>
        <p className="fine-print project-range" role="status">{range}</p>
        <ProjectPagination label="Project pages, top" {...pagination} />
      </div>
      <div
        className="project-grid"
        id="project-results"
        ref={results}
        data-browsing={filter !== "all" || page > 1 || undefined}
        data-single-project={visible.length === 1 || undefined}
      >
        {items.map(({ slug, card }) => (
          <div className="project-item" key={slug} hidden={!visibleSlugs.has(slug)}>
            {card}
          </div>
        ))}
      </div>
      <div className="project-toolbar project-toolbar-bottom">
        <p className="fine-print project-range">{range}</p>
        <ProjectPagination label="Project pages, bottom" {...pagination} />
      </div>
    </>
  );
}
