"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { PRICE_MAX, type Artwork, type Category } from "@/lib/artworks";
import { applyFilters, type FilterState } from "@/lib/filter";
import { HIDDEN, frameLayout, toCell, type FrameTransform } from "@/lib/frame";
import { SITE_NAME } from "@/lib/format";
import ArtworkDetail from "./ArtworkDetail";
import ArtworkGrid from "./ArtworkGrid";
import Newsletter from "./Newsletter";
import Sidebar from "./Sidebar";

const initialFilters: FilterState = {
  query: "",
  deep: false,
  category: null,
  subcategory: null,
  sort: "default",
  priceMin: 0,
  priceMax: PRICE_MAX,
};

function useColumns() {
  const [cols, setCols] = useState(6);
  useEffect(() => {
    const read = () => {
      const w = window.innerWidth;
      setCols(w < 768 ? 3 : w < 1024 ? 4 : w < 1280 ? 5 : 6);
    };
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);
  return cols;
}

export default function Archive({ artworks, categories }: { artworks: Artwork[]; categories: Category[] }) {
  const [filters, setFiltersState] = useState<FilterState>(initialFilters);
  const [menuOpen, setMenuOpen] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [selected, setSelected] = useState<Artwork | null>(null);
  const [hiddenId, setHiddenId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const columns = useColumns();
  const returnFocusId = useRef<string | null>(null);
  const [frame, setFrame] = useState<Map<string, FrameTransform> | null>(null);

  // After the detail view closes and the grid is interactive again, return
  // keyboard focus to the tile of the artwork that was last shown.
  useEffect(() => {
    if (selected || !returnFocusId.current) return;
    const id = returnFocusId.current;
    returnFocusId.current = null;
    scrollRef.current
      ?.querySelector<HTMLButtonElement>(`[data-id="${id}"] button`)
      ?.focus({ preventScroll: true });
  }, [selected]);

  // Escape closes the mobile drawer.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const setFilters = useCallback((u: Partial<FilterState>) => setFiltersState((f) => ({ ...f, ...u })), []);
  const items = useMemo(() => applyFilters(artworks, filters), [artworks, filters]);
  const waveKey = useMemo(() => items.map((a) => a.id).join(","), [items]);

  const tileMedia = useCallback(
    (id: string) => scrollRef.current?.querySelector<HTMLElement>(`[data-id="${id}"] [data-media]`) ?? null,
    [],
  );

  const getOriginRect = useCallback(() => {
    if (!selected) return null;
    const el = tileMedia(selected.id);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    // Off-screen tiles fall back to a fade.
    if (r.bottom < 0 || r.top > window.innerHeight) return null;
    return r;
  }, [selected, tileMedia]);

  const open = (a: Artwork) => {
    setMenuOpen(false);
    setSelected(a);
    setHiddenId(a.id);
  };

  const step = useCallback(
    (dir: 1 | -1) => {
      if (!selected || items.length < 2) return;
      const i = items.findIndex((a) => a.id === selected.id);
      const next = items[(i + dir + items.length) % items.length];
      setSelected(next);
      setHiddenId(next.id);
      // Keep the grid underneath in step so closing flies back to the right tile.
      tileMedia(next.id)?.scrollIntoView({ block: "nearest" });
    },
    [items, selected, tileMedia],
  );

  // Newsletter frame: measure each tile's untransformed wrapper and send the
  // first tiles (in grid order) to the ring of cells; fade out the rest.
  useLayoutEffect(() => {
    if (!newsletter) return;
    const measure = () => {
      const root = scrollRef.current;
      if (!root) return;
      const { cells } = frameLayout(window.innerWidth, window.innerHeight);
      const next = new Map<string, FrameTransform>();
      root.querySelectorAll<HTMLElement>("[data-id]").forEach((el, i) => {
        const r = el.getBoundingClientRect();
        next.set(el.dataset.id!, cells[i] ? toCell({ x: r.left, y: r.top, width: r.width }, cells[i]) : HIDDEN);
      });
      setFrame(next);
    };
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [newsletter]);
  // A stale frame from the last opening is ignored once the newsletter closes.
  const activeFrame = newsletter ? frame : null;

  // The grid lives in its own scroll container, so the page behind the
  // overlay never moves: scroll position is preserved when the detail closes.
  const overlayOpen = selected !== null || newsletter;

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar
        open={menuOpen}
        categories={categories}
        filters={filters}
        setFilters={setFilters}
        onNewsletter={() => {
          setMenuOpen(false);
          setNewsletter(true);
        }}
        onNavigate={() => scrollRef.current?.scrollTo({ top: 0 })}
        inert={overlayOpen}
        away={newsletter}
      />

      {/* Tap-away area for the mobile drawer */}
      <div
        aria-hidden
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 md:hidden ${menuOpen ? "block" : "hidden"}`}
      />

      <div
        ref={scrollRef}
        className="no-scrollbar flex-1 overflow-y-auto overscroll-contain"
        inert={overlayOpen}
      >
        <header
          className={`sticky top-0 flex min-h-[4.5rem] items-center justify-between bg-white/85 px-5 py-4 backdrop-blur md:hidden ${
            // Above the tap-away layer (z-40) while the drawer is open, so the
            // close button receives the tap; below the drawer itself (z-50).
            menuOpen ? "z-[45]" : "z-30"
          }`}
        >
          <Link
            href="/"
            className={`text-sm font-semibold tracking-tight text-zinc-900 transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          >
            {SITE_NAME}
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="-mr-2 flex h-10 w-10 items-center justify-center text-zinc-900"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {[0, 1, 2].map((i) => {
                const t =
                  i === 0
                    ? menuOpen
                      ? "rotate(45deg)"
                      : "translateY(-4px)"
                    : i === 2
                      ? menuOpen
                        ? "rotate(-45deg)"
                        : "translateY(4px)"
                      : "none";
                return (
                  <line
                    key={i}
                    x1="3"
                    y1="10"
                    x2="17"
                    y2="10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    style={{
                      transformBox: "fill-box",
                      transformOrigin: "center",
                      transition: "transform 300ms cubic-bezier(0.4, 0, 0.2, 1), opacity 200ms ease",
                      transform: t,
                      opacity: i === 1 && menuOpen ? 0 : 1,
                    }}
                  />
                );
              })}
            </svg>
          </button>
        </header>

        <main className="px-4 py-6 sm:px-8 sm:py-8 md:pl-[18rem]">
          <ArtworkGrid
            items={items}
            waveKey={waveKey}
            hiddenId={hiddenId}
            onOpen={open}
            columns={columns}
            frame={activeFrame}
          />
        </main>
      </div>

      {selected && (
        <ArtworkDetail
          key="detail"
          artwork={selected}
          getOriginRect={getOriginRect}
          onClosingStart={() => {}}
          onClosed={() => {
            returnFocusId.current = selected.id;
            setSelected(null);
            setHiddenId(null);
          }}
          onStep={step}
        />
      )}

      <Newsletter open={newsletter} onClose={() => setNewsletter(false)} />
    </div>
  );
}
