// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { beforeAll, describe, expect, it } from "vitest";
import { useFocusTrap } from "@/lib/useFocusTrap";

beforeAll(() => {
  // jsdom has no layout; treat every element as visible.
  Element.prototype.getClientRects = () => [{}] as unknown as DOMRectList;
});

function Trap({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, active);
  return (
    <>
      <button>outside</button>
      <div ref={ref} tabIndex={-1}>
        <button>first</button>
        <button>last</button>
      </div>
    </>
  );
}

const btn = (name: string) => screen.getByRole("button", { name });

describe("useFocusTrap", () => {
  it("wraps Tab from the last element to the first", () => {
    render(<Trap active />);
    btn("last").focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(btn("first"));
  });

  it("wraps Shift+Tab from the first element to the last", () => {
    render(<Trap active />);
    btn("first").focus();
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(btn("last"));
  });

  it("pulls focus back in from outside", () => {
    render(<Trap active />);
    btn("outside").focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(btn("first"));
  });

  it("does nothing when inactive", () => {
    render(<Trap active={false} />);
    btn("last").focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(btn("last"));
  });
});
