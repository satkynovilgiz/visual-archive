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

  // Images are git-ignored local files, so only check them when they exist.
  const local = artworks.filter((a) =>
    existsSync(join(process.cwd(), "public", decodeURIComponent(a.image.src))),
  );
  it.runIf(local.length > 0)("every image file referenced is present locally", () => {
    expect(local.length).toBe(artworks.length);
  });
});
