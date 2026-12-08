"use client";

import type { Artwork } from "@/lib/artworks";
import { formatPrice } from "@/lib/format";
import type { FrameTransform } from "@/lib/frame";
import TileImage from "./TileImage";

interface Props {
  items: Artwork[];
  /** Changes whenever the filtered set changes, to replay the wave animation. */
  waveKey: string;
  hiddenId: string | null;
  onOpen: (artwork: Artwork, media: HTMLElement) => void;
  columns: number;
  /** Newsletter frame transforms by artwork id; null when the frame is off. */
  frame?: Map<string, FrameTransform> | null;
  /** True when there is no artwork at all, before any filtering. */
  catalogueEmpty?: boolean;
}

export default function ArtworkGrid({
  items,
  waveKey,
  hiddenId,
  onOpen,
  columns,
  frame = null,
  catalogueEmpty = false,
}: Props) {
  if (items.length === 0) {
    return (
      <p className="pt-1 text-xs text-zinc-400">
        {catalogueEmpty ? "No artwork to show yet." : "Nothing matches these filters."}
      </p>
    );
  }

  return (
    <div className={`archive-grid ${frame ? "is-framed" : ""}`} key={waveKey}>
      {items.map((a, i) => (
        <div
          key={a.id}
          data-id={a.id}
          className="tile-wave"
          style={{ "--wave-row": Math.floor(i / columns) } as React.CSSProperties}
        >
          <button
            type="button"
            aria-label={`View ${a.title}`}
            onClick={(e) => {
              const media = e.currentTarget.querySelector<HTMLElement>("[data-media]");
              if (media) onOpen(a, media);
            }}
            className="tile frame-tile block w-full cursor-pointer"
            style={frame?.get(a.id) ?? undefined}
          >
            <div
              data-media
              className={`tile-media relative aspect-square w-full overflow-hidden ${
                hiddenId === a.id ? "opacity-0" : "opacity-100"
              }`}
            >
              <div
                className="tile-media-scale absolute inset-0"
                style={{ "--image-scale": a.imageScale } as React.CSSProperties}
              >
                <TileImage src={a.image.src} alt={a.image.alt} priority={i < 12} index={i} />
              </div>
            </div>
            <div className="tile-label pointer-events-none">
              <div className="tile-label-inner">
                <span className="tile-name">{a.title}</span>
                {a.price !== undefined && <span className="tile-price">{formatPrice(a.price)}</span>}
              </div>
            </div>
          </button>
        </div>
      ))}
    </div>
  );
}
