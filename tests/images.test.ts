import { describe, expect, it } from "vitest";
import { artworks } from "@/lib/artworks";
import { PLACEHOLDER_COUNT, placeholderSrc, withFallbackImages } from "@/lib/images";

describe("placeholderSrc", () => {
  it("cycles through the placeholder set", () => {
    expect(placeholderSrc(0)).toBe("/placeholders/artwork-01.svg");
    expect(placeholderSrc(PLACEHOLDER_COUNT)).toBe("/placeholders/artwork-01.svg");
    expect(placeholderSrc(35)).toBe("/placeholders/artwork-36.svg");
  });
});

describe("withFallbackImages", () => {
  it("keeps artworks whose images exist", () => {
    expect(withFallbackImages(artworks, () => true)).toEqual(artworks);
  });

  it("replaces only the missing images and keeps everything else", () => {
    const missing = new Set([artworks[1].image.src]);
    const out = withFallbackImages(artworks, (src) => !missing.has(src));
    expect(out[0]).toBe(artworks[0]);
    expect(out[1].image.src).toBe(placeholderSrc(1));
    expect(out[1].title).toBe(artworks[1].title);
    expect(out[1].image.alt).toBe(artworks[1].image.alt);
  });

  it("does not mutate the catalogue", () => {
    const before = JSON.stringify(artworks);
    withFallbackImages(artworks, () => false);
    expect(JSON.stringify(artworks)).toBe(before);
  });
});
