import { describe, expect, it } from "vitest";
import { formatPrice } from "@/lib/format";

describe("formatPrice", () => {
  it("formats dollars with thousands separators", () => {
    expect(formatPrice(60)).toBe("$60");
    expect(formatPrice(5200)).toBe("$5,200");
  });

  it("labels works without a price", () => {
    expect(formatPrice(null)).toBe("Not for sale");
  });

  it("shows nothing when no price is listed", () => {
    expect(formatPrice(undefined)).toBe("");
  });

  it("keeps zero as a price", () => {
    expect(formatPrice(0)).toBe("$0");
  });
});
