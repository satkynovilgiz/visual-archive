// Local artwork catalogue. Replace entries and files in public/artworks/
// with your own work. Images are shown in square tiles (object-contain), so any
// proportion works; width/height should match the real file.

export type CategorySlug = "paintings" | "drawings" | "prints" | "objects";

export interface Subcategory {
  slug: string;
  name: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  subcategories: Subcategory[];
}

export interface ArtworkImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Artwork {
  id: string;
  slug: string;
  title: string;
  year: number;
  category: CategorySlug;
  subcategories: string[];
  medium: string;
  dimensions: string;
  /** Price in USD. Use null for works that are not for sale. */
  price: number | null;
  description: string;
  /** Extra words matched by deep search (Enter in the search box). */
  tags: string[];
  /** ISO date, used by the Latest / Oldest sort. */
  createdAt: string;
  image: ArtworkImage;
  /** Visual scale inside the square tile (1 = fill). */
  imageScale: number;
  /** Optional link shown in the detail view. */
  externalUrl?: string;
}

export const categories: Category[] = [
  { slug: "paintings", name: "Paintings", subcategories: [{ slug: "oil", name: "Oil" }, { slug: "acrylic", name: "Acrylic" }] },
  { slug: "drawings", name: "Drawings", subcategories: [{ slug: "ink", name: "Ink" }] },
  { slug: "prints", name: "Prints", subcategories: [{ slug: "screenprint", name: "Screenprint" }, { slug: "risograph", name: "Risograph" }] },
  { slug: "objects", name: "Objects", subcategories: [{ slug: "ceramics", name: "Ceramics" }, { slug: "sculpture", name: "Sculpture" }] },
];
