import type { Artwork } from "./artworks";

/**
 * Keep only artworks whose image file exists, so a missing file never shows
 * as a broken image (for example in a clone without the local images).
 */
export function withExistingImages(items: Artwork[], exists: (src: string) => boolean): Artwork[] {
  return items.filter((a) => exists(a.image.src));
}
