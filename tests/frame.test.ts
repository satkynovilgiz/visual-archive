import { describe, expect, it } from "vitest";
import { FRAME_MIN_WIDTH, frameLayout, toCell } from "@/lib/frame";

describe("frameLayout", () => {
  it("is empty on narrow screens", () => {
    expect(frameLayout(FRAME_MIN_WIDTH - 1, 800).cells).toHaveLength(0);
  });

  it("uses 7 columns on wide screens and leaves a centre hole", () => {
    const f = frameLayout(1470, 745);
    expect(f.cols).toBe(7);
    // 7 × rows minus a 3-wide hole on every inner row.
    expect(f.cells).toHaveLength(f.cols * f.rows - 3 * (f.rows - 2));
  });

  it("keeps every cell inside the viewport", () => {
    for (const [w, h] of [[1470, 745], [1280, 720], [1024, 768], [800, 1000]]) {
      for (const c of frameLayout(w, h).cells) {
        expect(c.x).toBeGreaterThanOrEqual(0);
        expect(c.y).toBeGreaterThanOrEqual(0);
        expect(c.x + c.size).toBeLessThanOrEqual(w);
        expect(c.y + c.size).toBeLessThanOrEqual(h);
      }
    }
  });

  it("leaves the centre of the screen clear for the card", () => {
    const [w, h] = [1470, 745];
    const centre = { x: w / 2, y: h / 2 };
    for (const c of frameLayout(w, h).cells) {
      const inside = centre.x >= c.x && centre.x <= c.x + c.size && centre.y >= c.y && centre.y <= c.y + c.size;
      expect(inside).toBe(false);
    }
  });

  it("orders cells row by row", () => {
    const cells = frameLayout(1470, 745).cells;
    for (let i = 1; i < cells.length; i++) {
      const prev = cells[i - 1];
      expect(cells[i].y > prev.y || (cells[i].y === prev.y && cells[i].x > prev.x)).toBe(true);
    }
  });
});

describe("toCell", () => {
  it("translates and scales a tile onto its cell", () => {
    const t = toCell({ x: 100, y: 50, width: 200 }, { x: 40, y: 20, size: 100 });
    expect(t.transform).toBe("translate(-60.00px, -30.00px) scale(0.5000)");
    expect(t.opacity).toBe(1);
  });
});
