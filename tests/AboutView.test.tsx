// @vitest-environment jsdom
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AboutView from "@/components/AboutView";
import { SITE } from "@/lib/site";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

describe("AboutView", () => {
  it("lists the configured links, opening in a new tab", () => {
    render(<AboutView />);
    for (const l of SITE.links) {
      const a = screen.getByRole("link", { name: l.label });
      expect(a.getAttribute("href")).toBe(l.href);
      expect(a.getAttribute("target")).toBe("_blank");
      expect(a.getAttribute("rel")).toContain("noopener");
    }
  });

  it("links back to the gallery", () => {
    render(<AboutView />);
    expect(screen.getByRole("link", { name: "Gallery →" }).getAttribute("href")).toBe("/");
  });

  it("copies the contact email and confirms", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(<AboutView />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: `Copy ${SITE.contactEmail}` }));
    });
    expect(writeText).toHaveBeenCalledWith(SITE.contactEmail);
    expect(screen.getByText("Copied")).toBeTruthy();
  });

  it("opens the newsletter", () => {
    render(<AboutView />);
    fireEvent.click(screen.getByRole("button", { name: "Newsletter →" }));
    expect(screen.getByRole("dialog", { name: "Newsletter" }).getAttribute("aria-hidden")).toBe("false");
  });
});
