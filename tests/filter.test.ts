import { describe, expect, it } from "vitest";
import { PRICE_MAX, type Artwork } from "@/lib/artworks";
import { applyFilters, type FilterState } from "@/lib/filter";

function art(over: Partial<Artwork> & { id: string }): Artwork {
  return {
    slug: over.id,
    title: over.id,
    year: 2024,
    category: "paintings",
    subcategories: ["oil"],
    medium: "Oil on linen",
    dimensions: "40 × 40 cm",
    price: 100,
    description: "",
    tags: [],
    createdAt: "2025-01-01T00:00:00.000Z",
    image: { src: "/a.svg", width: 1, height: 1, alt: "" },
    imageScale: 1,
    ...over,
  };
}

const base: FilterState = {
  query: "",
  deep: false,
  category: null,
  subcategory: null,
  sort: "default",
  priceMin: 0,
  priceMax: PRICE_MAX,
};

const items: Artwork[] = [
  art({ id: "a", title: "Salt Vessel", category: "objects", subcategories: ["ceramics"], medium: "Glazed stoneware", price: 300, createdAt: "2025-03-01T00:00:00.000Z", tags: ["warm"] }),
  art({ id: "b", title: "Field Study", category: "paintings", subcategories: ["oil"], price: 1200, createdAt: "2025-01-01T00:00:00.000Z", description: "A quiet geometric field." }),
  art({ id: "c", title: "Café Orbit", category: "prints", subcategories: ["risograph"], medium: "Risograph", price: null, createdAt: "2025-02-01T00:00:00.000Z" }),
  art({ id: "d", title: "Iron Room", category: "paintings", subcategories: ["acrylic"], price: 6000, createdAt: "2025-04-01T00:00:00.000Z", tags: ["warm", "geometric"] }),
];

const ids = (f: Partial<FilterState>) => applyFilters(items, { ...base, ...f }).map((a) => a.id);

describe("applyFilters", () => {
  it("returns everything in catalogue order by default", () => {
    expect(ids({})).toEqual(["a", "b", "c", "d"]);
  });

  it("does not mutate the input array", () => {
    const copy = [...items];
    applyFilters(items, { ...base, sort: "price-desc" });
    expect(items).toEqual(copy);
  });

  describe("search", () => {
    it("matches title and medium, case-insensitively", () => {
      expect(ids({ query: "salt" })).toEqual(["a"]);
      expect(ids({ query: "STONEWARE" })).toEqual(["a"]);
    });

    it("ignores accents", () => {
      expect(ids({ query: "cafe" })).toEqual(["c"]);
    });

    it("ignores surrounding whitespace and treats blank as no query", () => {
      expect(ids({ query: "  field  " })).toEqual(["b"]);
      expect(ids({ query: "   " })).toEqual(["a", "b", "c", "d"]);
    });

    it("live search does not look at descriptions or tags", () => {
      expect(ids({ query: "geometric" })).toEqual([]);
    });

    it("deep search matches descriptions and tags, requiring every word", () => {
      expect(ids({ query: "geometric", deep: true })).toEqual(["b", "d"]);
      expect(ids({ query: "warm geometric", deep: true })).toEqual(["d"]);
    });
  });

  describe("categories", () => {
    it("filters by category", () => {
      expect(ids({ category: "paintings" })).toEqual(["b", "d"]);
    });

    it("filters by subcategory", () => {
      expect(ids({ category: "paintings", subcategory: "acrylic" })).toEqual(["d"]);
    });
  });

  describe("price", () => {
    it("full range keeps works without a price", () => {
      expect(ids({})).toContain("c");
    });

    it("a narrowed range drops works without a price", () => {
      expect(ids({ priceMin: 0, priceMax: 2000 })).toEqual(["a", "b"]);
    });

    it("the top of the range means 'and above'", () => {
      expect(ids({ priceMin: 1000, priceMax: PRICE_MAX })).toEqual(["b", "d"]);
    });

    it("bounds are inclusive", () => {
      expect(ids({ priceMin: 300, priceMax: 1200 })).toEqual(["a", "b"]);
    });
  });

  describe("sorting", () => {
    it("latest and oldest use createdAt", () => {
      expect(ids({ sort: "latest" })).toEqual(["d", "a", "c", "b"]);
      expect(ids({ sort: "oldest" })).toEqual(["b", "c", "a", "d"]);
    });

    it("price sorts put works without a price last", () => {
      expect(ids({ sort: "price-asc" })).toEqual(["a", "b", "d", "c"]);
      expect(ids({ sort: "price-desc" })).toEqual(["d", "b", "a", "c"]);
    });
  });

  describe("artworks with unknown details", () => {
    const bare = art({ id: "x", title: "Bare Work", category: undefined, subcategories: [], medium: undefined, dimensions: undefined, year: undefined, price: undefined });
    const run = (f: Partial<FilterState>) => applyFilters([...items, bare], { ...base, ...f }).map((a) => a.id);

    it("appear under All and in title search, including deep search", () => {
      expect(run({})).toContain("x");
      expect(run({ query: "bare" })).toEqual(["x"]);
      expect(run({ query: "bare work", deep: true })).toEqual(["x"]);
    });

    it("are left out of category filters and narrowed price ranges", () => {
      expect(run({ category: "paintings" })).not.toContain("x");
      expect(run({ priceMin: 0, priceMax: 2000 })).not.toContain("x");
    });

    it("sort after priced works", () => {
      expect(run({ sort: "price-asc" }).at(-1)).toBe("x");
    });
  });

  it("combines filters", () => {
    expect(ids({ category: "paintings", query: "iron", priceMin: 5000 })).toEqual(["d"]);
  });
});
