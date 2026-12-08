import { describe, expect, it } from "vitest";
import { columnsFor } from "@/lib/useColumns";

describe("columnsFor", () => {
  it("matches the CSS grid breakpoints", () => {
    expect(columnsFor(375)).toBe(3);
    expect(columnsFor(767)).toBe(3);
    expect(columnsFor(768)).toBe(4);
    expect(columnsFor(1023)).toBe(4);
    expect(columnsFor(1024)).toBe(5);
    expect(columnsFor(1279)).toBe(5);
    expect(columnsFor(1280)).toBe(6);
    expect(columnsFor(2560)).toBe(6);
  });
});
