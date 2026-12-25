import { Anchor, Animate, Circle, Color, Grid, Slide } from "presenter";

const colors = [
  "#dc2626",
  "#f59e0b",
  "#16a34a",
  "#2563eb",
  "#7c3aed",
  "#db2777",
];

const circles = colors.map((color) =>
  Circle({ radius: 220, fillColor: Color(color) }),
);

const grid = Grid({
  items: circles,
  cols: 3,
  gapX: 120,
  gapY: 120,
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
});

export const slide = Slide({
  objects: [grid],
  animations: [
    Animate(grid, { cols: 2 }),
    Animate(grid, { cols: 3, items: [...circles].reverse() }),
  ],
});
