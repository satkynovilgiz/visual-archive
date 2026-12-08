"use client";

import { useEffect, useState } from "react";

/** Grid columns at a viewport width; mirrors the --grid-cols breakpoints in globals.css. */
export function columnsFor(width: number): number {
  return width < 768 ? 3 : width < 1024 ? 4 : width < 1280 ? 5 : 6;
}

/** Current grid column count, used to stagger the entrance wave by row. */
export function useColumns(): number {
  const [cols, setCols] = useState(6);
  useEffect(() => {
    const read = () => setCols(columnsFor(window.innerWidth));
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);
  return cols;
}
