"use client";

import { useCallback, useEffect, useRef } from "react";

interface Props {
  min: number;
  max: number;
  limit: number;
  step?: number;
  onChange: (min: number, max: number) => void;
}

/** Two square thumbs on a hairline track. Drag, or focus a thumb and use arrow keys. */
export default function PriceRange({ min, max, limit, step = 50, onChange }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  // Latest values, so several key presses or pointer moves between renders
  // build on each other instead of all starting from the same stale value.
  const latest = useRef({ min, max });
  useEffect(() => {
    latest.current = { min, max };
  }, [min, max]);
  const emit = useCallback(
    (nextMin: number, nextMax: number) => {
      latest.current = { min: nextMin, max: nextMax };
      onChange(nextMin, nextMax);
    },
    [onChange],
  );
  const pct = (v: number) => (v / limit) * 100;

  const valueAt = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
      return Math.round((t * limit) / step) * step;
    },
    [limit, step],
  );

  const startDrag = (which: "min" | "max") => (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    target.focus();
    const move = (ev: PointerEvent) => {
      const v = valueAt(ev.clientX);
      const { min, max } = latest.current;
      if (which === "min") emit(Math.min(v, max - step), max);
      else emit(min, Math.max(v, min + step));
    };
    const up = () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", up);
      target.removeEventListener("pointercancel", up);
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", up);
    target.addEventListener("pointercancel", up);
  };

  // Clicking the track moves whichever thumb is closer.
  const onTrackDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const v = valueAt(e.clientX);
    const { min, max } = latest.current;
    if (Math.abs(v - min) <= Math.abs(v - max)) emit(Math.min(v, max - step), max);
    else emit(min, Math.max(v, min + step));
  };

  const onKey = (which: "min" | "max") => (e: React.KeyboardEvent) => {
    const delta =
      e.key === "ArrowRight" || e.key === "ArrowUp" ? step : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -step : 0;
    if (!delta) return;
    e.preventDefault();
    const { min, max } = latest.current;
    if (which === "min") emit(Math.max(0, Math.min(min + delta, max - step)), max);
    else emit(min, Math.min(limit, Math.max(max + delta, min + step)));
  };

  const label = (v: number) => (v >= limit ? `$${limit}+` : `$${v}`);

  return (
    <div className="flex flex-col gap-2">
      <div
        ref={trackRef}
        onPointerDown={onTrackDown}
        className="relative mx-1 flex h-5 cursor-pointer touch-none items-center select-none"
      >
        <div className="pointer-events-none absolute inset-x-0 h-px bg-zinc-400" />
        <div
          className="pointer-events-none absolute h-px bg-zinc-900"
          style={{ left: `${pct(min)}%`, right: `${100 - pct(max)}%` }}
        />
        {(["min", "max"] as const).map((which) => {
          const v = which === "min" ? min : max;
          return (
            <div
              key={which}
              role="slider"
              tabIndex={0}
              aria-label={which === "min" ? "Minimum price" : "Maximum price"}
              aria-valuemin={0}
              aria-valuemax={limit}
              aria-valuenow={v}
              aria-valuetext={label(v)}
              onPointerDown={startDrag(which)}
              onKeyDown={onKey(which)}
              className="absolute h-2 w-2 -translate-x-1/2 cursor-grab bg-zinc-900 outline-none ring-zinc-900 ring-offset-2 focus-visible:ring-1 active:cursor-grabbing"
              style={{ left: `${pct(v)}%` }}
            />
          );
        })}
      </div>
      <div className="flex justify-between text-xs text-zinc-400">
        <span>{label(min)}</span>
        <span>{label(max)}</span>
      </div>
    </div>
  );
}
