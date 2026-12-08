/**
 * Newsletter "frame": while the newsletter is open, tiles shrink and fly into
 * a ring of cells around the edge of the viewport, leaving the centre empty
 * for the sign-up card. Matches the reference: row-major order, 700ms
 * cubic-bezier(0.16, 1, 0.3, 1) for transforms, 500ms for opacity.
 */

export interface FrameCell {
  /** Top-left of the tile's square image area, in viewport pixels. */
  x: number;
  y: number;
  size: number;
}

export interface FrameLayout {
  cells: FrameCell[];
  cols: number;
  rows: number;
}

/** Below this width the frame is skipped and tiles simply fade out. */
export const FRAME_MIN_WIDTH = 768;

export function frameLayout(vw: number, vh: number, pad = 32): FrameLayout {
  if (vw < FRAME_MIN_WIDTH) return { cells: [], cols: 0, rows: 0 };
  const cols = vw >= 1280 ? 7 : vw >= 1024 ? 6 : 5;
  const cellW = (vw - pad * 2) / cols;
  const size = Math.round(cellW * 0.58);
  // Square-ish cells: as many rows as fit, at least 3 so there is a centre.
  const rows = Math.max(3, Math.floor((vh - pad * 2) / (cellW * 0.66)));
  const cellH = (vh - pad * 2) / rows;
  // Centre hole: the middle columns, every row but the first and last.
  const holeCols = cols >= 7 ? 3 : cols - 2;
  const holeStart = Math.floor((cols - holeCols) / 2);
  const cells: FrameCell[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const inHole = r > 0 && r < rows - 1 && c >= holeStart && c < holeStart + holeCols;
      if (inHole) continue;
      cells.push({
        x: Math.round(pad + c * cellW + (cellW - size) / 2),
        y: Math.round(pad + r * cellH + (cellH - size) / 2),
        size,
      });
    }
  }
  return { cells, cols, rows };
}

export interface FrameTransform {
  transform: string;
  opacity: number;
}

/** Transform that moves a tile's image from `from` (untransformed) into `cell`. */
export function toCell(from: { x: number; y: number; width: number }, cell: FrameCell): FrameTransform {
  const s = cell.size / from.width;
  return {
    transform: `translate(${(cell.x - from.x).toFixed(2)}px, ${(cell.y - from.y).toFixed(2)}px) scale(${s.toFixed(4)})`,
    opacity: 1,
  };
}

export const HIDDEN: FrameTransform = { transform: "none", opacity: 0 };
