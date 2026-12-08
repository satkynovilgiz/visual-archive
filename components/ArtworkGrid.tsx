"use client";

import Image from "next/image";
import type { Artwork } from "@/lib/artworks";
import { formatPrice } from "@/lib/format";
import type { FrameTransform } from "@/lib/frame";

interface Props {
  items: Artwork[];
  /** Changes whenever the filtered set changes, to replay the wave animation. */
  waveKey: string;
  hiddenId: string | null;
  onOpen: (artwork: Artwork, media: HTMLElement) => void;
  columns: number;
  /** Newsletter frame transforms by artwork id; null when the frame is off. */
  frame?: Map<string, FrameTransform> | null;
}

export default function ArtworkGrid({ items, waveKey, hiddenId, onOpen, columns, frame = null }: Props) {
  if (items.length === 0) {
    return <p className="pt-1 text-xs text-zinc-400">Nothing matches these filters.</p>;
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
                <Image
                  src={a.image.src}
                  alt={a.image.alt}
                  fill
                  unoptimized={a.image.src.endsWith(".svg")}
                  priority={i < 12}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="tile-media-img object-contain"
                  draggable={false}
                />
              </div>
            </div>
            <div className="tile-label pointer-events-none">
              <div className="tile-label-inner">
                <span className="tile-name">{a.title}</span>
                <span className="tile-price">{formatPrice(a.price)}</span>
              </div>
            </div>
          </button>
        </div>
      ))}
    </div>
  );
}
