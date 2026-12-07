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
