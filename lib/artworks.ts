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
  /** Omit when unknown; the year is then simply not shown. */
  year?: number;
  /** Omit when uncategorised; the work then appears only under "All". */
  category?: CategorySlug;
  subcategories: string[];
  /** Omit when unknown. */
  medium?: string;
  /** Omit when unknown. */
  dimensions?: string;
  /**
   * Price in USD. null = not for sale (shown as such);
   * omit when no price is listed (nothing is shown).
   */
  price?: number | null;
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
  { slug: "objects", name: "Objects", subcategories: [{ slug: "ceramics", name: "Ceramics" }, { slug: "sculpture", name: "Sculpture" }, { slug: "still-life", name: "Still life" }] },
];

export const PRICE_MAX = 5000;

export const artworks: Artwork[] = [
  {
    id: "aw-01",
    slug: "quiet-room",
    title: "Quiet Room",
    year: 2021,
    category: "objects",
    subcategories: [
      "ceramics"
    ],
    medium: "Glazed stoneware",
    dimensions: "21 × 29 cm",
    price: 450,
    description: "Placeholder description for Quiet Room. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "gift",
      "organic"
    ],
    createdAt: "2025-01-03T08:40:16.520Z",
    image: {
      src: "/artworks/MintedClassicHolder201.webp",
      width: 750,
      height: 750,
      alt: "Quiet Room"
    },
    imageScale: 1
  },
  {
    id: "aw-02",
    slug: "late-arcade",
    title: "Late Arcade",
    year: 2023,
    category: "paintings",
    subcategories: [
      "oil"
    ],
    medium: "Oil on linen",
    dimensions: "42 × 64 cm",
    price: 850,
    description: "Placeholder description for Late Arcade. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "collector",
      "geometric"
    ],
    createdAt: "2025-01-10T10:09:41.780Z",
    image: {
      src: "/artworks/acs-1781643915805.webp",
      width: 750,
      height: 750,
      alt: "Late Arcade"
    },
    imageScale: 1
  },
  {
    id: "aw-03",
    slug: "field-ledger",
    title: "Field Ledger",
    year: 2023,
    category: "prints",
    subcategories: [
      "screenprint"
    ],
    medium: "Screenprint, edition of 30",
    dimensions: "79 × 73 cm",
    price: 240,
    description: "Placeholder description for Field Ledger. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "geometric",
      "small-space"
    ],
    createdAt: "2025-01-19T01:23:37.160Z",
    image: {
      src: "/artworks/bc2.webp",
      width: 750,
      height: 750,
      alt: "Field Ledger"
    },
    imageScale: 1
  },
  {
    id: "aw-04",
    slug: "field-signal",
    title: "Field Signal",
    year: 2023,
    category: "drawings",
    subcategories: [
      "ink"
    ],
    medium: "Ink on cotton paper",
    dimensions: "31 × 64 cm",
    price: 3600,
    description: "Placeholder description for Field Signal. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "gift",
      "minimal"
    ],
    createdAt: "2025-01-31T01:16:09.042Z",
    image: {
      src: "/artworks/bluetokuten201.webp",
      width: 750,
      height: 750,
      alt: "Field Signal"
    },
    imageScale: 1
  },
  {
    id: "aw-05",
    slug: "warm-stack",
    title: "Warm Stack",
    year: 2025,
    category: "objects",
    subcategories: [
      "sculpture"
    ],
    medium: "Painted plaster",
    dimensions: "20 × 26 cm",
    price: 2400,
    description: "Placeholder description for Warm Stack. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "studio",
      "monochrome"
    ],
    createdAt: "2025-02-06T20:00:16.267Z",
    image: {
      src: "/artworks/casio-f-91w-1782780620426.webp",
      width: 750,
      height: 750,
      alt: "Warm Stack"
    },
    imageScale: 1
  },
  {
    id: "aw-06",
    slug: "long-season",
    title: "Long Season",
    year: 2024,
    category: "paintings",
    subcategories: [
      "acrylic"
    ],
    medium: "Acrylic on panel",
    dimensions: "119 × 102 cm",
    price: 450,
    description: "Placeholder description for Long Season. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "monochrome",
      "large-format"
    ],
    createdAt: "2025-02-15T02:52:37.304Z",
    image: {
      src: "/artworks/chromium201.webp",
      width: 750,
      height: 750,
      alt: "Long Season"
    },
    imageScale: 1
  },
  {
    id: "aw-07",
    slug: "warm-threshold",
    title: "Warm Threshold",
    year: 2021,
    category: "prints",
    subcategories: [
      "risograph"
    ],
    medium: "Risograph, edition of 50",
    dimensions: "108 × 30 cm",
    price: 1200,
    description: "Placeholder description for Warm Threshold. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "studio",
      "gift"
    ],
    createdAt: "2025-02-27T09:30:19.411Z",
    image: {
      src: "/artworks/daisy-one.webp",
      width: 750,
      height: 750,
      alt: "Warm Threshold"
    },
    imageScale: 1
  },
  {
    id: "aw-08",
    slug: "iron-shelf",
    title: "Iron Shelf",
    year: 2022,
    category: "objects",
    subcategories: [
      "ceramics"
    ],
    medium: "Glazed stoneware",
    dimensions: "47 × 31 cm",
    price: 450,
    description: "Placeholder description for Iron Shelf. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "collector",
      "gift"
    ],
    createdAt: "2025-03-06T03:04:03.487Z",
    image: {
      src: "/artworks/day-off-tumbler.webp",
      width: 750,
      height: 750,
      alt: "Iron Shelf"
    },
    imageScale: 1
  },
  {
    id: "aw-09",
    slug: "quiet-vessel",
    title: "Quiet Vessel",
    year: 2024,
    category: "paintings",
    subcategories: [
      "oil"
    ],
    medium: "Oil on linen",
    dimensions: "39 × 61 cm",
    price: 850,
    description: "Placeholder description for Quiet Vessel. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "geometric",
      "organic"
    ],
    createdAt: "2025-03-14T12:43:07.810Z",
    image: {
      src: "/artworks/eye-jacket-redux.webp",
      width: 750,
      height: 750,
      alt: "Quiet Vessel"
    },
    imageScale: 1
  },
  {
    id: "aw-10",
    slug: "soft-arcade",
    title: "Soft Arcade",
    year: 2023,
    category: "prints",
    subcategories: [
      "screenprint"
    ],
    medium: "Screenprint, edition of 30",
    dimensions: "79 × 113 cm",
    price: 120,
    description: "Placeholder description for Soft Arcade. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "studio"
    ],
    createdAt: "2025-03-26T20:54:55.159Z",
    image: {
      src: "/artworks/floppy-disk-power-bank.webp",
      width: 750,
      height: 750,
      alt: "Soft Arcade"
    },
    imageScale: 1
  },
  {
    id: "aw-11",
    slug: "dry-form",
    title: "Dry Form",
    year: 2025,
    category: "drawings",
    subcategories: [
      "ink"
    ],
    medium: "Ink on cotton paper",
    dimensions: "88 × 75 cm",
    price: 240,
    description: "Placeholder description for Dry Form. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "gift",
      "monochrome"
    ],
    createdAt: "2025-04-05T19:29:55.677Z",
    image: {
      src: "/artworks/headphone-1.webp",
      width: 750,
      height: 750,
      alt: "Dry Form"
    },
    imageScale: 1
  },
  {
    id: "aw-12",
    slug: "dry-tide",
    title: "Dry Tide",
    year: 2020,
    category: "objects",
    subcategories: [
      "sculpture"
    ],
    medium: "Painted plaster",
    dimensions: "24 × 31 cm",
    price: 1200,
    description: "Placeholder description for Dry Tide. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "monochrome",
      "collector"
    ],
    createdAt: "2025-04-11T19:37:51.440Z",
    image: {
      src: "/artworks/image2015-Compressify.webp",
      width: 750,
      height: 750,
      alt: "Dry Tide"
    },
    imageScale: 1
  },
  {
    id: "aw-13",
    slug: "pale-room",
    title: "Pale Room",
    year: 2022,
    category: "paintings",
    subcategories: [
      "acrylic"
    ],
    medium: "Acrylic on panel",
    dimensions: "50 × 39 cm",
    price: 2400,
    description: "Placeholder description for Pale Room. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "collector",
      "monochrome"
    ],
    createdAt: "2025-04-22T18:53:35.267Z",
    image: {
      src: "/artworks/image2020-Compressify.webp",
      width: 750,
      height: 750,
      alt: "Pale Room"
    },
    imageScale: 1
  },
  {
    id: "aw-14",
    slug: "soft-shelf",
    title: "Soft Shelf",
    year: 2022,
    category: "prints",
    subcategories: [
      "risograph"
    ],
    medium: "Risograph, edition of 50",
    dimensions: "30 × 31 cm",
    price: 60,
    description: "Placeholder description for Soft Shelf. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "gift",
      "monochrome"
    ],
    createdAt: "2025-05-02T00:57:42.705Z",
    image: {
      src: "/artworks/image203-Compressify.webp",
      width: 750,
      height: 750,
      alt: "Soft Shelf"
    },
    imageScale: 1
  },
  {
    id: "aw-15",
    slug: "late-garden",
    title: "Late Garden",
    year: 2025,
    category: "objects",
    subcategories: [
      "ceramics"
    ],
    medium: "Glazed stoneware",
    dimensions: "34 × 27 cm",
    price: 180,
    description: "Placeholder description for Late Garden. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "large-format",
      "organic"
    ],
    createdAt: "2025-05-08T05:16:31.471Z",
    image: {
      src: "/artworks/image204-Compressify.webp",
      width: 750,
      height: 750,
      alt: "Late Garden"
    },
    imageScale: 1
  },
  {
    id: "aw-16",
    slug: "inner-room",
    title: "Inner Room",
    year: 2023,
    category: "paintings",
    subcategories: [
      "oil"
    ],
    medium: "Oil on linen",
    dimensions: "71 × 57 cm",
    price: 600,
    description: "Placeholder description for Inner Room. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "gift",
      "warm"
    ],
    createdAt: "2025-05-19T03:33:36.223Z",
    image: {
      src: "/artworks/image206-Compressify.webp",
      width: 750,
      height: 750,
      alt: "Inner Room"
    },
    imageScale: 1
  },
  {
    id: "aw-17",
    slug: "long-room",
    title: "Long Room",
    year: 2022,
    category: "prints",
    subcategories: [
      "screenprint"
    ],
    medium: "Screenprint, edition of 30",
    dimensions: "49 × 99 cm",
    price: 320,
    description: "Placeholder description for Long Room. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "warm",
      "gift"
    ],
    createdAt: "2025-05-26T22:21:38.390Z",
    image: {
      src: "/artworks/image207-Compressify.webp",
      width: 750,
      height: 750,
      alt: "Long Room"
    },
    imageScale: 1
  },
  {
    id: "aw-18",
    slug: "field-weight",
    title: "Field Weight",
    year: 2025,
    category: "drawings",
    subcategories: [
      "ink"
    ],
    medium: "Ink on cotton paper",
    dimensions: "65 × 44 cm",
    price: 2400,
    description: "Placeholder description for Field Weight. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "collector",
      "small-space"
    ],
    createdAt: "2025-06-04T04:53:23.928Z",
    image: {
      src: "/artworks/indigo-wash-hanbok-hoodie.webp",
      width: 750,
      height: 750,
      alt: "Field Weight"
    },
    imageScale: 1
  },
  {
    id: "aw-19",
    slug: "late-measure",
    title: "Late Measure",
    year: 2021,
    category: "objects",
    subcategories: [
      "sculpture"
    ],
    medium: "Painted plaster",
    dimensions: "47 × 25 cm",
    price: 850,
    description: "Placeholder description for Late Measure. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "organic",
      "gift"
    ],
    createdAt: "2025-06-14T05:10:07.901Z",
    image: {
      src: "/artworks/kyoto-woods-classic-2-wick-candle.webp",
      width: 750,
      height: 750,
      alt: "Late Measure"
    },
    imageScale: 1
  },
  {
    id: "aw-20",
    slug: "small-vessel",
    title: "Small Vessel",
    year: 2024,
    category: "paintings",
    subcategories: [
      "acrylic"
    ],
    medium: "Acrylic on panel",
    dimensions: "100 × 31 cm",
    price: 2400,
    description: "Placeholder description for Small Vessel. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "organic",
      "large-format"
    ],
    createdAt: "2025-06-21T01:00:20.213Z",
    image: {
      src: "/artworks/lego-sf-24-ferrari.webp",
      width: 750,
      height: 750,
      alt: "Small Vessel"
    },
    imageScale: 1
  },
  {
    id: "aw-21",
    slug: "pale-season",
    title: "Pale Season",
    year: 2025,
    category: "prints",
    subcategories: [
      "risograph"
    ],
    medium: "Risograph, edition of 50",
    dimensions: "52 × 45 cm",
    price: 320,
    description: "Placeholder description for Pale Season. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "organic",
      "studio"
    ],
    createdAt: "2025-07-03T18:09:56.823Z",
    image: {
      src: "/artworks/linea-mini.webp",
      width: 750,
      height: 750,
      alt: "Pale Season"
    },
    imageScale: 1
  },
  {
    id: "aw-22",
    slug: "paper-arcade",
    title: "Paper Arcade",
    year: 2022,
    category: "objects",
    subcategories: [
      "ceramics"
    ],
    medium: "Glazed stoneware",
    dimensions: "38 × 31 cm",
    price: 320,
    description: "Placeholder description for Paper Arcade. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "minimal",
      "organic"
    ],
    createdAt: "2025-07-13T19:12:54.302Z",
    image: {
      src: "/artworks/matic-1782342391031.webp",
      width: 750,
      height: 750,
      alt: "Paper Arcade"
    },
    imageScale: 1
  },
  {
    id: "aw-23",
    slug: "long-study",
    title: "Long Study",
    year: 2023,
    category: "paintings",
    subcategories: [
      "oil"
    ],
    medium: "Oil on linen",
    dimensions: "95 × 107 cm",
    price: 600,
    description: "Placeholder description for Long Study. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "geometric",
      "warm"
    ],
    createdAt: "2025-07-22T13:24:07.122Z",
    image: {
      src: "/artworks/memo.webp",
      width: 750,
      height: 750,
      alt: "Long Study"
    },
    imageScale: 1
  },
  {
    id: "aw-24",
    slug: "open-orbit",
    title: "Open Orbit",
    year: 2022,
    category: "prints",
    subcategories: [
      "screenprint"
    ],
    medium: "Screenprint, edition of 30",
    dimensions: "60 × 87 cm",
    price: 2400,
    description: "Placeholder description for Open Orbit. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "minimal",
      "gift"
    ],
    createdAt: "2025-07-31T08:38:52.374Z",
    image: {
      src: "/artworks/mesh-case.webp",
      width: 750,
      height: 750,
      alt: "Open Orbit"
    },
    imageScale: 1
  },
  {
    id: "aw-25",
    slug: "long-ledger",
    title: "Long Ledger",
    year: 2020,
    category: "drawings",
    subcategories: [
      "ink"
    ],
    medium: "Ink on cotton paper",
    dimensions: "48 × 97 cm",
    price: 2400,
    description: "Placeholder description for Long Ledger. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "minimal",
      "small-space"
    ],
    createdAt: "2025-08-09T05:43:02.867Z",
    image: {
      src: "/artworks/micom-rice-cooker.webp",
      width: 750,
      height: 750,
      alt: "Long Ledger"
    },
    imageScale: 1
  },
  {
    id: "aw-26",
    slug: "soft-form",
    title: "Soft Form",
    year: 2022,
    category: "objects",
    subcategories: [
      "sculpture"
    ],
    medium: "Painted plaster",
    dimensions: "25 × 13 cm",
    price: 600,
    description: "Placeholder description for Soft Form. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "small-space",
      "studio"
    ],
    createdAt: "2025-08-16T15:44:14.634Z",
    image: {
      src: "/artworks/mju-ii201.webp",
      width: 750,
      height: 750,
      alt: "Soft Form"
    },
    imageScale: 1
  },
  {
    id: "aw-27",
    slug: "warm-shelf",
    title: "Warm Shelf",
    year: 2021,
    category: "paintings",
    subcategories: [
      "acrylic"
    ],
    medium: "Acrylic on panel",
    dimensions: "111 × 72 cm",
    price: 1200,
    description: "Placeholder description for Warm Shelf. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "large-format",
      "collector"
    ],
    createdAt: "2025-08-23T17:08:31.025Z",
    image: {
      src: "/artworks/mnosyne201.webp",
      width: 750,
      height: 750,
      alt: "Warm Shelf"
    },
    imageScale: 1
  },
  {
    id: "aw-28",
    slug: "pale-vessel",
    title: "Pale Vessel",
    year: 2021,
    category: "prints",
    subcategories: [
      "risograph"
    ],
    medium: "Risograph, edition of 50",
    dimensions: "119 × 92 cm",
    price: 5200,
    description: "Placeholder description for Pale Vessel. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "small-space",
      "minimal"
    ],
    createdAt: "2025-09-01T01:09:37.007Z",
    image: {
      src: "/artworks/neo.webp",
      width: 750,
      height: 750,
      alt: "Pale Vessel"
    },
    imageScale: 1
  },
  {
    id: "aw-29",
    slug: "iron-vessel",
    title: "Iron Vessel",
    year: 2022,
    category: "objects",
    subcategories: [
      "ceramics"
    ],
    medium: "Glazed stoneware",
    dimensions: "37 × 22 cm",
    price: 600,
    description: "Placeholder description for Iron Vessel. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "monochrome"
    ],
    createdAt: "2025-09-13T23:46:30.743Z",
    image: {
      src: "/artworks/pandan-coconut-sparkler.webp",
      width: 1200,
      height: 1200,
      alt: "Iron Vessel"
    },
    imageScale: 1
  },
  {
    id: "aw-30",
    slug: "salt-vessel",
    title: "Salt Vessel",
    year: 2025,
    category: "paintings",
    subcategories: [
      "oil"
    ],
    medium: "Oil on linen",
    dimensions: "66 × 113 cm",
    price: 320,
    description: "Placeholder description for Salt Vessel. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "geometric",
      "collector"
    ],
    createdAt: "2025-09-20T09:14:48.026Z",
    image: {
      src: "/artworks/powershotelph201.webp",
      width: 750,
      height: 750,
      alt: "Salt Vessel"
    },
    imageScale: 1
  },
  {
    id: "aw-31",
    slug: "paper-horizon",
    title: "Paper Horizon",
    year: 2021,
    category: "prints",
    subcategories: [
      "screenprint"
    ],
    medium: "Screenprint, edition of 30",
    dimensions: "116 × 85 cm",
    price: 120,
    description: "Placeholder description for Paper Horizon. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "gift",
      "large-format"
    ],
    createdAt: "2025-10-01T05:38:49.053Z",
    image: {
      src: "/artworks/puma-speedcar.webp",
      width: 750,
      height: 750,
      alt: "Paper Horizon"
    },
    imageScale: 1
  },
  {
    id: "aw-32",
    slug: "low-orbit",
    title: "Low Orbit",
    year: 2019,
    category: "drawings",
    subcategories: [
      "ink"
    ],
    medium: "Ink on cotton paper",
    dimensions: "39 × 103 cm",
    price: 1200,
    description: "Placeholder description for Low Orbit. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "minimal",
      "gift"
    ],
    createdAt: "2025-10-08T21:32:58.818Z",
    image: {
      src: "/artworks/s-tter-15.webp",
      width: 750,
      height: 750,
      alt: "Low Orbit"
    },
    imageScale: 1
  },
  {
    id: "aw-33",
    slug: "open-season",
    title: "Open Season",
    year: 2019,
    category: "objects",
    subcategories: [
      "sculpture"
    ],
    medium: "Painted plaster",
    dimensions: "42 × 29 cm",
    price: 2400,
    description: "Placeholder description for Open Season. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "gift",
      "warm"
    ],
    createdAt: "2025-10-18T01:37:19.386Z",
    image: {
      src: "/artworks/strathmore-sketchbook.webp",
      width: 750,
      height: 750,
      alt: "Open Season"
    },
    imageScale: 1
  },
  {
    id: "aw-34",
    slug: "warm-garden",
    title: "Warm Garden",
    year: 2024,
    category: "paintings",
    subcategories: [
      "acrylic"
    ],
    medium: "Acrylic on panel",
    dimensions: "89 × 55 cm",
    price: 320,
    description: "Placeholder description for Warm Garden. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "studio",
      "large-format"
    ],
    createdAt: "2025-10-27T21:38:45.456Z",
    image: {
      src: "/artworks/stream-ring-1782337785892.webp",
      width: 750,
      height: 750,
      alt: "Warm Garden"
    },
    imageScale: 1
  },
  {
    id: "aw-35",
    slug: "paper-weight",
    title: "Paper Weight",
    year: 2023,
    category: "prints",
    subcategories: [
      "risograph"
    ],
    medium: "Risograph, edition of 50",
    dimensions: "56 × 64 cm",
    price: 2400,
    description: "Placeholder description for Paper Weight. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "minimal",
      "organic"
    ],
    createdAt: "2025-11-06T03:09:34.677Z",
    image: {
      src: "/artworks/supremeboxcutter201.webp",
      width: 750,
      height: 750,
      alt: "Paper Weight"
    },
    imageScale: 1
  },
  {
    id: "aw-36",
    slug: "small-signal",
    title: "Small Signal",
    year: 2024,
    category: "objects",
    subcategories: [
      "ceramics"
    ],
    medium: "Glazed stoneware",
    dimensions: "30 × 21 cm",
    price: 5200,
    description: "Placeholder description for Small Signal. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "warm"
    ],
    createdAt: "2025-11-14T09:07:46.870Z",
    image: {
      src: "/artworks/swingtop-lighter-1782782560023.webp",
      width: 750,
      height: 750,
      alt: "Small Signal"
    },
    imageScale: 1
  },
  {
    id: "aw-37",
    slug: "paper-threshold",
    title: "Paper Threshold",
    year: 2021,
    category: "paintings",
    subcategories: [
      "oil"
    ],
    medium: "Oil on linen",
    dimensions: "72 × 92 cm",
    price: 1800,
    description: "Placeholder description for Paper Threshold. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "collector",
      "minimal"
    ],
    createdAt: "2025-11-22T14:46:59.652Z",
    image: {
      src: "/artworks/teddy-sofa.webp",
      width: 750,
      height: 750,
      alt: "Paper Threshold"
    },
    imageScale: 1
  },
  {
    id: "aw-38",
    slug: "second-measure",
    title: "Second Measure",
    year: 2020,
    category: "prints",
    subcategories: [
      "screenprint"
    ],
    medium: "Screenprint, edition of 30",
    dimensions: "36 × 107 cm",
    price: 60,
    description: "Placeholder description for Second Measure. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "small-space",
      "geometric"
    ],
    createdAt: "2025-12-02T04:37:57.849Z",
    image: {
      src: "/artworks/transparent-speaker.webp",
      width: 750,
      height: 750,
      alt: "Second Measure"
    },
    imageScale: 1
  },
  {
    id: "aw-39",
    slug: "open-vessel",
    title: "Open Vessel",
    year: 2025,
    category: "drawings",
    subcategories: [
      "ink"
    ],
    medium: "Ink on cotton paper",
    dimensions: "65 × 36 cm",
    price: 320,
    description: "Placeholder description for Open Vessel. Replace with a note about the work: what it is, how it was made, and anything a visitor should know.",
    tags: [
      "gift",
      "minimal"
    ],
    createdAt: "2025-12-12T10:37:54.549Z",
    image: {
      src: "/artworks/varmblixt-led-table-wall-lamp-orange-glass-round-12.webp",
      width: 750,
      height: 750,
      alt: "Open Vessel"
    },
    imageScale: 1
  },
  {
    id: "aw-40",
    slug: "matcha",
    title: "Matcha",
    year: 2026,
    category: "objects",
    subcategories: ["still-life"],
    medium: "Still life",
    dimensions: "—",
    price: null,
    description: "Iced matcha latte. Placeholder description: replace with a note about the work.",
    tags: ["matcha", "green", "drink"],
    createdAt: "2026-12-07T14:11:00.000Z",
    image: {
      src: "/artworks/pngtree-iced-matcha-latte-in-a-plastic-cup-png-image_16393408.png",
      width: 505,
      height: 361,
      alt: "Iced matcha latte in a plastic cup",
    },
    imageScale: 1,
  },
  // Added from public/artworks/. Titles come from the file names; no other
  // details are known yet, so medium, year, size, price and category are omitted.
  {
    id: "aw-41",
    slug: "kirsch-night",
    title: "Kirsch Night",
    subcategories: [],
    description: "",
    tags: [],
    createdAt: "2026-12-08T03:13:54.000Z",
    image: { src: "/artworks/kirsch-night.webp", width: 1051, height: 701, alt: "Kirsch Night" },
    imageScale: 1,
  },
  {
    id: "aw-42",
    slug: "kirsch-systems",
    title: "Kirsch Systems",
    subcategories: [],
    description: "",
    tags: [],
    createdAt: "2026-12-08T03:15:58.000Z",
    image: { src: "/artworks/kirsch-systems.webp", width: 480, height: 320, alt: "Kirsch Systems" },
    imageScale: 1,
  },
];
