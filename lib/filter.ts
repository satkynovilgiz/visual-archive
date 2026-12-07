import { PRICE_MAX, type Artwork, type CategorySlug } from "./artworks";

export type SortKey = "default" | "latest" | "oldest" | "price-asc" | "price-desc";

export const sortOptions: { key: SortKey; label: string }[] = [
  { key: "default", label: "Default" },
  { key: "latest", label: "Latest Added" },
  { key: "oldest", label: "Oldest Added" },
  { key: "price-asc", label: "Price: Low → High" },
  { key: "price-desc", label: "Price: High → Low" },
];
