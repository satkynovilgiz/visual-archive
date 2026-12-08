"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { PRICE_MAX, type Category, type CategorySlug } from "@/lib/artworks";
import { sortOptions, type FilterState, type SortKey } from "@/lib/filter";
import { SITE_NAME } from "@/lib/format";
import PriceRange from "./PriceRange";

interface Props {
  open: boolean;
  categories: Category[];
  filters: FilterState;
  setFilters: (update: Partial<FilterState>) => void;
  onNewsletter: () => void;
  onNavigate: () => void;
  /** Set while an overlay is open so the sidebar can't be tabbed into. */
  inert?: boolean;
  /** Slide fully off-screen (used while the newsletter is open). */
  away?: boolean;
}

export default function Sidebar({ open, categories, filters, setFilters, onNewsletter, onNavigate, inert = false, away = false }: Props) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const showHint = focused && filters.query.trim().length > 0 && !filters.deep;

  const autosize = () => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  const selectCategory = (slug: CategorySlug | null) => {
    setFilters({ category: slug, subcategory: null });
    if (!slug) onNavigate();
  };

  return (
    <aside
      inert={inert}
      className={`no-scrollbar fixed inset-y-0 left-0 z-50 flex h-full w-60 max-w-[72vw] shrink-0 flex-col gap-6 overflow-y-auto overscroll-contain bg-white px-5 pb-4 pt-6 shadow-xl transition-transform duration-300 ease-out md:z-40 md:w-64 md:max-w-none md:px-8 md:py-8 md:shadow-none md:duration-[600ms] md:ease-[cubic-bezier(0.16,1,0.3,1)] ${
        away ? "-translate-x-[110%]" : open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}
    >
      <div className="hidden md:block">
        <Link href="/" className="text-base font-semibold tracking-tight text-zinc-900">
          {SITE_NAME}
        </Link>
      </div>

      <div className="flex flex-col gap-6">
        {/* Search */}
        <div>
          <div className="group flex items-start gap-1.5 border-b border-zinc-400 pb-1.5 transition-colors focus-within:border-zinc-900">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mt-0.5 h-3 w-3 shrink-0 text-zinc-400 transition-colors group-focus-within:text-zinc-900"
              aria-hidden
            >
              <circle cx="6.5" cy="6.5" r="4" />
              <path d="M10 10l3 3" />
            </svg>
            <textarea
              ref={inputRef}
              rows={1}
              placeholder="Search"
              aria-label="Search artworks"
              value={filters.query}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onChange={(e) => {
                setFilters({ query: e.target.value.replace(/\n/g, ""), deep: false });
                autosize();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (filters.query.trim()) setFilters({ deep: true });
                } else if (e.key === "Escape") {
                  setFilters({ query: "", deep: false });
                  requestAnimationFrame(autosize);
                }
              }}
              className="flex-1 resize-none overflow-hidden bg-transparent text-xs leading-4 text-zinc-400 placeholder-zinc-400 outline-none transition-colors focus:text-zinc-900"
            />
            {filters.query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setFilters({ query: "", deep: false });
                  requestAnimationFrame(autosize);
                }}
                className="text-xs leading-4 text-zinc-400 transition-colors hover:text-zinc-900"
              >
                ×
              </button>
            )}
          </div>
          <div
            className={`grid transition-all duration-200 ${
              showHint || filters.deep ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="pointer-events-none overflow-hidden text-xs text-zinc-400">
              <div className="pt-1.5">
              {filters.deep ? (
                <span>Deep search: titles, notes, materials and tags</span>
              ) : (
                <span className="text-left">
                  Enter <span aria-hidden="true">⏎</span> to deep-search
                  <br />
                  e.g. “warm geometric”
                </span>
              )}
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <nav className="flex flex-col gap-1 text-xs" aria-label="Categories">
          <button
            type="button"
            onClick={() => selectCategory(null)}
            className={`text-left transition-colors ${
              filters.category === null ? "font-medium text-zinc-900" : "text-zinc-400 hover:text-zinc-900"
            }`}
          >
            All
          </button>
          {categories.map((cat) => {
            const active = filters.category === cat.slug;
            return (
              <div key={cat.slug}>
                <button
                  type="button"
                  aria-expanded={active}
                  onClick={() => selectCategory(active && !filters.subcategory ? null : cat.slug)}
                  className={`text-left transition-colors ${
                    active ? "font-medium text-zinc-900" : "text-zinc-400 hover:text-zinc-900"
                  }`}
                >
                  {cat.name}
                </button>
                <div
                  inert={!active}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="ml-3 mt-1 flex flex-col gap-0.5">
                      {cat.subcategories.length === 0 ? (
                        <span className="text-xs text-zinc-300">No sub-categories yet</span>
                      ) : (
                        cat.subcategories.map((sub) => {
                          const subActive = filters.subcategory === sub.slug;
                          return (
                            <button
                              key={sub.slug}
                              type="button"
                              onClick={() => {
                                setFilters({ subcategory: subActive ? null : sub.slug });
                                onNavigate();
                              }}
                              className={`w-fit text-left text-xs transition-colors ${
                                subActive ? "text-zinc-900" : "text-zinc-400 hover:text-zinc-900"
                              }`}
                            >
                              {sub.name}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Sort */}
        <div className="flex flex-col gap-1" role="radiogroup" aria-label="Sort">
          {sortOptions.map((o) => (
            <button
              key={o.key}
              type="button"
              role="radio"
              aria-checked={filters.sort === o.key}
              onClick={() => setFilters({ sort: o.key as SortKey })}
              className={`w-fit text-left text-xs transition-colors ${
                filters.sort === o.key ? "text-zinc-900" : "text-zinc-400 hover:text-zinc-700"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>

        {/* Price */}
        <PriceRange
          min={filters.priceMin}
          max={filters.priceMax}
          limit={PRICE_MAX}
          onChange={(priceMin, priceMax) => setFilters({ priceMin, priceMax })}
        />
      </div>

      <div className="mt-auto flex flex-col gap-8">
        <Link href="/about" className="text-sm text-zinc-500 transition-colors hover:text-zinc-900">
          About →
        </Link>
        <button
          type="button"
          onClick={onNewsletter}
          className="text-left text-sm text-zinc-500 transition-colors hover:text-zinc-900"
        >
          Newsletter →
        </button>
      </div>
    </aside>
  );
}
