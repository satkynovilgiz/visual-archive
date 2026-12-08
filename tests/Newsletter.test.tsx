// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Newsletter from "@/components/Newsletter";

describe("Newsletter", () => {
  it("is hidden from assistive tech while closed", () => {
    render(<Newsletter open={false} onClose={() => {}} />);
    expect(screen.getByRole("dialog", { hidden: true }).getAttribute("aria-hidden")).toBe("true");
  });

  it("says nothing was sent, and makes no network request", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<Newsletter open onClose={() => {}} />);
    fireEvent.change(screen.getByPlaceholderText("you@example.com"), { target: { value: "a@b.test" } });
    fireEvent.submit(screen.getByRole("button", { name: "Subscribe" }).closest("form")!);
    expect(screen.getByText(/no email was sent/i)).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it("clears the notice when the address is edited", () => {
    render(<Newsletter open onClose={() => {}} />);
    const input = screen.getByPlaceholderText("you@example.com");
    fireEvent.submit(input.closest("form")!);
    fireEvent.change(input, { target: { value: "x" } });
    expect(screen.queryByText(/no email was sent/i)).toBeNull();
  });

  it("closes on Escape, on the close button and on the backdrop", () => {
    const onClose = vi.fn();
    render(<Newsletter open onClose={onClose} />);
    fireEvent.keyDown(window, { key: "Escape" });
    fireEvent.click(screen.getByRole("button", { name: "Close newsletter" }));
    fireEvent.click(screen.getByRole("dialog"));
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it("does not close when clicking inside the card", () => {
    const onClose = vi.fn();
    render(<Newsletter open onClose={onClose} />);
    fireEvent.click(screen.getByRole("heading"));
    expect(onClose).not.toHaveBeenCalled();
  });
});
