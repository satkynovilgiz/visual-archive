import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { artworks, categories } from "@/lib/artworks";

const unique = (xs: string[]) => new Set(xs).size === xs.length;

describe("catalogue", () => {
  it("has unique ids and slugs", () => {
    expect(unique(artworks.map((a) => a.id))).toBe(true);
    expect(unique(artworks.map((a) => a.slug))).toBe(true);
  });

  it("uses only declared categories and subcategories", () => {
    for (const a of artworks) {
      if (a.category === undefined) {
        expect(a.subcategories, `${a.id} subcategories without category`).toEqual([]);
        continue;
      }
      const cat = categories.find((c) => c.slug === a.category);
      expect(cat, `${a.id} category`).toBeDefined();
      for (const sub of a.subcategories) {
        expect(cat!.subcategories.map((s) => s.slug), `${a.id} subcategory`).toContain(sub);
      }
    }
  });

  it("has valid dates, prices, scales and image sizes", () => {
    for (const a of artworks) {
      expect(Number.isNaN(Date.parse(a.createdAt)), `${a.id} createdAt`).toBe(false);
      if (a.price != null) expect(a.price, `${a.id} price`).toBeGreaterThanOrEqual(0);
      expect(a.imageScale, `${a.id} imageScale`).toBeGreaterThan(0);
      expect(a.image.width, `${a.id} width`).toBeGreaterThan(0);
      expect(a.image.height, `${a.id} height`).toBeGreaterThan(0);
      expect(a.image.src.startsWith("/"), `${a.id} src`).toBe(true);
    }
  });

  // Must not be skipped: a clean checkout (CI, Vercel) without the image
  // files is exactly the case that produced an empty production gallery.
  it("every referenced image file exists in public/ (and so must be committed)", () => {
    const missing = artworks
      .map((a) => a.image.src)
      .filter((src) => !existsSync(join(process.cwd(), "public", decodeURIComponent(src))));
    expect(missing, "image files missing from public/ — are they committed to git?").toEqual([]);
  });
});
