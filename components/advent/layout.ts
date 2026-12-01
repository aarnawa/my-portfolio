// Where each door sits. Real advent calendars scatter the numbers, so this
// one does too. On wide screens the doors tile a 6×6 grid exactly; on small
// screens they flow into 3 columns in the same order.

export type Paint = "red" | "berry" | "cream" | "blush" | "pine";
export type Numeral = "block" | "serif" | "outline";
export type Pattern = "stripes" | "dots" | "ribbon";

export type DoorSpec = {
  col: number;
  row: number;
  w: 1 | 2;
  h: 1 | 2;
  paint: Paint;
  numeral: Numeral;
  pattern?: Pattern;
};

export const DOORS: Record<number, DoorSpec> = {
  7: { col: 1, row: 1, w: 1, h: 1, paint: "cream", numeral: "block" },
  18: { col: 2, row: 1, w: 2, h: 1, paint: "red", numeral: "serif", pattern: "stripes" },
  3: { col: 4, row: 1, w: 1, h: 1, paint: "pine", numeral: "block" },
  25: { col: 5, row: 1, w: 2, h: 2, paint: "red", numeral: "block", pattern: "ribbon" },
  12: { col: 1, row: 2, w: 1, h: 2, paint: "blush", numeral: "outline" },
  1: { col: 2, row: 2, w: 1, h: 1, paint: "pine", numeral: "block" },
  21: { col: 3, row: 2, w: 1, h: 1, paint: "cream", numeral: "serif" },
  9: { col: 4, row: 2, w: 1, h: 1, paint: "berry", numeral: "block" },
  15: { col: 2, row: 3, w: 2, h: 1, paint: "red", numeral: "serif", pattern: "dots" },
  4: { col: 4, row: 3, w: 1, h: 2, paint: "cream", numeral: "block" },
  23: { col: 5, row: 3, w: 1, h: 1, paint: "blush", numeral: "outline" },
  11: { col: 6, row: 3, w: 1, h: 1, paint: "pine", numeral: "block" },
  6: { col: 1, row: 4, w: 1, h: 1, paint: "berry", numeral: "serif" },
  19: { col: 2, row: 4, w: 1, h: 1, paint: "cream", numeral: "block" },
  14: { col: 3, row: 4, w: 1, h: 1, paint: "pine", numeral: "block" },
  2: { col: 5, row: 4, w: 2, h: 1, paint: "red", numeral: "serif" },
  24: { col: 1, row: 5, w: 2, h: 1, paint: "blush", numeral: "block", pattern: "stripes" },
  10: { col: 3, row: 5, w: 1, h: 1, paint: "berry", numeral: "block" },
  17: { col: 4, row: 5, w: 1, h: 1, paint: "red", numeral: "outline" },
  5: { col: 5, row: 5, w: 1, h: 1, paint: "cream", numeral: "serif" },
  22: { col: 6, row: 5, w: 1, h: 2, paint: "pine", numeral: "block" },
  13: { col: 1, row: 6, w: 1, h: 1, paint: "red", numeral: "block" },
  8: { col: 2, row: 6, w: 1, h: 1, paint: "pine", numeral: "block" },
  20: { col: 3, row: 6, w: 2, h: 1, paint: "cream", numeral: "outline", pattern: "dots" },
  16: { col: 5, row: 6, w: 1, h: 1, paint: "berry", numeral: "block" },
};

/** Reading order of the grid, for the small-screen flow. */
export const DOOR_ORDER = Object.entries(DOORS)
  .sort(([, a], [, b]) => a.row - b.row || a.col - b.col)
  .map(([day]) => Number(day));

type PaintSpec = { face: string; ink: string; sub: string; perf: string };

export const PAINTS: Record<Paint, PaintSpec> = {
  red: { face: "#d92d20", ink: "#f6e9da", sub: "rgba(246,233,218,0.72)", perf: "rgba(246,233,218,0.5)" },
  berry: { face: "#a81d14", ink: "#f3c4bb", sub: "rgba(246,233,218,0.65)", perf: "rgba(246,233,218,0.4)" },
  cream: { face: "#f6e9da", ink: "#c22417", sub: "rgba(120,30,20,0.6)", perf: "rgba(160,40,25,0.35)" },
  blush: { face: "#eeb5ad", ink: "#8f1a10", sub: "rgba(110,20,12,0.6)", perf: "rgba(120,25,15,0.35)" },
  pine: { face: "#1f4a37", ink: "#f4c15d", sub: "rgba(246,233,218,0.6)", perf: "rgba(244,193,93,0.4)" },
};

export const BULB_COLORS = ["#f4c15d", "#ff5a4a", "#4fc185", "#f6a6c6", "#9fd8ff"];
