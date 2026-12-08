// @vitest-environment jsdom
// Regression: the production gallery rendered empty with default filters
// because the image files were not in the deployed checkout.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import Archive from "@/components/Archive";
import { PRICE_MAX, artworks, categories } from "@/lib/artworks";
import { applyFilters, type FilterState } from "@/lib/filter";
import { withExistingImages } from "@/lib/images";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

beforeAll(() => {
  window.matchMedia ??= ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} })) as never;
});

const defaults: FilterState = {
  query: "",
  deep: false,
  category: null,
  subcategory: null,
  sort: "default",
  priceMin: 0,
  priceMax: PRICE_MAX,
};

// Same check the home page runs at build time.
const publicFile = (src: string) => existsSync(join(process.cwd(), "public", decodeURIComponent(src)));
const shown = withExistingImages(artworks, publicFile);

describe("gallery with default filters", () => {
  it("is not empty after the build-time image check", () => {
    expect(shown.length, "no artwork image files found in public/artworks — are they committed?").toBeGreaterThan(0);
  });

  it("shows every catalogue entry (default filters drop nothing)", () => {
    expect(applyFilters(shown, defaults)).toHaveLength(shown.length);
    expect(shown).toHaveLength(artworks.length);
  });

  it("renders a tile for each artwork and no empty-state message", () => {
    render(<Archive artworks={shown} categories={categories} />);
    expect(screen.queryAllByRole("button", { name: /^View / })).toHaveLength(shown.length);
    expect(screen.queryByText("Nothing matches these filters.")).toBeNull();
    expect(screen.queryByText("No artwork to show yet.")).toBeNull();
  });

  it("keeps works with no price or category under the defaults", () => {
    const bare = artworks.filter((a) => a.price === undefined || a.category === undefined);
    const ids = new Set(applyFilters(artworks, defaults).map((a) => a.id));
    for (const a of bare) expect(ids.has(a.id), a.id).toBe(true);
  });
});

describe("empty states", () => {
  it("says there is no artwork when the catalogue itself is empty", () => {
    render(<Archive artworks={[]} categories={categories} />);
    expect(screen.getByText("No artwork to show yet.")).toBeTruthy();
    expect(screen.queryByText("Nothing matches these filters.")).toBeNull();
  });
});
