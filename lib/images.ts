import type { Artwork } from "./artworks";

export const PLACEHOLDER_COUNT = 36;

export function placeholderSrc(index: number): string {
  return `/placeholders/artwork-${String((index % PLACEHOLDER_COUNT) + 1).padStart(2, "0")}.svg`;
}

/**
 * Swap in original placeholder art for any artwork whose image file is
 * missing (the real images are git-ignored, so a fresh clone or deployment
 * won't have them). Titles and other data are left untouched.
 */
export function withFallbackImages(items: Artwork[], exists: (src: string) => boolean): Artwork[] {
  return items.map((a, i) =>
    exists(a.image.src)
      ? a
      : { ...a, image: { ...a.image, src: placeholderSrc(i), width: 1200, height: 1200 } },
  );
}
