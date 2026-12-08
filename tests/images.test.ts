import { describe, expect, it } from "vitest";
import { artworks } from "@/lib/artworks";
import { withExistingImages } from "@/lib/images";

describe("withExistingImages", () => {
  it("keeps every artwork when all images exist", () => {
    expect(withExistingImages(artworks, () => true)).toEqual(artworks);
  });

  it("drops artworks whose image file is missing, keeping order", () => {
    const missing = new Set([artworks[0].image.src, artworks[2].image.src]);
    const out = withExistingImages(artworks, (src) => !missing.has(src));
    expect(out).toHaveLength(artworks.length - 2);
    expect(out.map((a) => a.id)).toEqual(artworks.filter((a) => !missing.has(a.image.src)).map((a) => a.id));
  });

  it("returns an empty list when no images exist", () => {
    expect(withExistingImages(artworks, () => false)).toEqual([]);
  });

  it("never points at the removed placeholder folder", () => {
    for (const a of withExistingImages(artworks, () => true)) {
      expect(a.image.src.startsWith("/placeholders/")).toBe(false);
    }
  });
});
