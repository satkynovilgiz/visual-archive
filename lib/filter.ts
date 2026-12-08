import { PRICE_MAX, type Artwork, type CategorySlug } from "./artworks";

export type SortKey = "default" | "latest" | "oldest" | "price-asc" | "price-desc";

export const sortOptions: { key: SortKey; label: string }[] = [
  { key: "default", label: "Default" },
  { key: "latest", label: "Latest Added" },
  { key: "oldest", label: "Oldest Added" },
  { key: "price-asc", label: "Price: Low → High" },
  { key: "price-desc", label: "Price: High → Low" },
];

export interface FilterState {
  /** Live query: matches title and medium. */
  query: string;
  /** Set when the user presses Enter: matches every text field, all words. */
  deep: boolean;
  category: CategorySlug | null;
  subcategory: string | null;
  sort: SortKey;
  /** Price bounds in dollars; max === PRICE_MAX means "and above". */
  priceMin: number;
  priceMax: number;
}

function normalize(s: string) {
  return s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function matchesQuery(a: Artwork, query: string, deep: boolean) {
  const q = normalize(query.trim());
  if (!q) return true;
  if (!deep) return normalize(`${a.title} ${a.medium ?? ""}`).includes(q);
  const haystack = normalize(
    [a.title, a.medium, a.description, a.dimensions, a.year?.toString(), a.category, ...a.subcategories, ...a.tags]
      .filter(Boolean)
      .join(" "),
  );
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

function matchesPrice(a: Artwork, min: number, max: number) {
  const full = min <= 0 && max >= PRICE_MAX;
  if (full) return true;
  // Works without a numeric price (not for sale, or not listed) only show at full range.
  if (a.price == null) return false;
  if (a.price < min) return false;
  return max >= PRICE_MAX || a.price <= max;
}

export function applyFilters(items: Artwork[], f: FilterState): Artwork[] {
  const out = items.filter(
    (a) =>
      (!f.category || a.category === f.category) &&
      (!f.subcategory || a.subcategories.includes(f.subcategory)) &&
      matchesPrice(a, f.priceMin, f.priceMax) &&
      matchesQuery(a, f.query, f.deep),
  );
  const price = (a: Artwork, empty: number) => a.price ?? empty;
  switch (f.sort) {
    case "latest":
      return out.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "oldest":
      return out.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    case "price-asc":
      return out.sort((a, b) => price(a, Infinity) - price(b, Infinity));
    case "price-desc":
      return out.sort((a, b) => price(b, -Infinity) - price(a, -Infinity));
    default:
      return out;
  }
}
