// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import PriceRange from "@/components/PriceRange";

function Harness() {
  const [v, set] = useState({ min: 0, max: 5000 });
  return <PriceRange min={v.min} max={v.max} limit={5000} onChange={(min, max) => set({ min, max })} />;
}

const thumb = (name: string) => screen.getByRole("slider", { name });

describe("PriceRange", () => {
  it("shows the open-ended top label at the limit", () => {
    render(<Harness />);
    expect(thumb("Maximum price").getAttribute("aria-valuetext")).toBe("$5000+");
    expect(screen.getByText("$5000+")).toBeTruthy();
  });

  it("moves in 50-dollar steps with arrow keys", () => {
    render(<Harness />);
    fireEvent.keyDown(thumb("Minimum price"), { key: "ArrowRight" });
    fireEvent.keyDown(thumb("Minimum price"), { key: "ArrowUp" });
    expect(thumb("Minimum price").getAttribute("aria-valuenow")).toBe("100");
  });

  it("applies every press in a rapid burst", () => {
    render(<Harness />);
    for (let i = 0; i < 20; i++) fireEvent.keyDown(thumb("Maximum price"), { key: "ArrowLeft" });
    expect(thumb("Maximum price").getAttribute("aria-valuenow")).toBe("4000");
  });

  it("never lets the thumbs cross or leave the range", () => {
    render(<Harness />);
    for (let i = 0; i < 200; i++) fireEvent.keyDown(thumb("Minimum price"), { key: "ArrowRight" });
    expect(thumb("Minimum price").getAttribute("aria-valuenow")).toBe("4950");
    for (let i = 0; i < 200; i++) fireEvent.keyDown(thumb("Minimum price"), { key: "ArrowLeft" });
    expect(thumb("Minimum price").getAttribute("aria-valuenow")).toBe("0");
  });

  it("ignores unrelated keys", () => {
    render(<Harness />);
    fireEvent.keyDown(thumb("Minimum price"), { key: "a" });
    expect(thumb("Minimum price").getAttribute("aria-valuenow")).toBe("0");
  });
});
