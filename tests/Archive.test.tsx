// @vitest-environment jsdom
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import Archive from "@/components/Archive";
import { artworks, categories } from "@/lib/artworks";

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
  // jsdom lacks these browser APIs.
  window.matchMedia ??= ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} })) as never;
  Element.prototype.animate ??= function () {
    const a = { onfinish: null as null | (() => void), cancel() {}, finished: Promise.resolve() };
    queueMicrotask(() => a.onfinish?.());
    return a as unknown as Animation;
  };
  Element.prototype.getAnimations ??= () => [];
  Element.prototype.scrollIntoView ??= () => {};
});

const tiles = () => screen.queryAllByRole("button", { name: /^View / });

describe("Archive", () => {
  it("renders every artwork", () => {
    render(<Archive artworks={artworks} categories={categories} />);
    expect(tiles()).toHaveLength(artworks.length);
  });

  it("filters by category from the sidebar", () => {
    render(<Archive artworks={artworks} categories={categories} />);
    fireEvent.click(screen.getByRole("button", { name: "Prints" }));
    const expected = artworks.filter((a) => a.category === "prints").length;
    expect(tiles()).toHaveLength(expected);
  });

  it("shows an empty state when nothing matches", () => {
    render(<Archive artworks={artworks} categories={categories} />);
    fireEvent.change(screen.getByRole("textbox", { name: "Search artworks" }), { target: { value: "zzzz" } });
    expect(screen.getByText("Nothing matches these filters.")).toBeTruthy();
  });

  it("opens the detail view, steps with arrows and closes with Escape", async () => {
    render(<Archive artworks={artworks} categories={categories} />);
    fireEvent.click(tiles()[0]);
    const dialog = screen.getByRole("dialog", { name: artworks[0].title });
    expect(within(dialog).getByRole("heading").textContent).toBe(artworks[0].title);
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByRole("dialog", { name: artworks[1].title })).toBeTruthy();
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(screen.getByRole("dialog", { name: artworks[artworks.length - 1].title })).toBeTruthy();
    await act(async () => {
      fireEvent.keyDown(window, { key: "Escape" });
    });
    expect(screen.queryByRole("dialog", { name: artworks[artworks.length - 1].title })).toBeNull();
  });

  it("hides the opened tile while its detail view is showing", () => {
    const { container } = render(<Archive artworks={artworks} categories={categories} />);
    fireEvent.click(tiles()[2]);
    const media = container.querySelector(`[data-id="${artworks[2].id}"] [data-media]`)!;
    expect(media.className).toContain("opacity-0");
  });

  it("opens and closes the newsletter", () => {
    render(<Archive artworks={artworks} categories={categories} />);
    fireEvent.click(screen.getByRole("button", { name: "Newsletter →" }));
    const nl = screen.getByRole("dialog", { name: "Newsletter" });
    expect(nl.getAttribute("aria-hidden")).toBe("false");
    fireEvent.click(within(nl).getByRole("button", { name: "Close newsletter" }));
    expect(nl.getAttribute("aria-hidden")).toBe("true");
  });

  it("closes the mobile menu with Escape", () => {
    render(<Archive artworks={artworks} categories={categories} />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded")).toBe("false");
  });

  it("toggles the mobile menu label", () => {
    render(<Archive artworks={artworks} categories={categories} />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "Close menu" }).getAttribute("aria-expanded")).toBe("true");
  });
});
