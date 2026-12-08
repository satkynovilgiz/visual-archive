"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Artwork } from "@/lib/artworks";
import { formatPrice } from "@/lib/format";
import { useFocusTrap } from "@/lib/useFocusTrap";

// Timings measured from the reference: image travels 560ms on
// cubic-bezier(0.1, 0, 0, 1); text appears over 150ms, starting 310ms
// before the image lands (560 - 150 - 310 = 100ms delay).
const IMAGE_MS = 560;
const APPEAR_MS = 150;
const APPEAR_DELAY = Math.max(0, IMAGE_MS - APPEAR_MS - 310);
const IMAGE_EASE = "cubic-bezier(0.1, 0, 0, 1)";

interface Props {
  artwork: Artwork;
  /** Returns the current on-screen rect of the artwork's grid tile, if visible. */
  getOriginRect: () => DOMRect | null;
  onClosingStart: () => void;
  onClosed: () => void;
  onStep: (dir: 1 | -1) => void;
}

function flip(from: DOMRect, to: DOMRect) {
  const scale = to.width === 0 ? 1 : from.width / to.width;
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${scale})`;
}

export default function ArtworkDetail({ artwork, getOriginRect, onClosingStart, onClosed, onStep }: Props) {
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, true);
  const phase = useRef<"opening" | "open" | "closing">("opening");
  const [shown, setShown] = useState(false);
  const reduced = useRef(false);
  // The first artwork flies in from its tile; later ones (arrow keys) cross-fade.
  const [firstId] = useState(artwork.id);
  const swapped = artwork.id !== firstId;

  // Opening: fly the image from the tile into place.
  useLayoutEffect(() => {
    // Move focus into the dialog so keyboard input goes here, not the grid.
    dialogRef.current?.focus({ preventScroll: true });
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = imageRef.current;
    const origin = getOriginRect();
    backdropRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: reduced.current ? 0 : 300,
      easing: "ease-out",
      fill: "both",
    });
    if (!el || !origin || reduced.current) {
      phase.current = "open";
      return;
    }
    const target = el.getBoundingClientRect();
    const anim = el.animate([{ transform: flip(origin, target) }, { transform: "none" }], {
      duration: IMAGE_MS,
      easing: IMAGE_EASE,
      fill: "both",
    });
    anim.onfinish = () => {
      if (phase.current === "opening") phase.current = "open";
    };
    // Only on mount; switching artworks with arrow keys swaps content in place.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => {
      if (phase.current !== "closing") setShown(true);
    }, reduced.current ? 0 : APPEAR_DELAY);
    return () => window.clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    if (phase.current === "closing") return;
    phase.current = "closing";
    setShown(false);
    onClosingStart();
    const el = imageRef.current;
    const origin = getOriginRect();
    const dur = reduced.current ? 0 : IMAGE_MS * 0.8;
    backdropRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur, easing: "ease-in", fill: "both" });
    if (!el || !origin) {
      const fade = el?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur, fill: "both" });
      if (fade) fade.onfinish = onClosed;
      else onClosed();
      return;
    }
    const current = el.getBoundingClientRect();
    el.getAnimations().forEach((a) => a.cancel());
    const anim = el.animate([{ transform: "none" }, { transform: flip(origin, current) }], {
      duration: dur,
      easing: "ease-in",
      fill: "both",
    });
    anim.onfinish = onClosed;
  }, [getOriginRect, onClosed, onClosingStart]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") onStep(1);
      else if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, onStep]);

  // Reference behaviour: any click that isn't within 24px of the text closes.
  const onClick = (e: React.MouseEvent) => {
    const c = contentRef.current;
    if (c) {
      const r = c.getBoundingClientRect();
      const { clientX: x, clientY: y } = e;
      if (x >= r.left - 24 && x <= r.right + 24 && y >= r.top - 24 && y <= r.bottom + 24) return;
    }
    close();
  };

  const appear: React.CSSProperties = {
    opacity: shown ? 1 : 0,
    transform: shown ? "translateY(0)" : "translateY(8px)",
    transition: `opacity ${shown ? APPEAR_MS : APPEAR_MS * 0.6}ms ease, transform ${
      shown ? APPEAR_MS : APPEAR_MS * 0.6
    }ms cubic-bezier(0.2, 0, 0, 1)`,
    willChange: "opacity, transform",
  };

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={artwork.title}
      className="fixed inset-0 z-[60] outline-none"
    >
      <div ref={backdropRef} className="absolute inset-0 bg-white" />
      <div data-detail-overlay onClick={onClick} className="no-scrollbar absolute inset-0 overflow-y-auto">
        <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-12 px-8 py-16 md:grid-cols-2 md:gap-16 md:px-12">
          <div
            ref={imageRef}
            className="relative z-10 aspect-square w-full max-w-[560px] overflow-hidden will-change-transform"
            style={{ transformOrigin: "0 0" }}
          >
            <div
              className="absolute inset-0"
              style={{ transform: `scale(${artwork.imageScale})`, transformOrigin: "center" }}
            >
              <Image
                key={artwork.id}
                src={artwork.image.src}
                alt={artwork.image.alt}
                fill
                priority
                unoptimized={artwork.image.src.endsWith(".svg")}
                sizes="(max-width: 768px) 100vw, 560px"
                className={`object-contain ${swapped ? "detail-swap" : ""}`}
              />
            </div>
          </div>

          <div ref={contentRef} className="relative z-0 flex w-full max-w-md flex-col justify-self-start" style={appear}>
            <div key={artwork.id} className={`flex flex-col ${swapped ? "detail-swap" : ""}`}>
            {(artwork.medium || artwork.year) && (
              <span className="text-[10px] uppercase tracking-[0.08em] text-zinc-400">
                {[artwork.medium, artwork.year].filter(Boolean).join(" · ")}
              </span>
            )}
            <h1 className="mt-1.5 text-lg leading-snug font-semibold tracking-tight text-zinc-900">{artwork.title}</h1>
            {artwork.price !== undefined && (
              <span className="mt-1.5 text-sm text-zinc-700">{formatPrice(artwork.price)}</span>
            )}
            {artwork.description && (
              <p className="mt-3 text-xs leading-relaxed text-zinc-500">{artwork.description}</p>
            )}
            {artwork.dimensions && (
              <span className="mt-3 text-[10px] uppercase tracking-[0.08em] text-zinc-400">{artwork.dimensions}</span>
            )}
            {artwork.externalUrl && (
              <a
                href={artwork.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="mt-4 text-[10px] uppercase tracking-[0.08em] text-zinc-400 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline"
              >
                View work ↗
              </a>
            )}
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          close();
        }}
        aria-label="Close"
        className="fixed right-6 top-6 z-10 text-zinc-400 md:hidden"
        style={appear}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M5 5l12 12M17 5L5 17" />
        </svg>
      </button>
      <div
        className="pointer-events-none fixed inset-x-0 bottom-6 hidden text-center text-zinc-400 md:block"
        style={{ fontSize: "12px", ...appear }}
      >
        Click outside to return
      </div>
    </div>
  );
}
