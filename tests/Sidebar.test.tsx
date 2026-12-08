// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import Sidebar from "@/components/Sidebar";
import { PRICE_MAX, categories } from "@/lib/artworks";
import type { FilterState } from "@/lib/filter";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const initial: FilterState = {
  query: "",
  deep: false,
  category: null,
  subcategory: null,
  sort: "default",
  priceMin: 0,
  priceMax: PRICE_MAX,
};

function Harness({ onState }: { onState: (f: FilterState) => void }) {
  const [filters, set] = useState(initial);
  return (
    <Sidebar
      open
      categories={categories}
      filters={filters}
      setFilters={(u) =>
        set((f) => {
          const next = { ...f, ...u };
          onState(next);
          return next;
        })
      }
      onNewsletter={() => {}}
      onNavigate={() => {}}
    />
  );
}

describe("Sidebar", () => {
  it("selects a category and reveals its subcategories", () => {
    const seen = vi.fn();
    render(<Harness onState={seen} />);
    const objects = screen.getByRole("button", { name: "Objects" });
    expect(objects.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(objects);
    expect(objects.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Ceramics" }));
    expect(seen).toHaveBeenLastCalledWith(expect.objectContaining({ category: "objects", subcategory: "ceramics" }));
  });

  it("clicking an open category again clears it", () => {
    const seen = vi.fn();
    render(<Harness onState={seen} />);
    const prints = screen.getByRole("button", { name: "Prints" });
    fireEvent.click(prints);
    fireEvent.click(prints);
    expect(seen).toHaveBeenLastCalledWith(expect.objectContaining({ category: null, subcategory: null }));
  });

  it("marks exactly one sort option as checked", () => {
    render(<Harness onState={() => {}} />);
    fireEvent.click(screen.getByRole("radio", { name: "Latest Added" }));
    const checked = screen.getAllByRole("radio").filter((r) => r.getAttribute("aria-checked") === "true");
    expect(checked.map((r) => r.textContent)).toEqual(["Latest Added"]);
  });

  it("searches live and switches to deep search on Enter", () => {
    const seen = vi.fn();
    render(<Harness onState={seen} />);
    const box = screen.getByRole("textbox", { name: "Search artworks" });
    fireEvent.change(box, { target: { value: "warm" } });
    expect(seen).toHaveBeenLastCalledWith(expect.objectContaining({ query: "warm", deep: false }));
    fireEvent.keyDown(box, { key: "Enter" });
    expect(seen).toHaveBeenLastCalledWith(expect.objectContaining({ deep: true }));
    expect(screen.getByText(/Deep search:/)).toBeTruthy();
  });

  it("Escape clears the search", () => {
    const seen = vi.fn();
    render(<Harness onState={seen} />);
    const box = screen.getByRole("textbox", { name: "Search artworks" });
    fireEvent.change(box, { target: { value: "salt" } });
    fireEvent.keyDown(box, { key: "Escape" });
    expect(seen).toHaveBeenLastCalledWith(expect.objectContaining({ query: "", deep: false }));
  });

  it("does not put newlines into the query", () => {
    const seen = vi.fn();
    render(<Harness onState={seen} />);
    fireEvent.change(screen.getByRole("textbox", { name: "Search artworks" }), { target: { value: "a\nb" } });
    expect(seen).toHaveBeenLastCalledWith(expect.objectContaining({ query: "ab" }));
  });
});
