import { Anchor, Animate, Slide, Table } from "presenter";

const table = Table({
  columns: ["Planet", "Moons", { title: "Year", format: { suffix: " days" } }],
  rows: [
    ["Earth", 1, 365],
    ["Mars", 2, 687],
    ["Venus", 0, 225],
  ],
  rowsShown: 0,
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  width: 2800,
  fontSize: 140,
});

export const slide = Slide({
  objects: [table],
  animations: [
    Animate(table, { rowsShown: null }),
    Animate(table, { highlight: "Mars" }),
    Animate(table, { highlight: ["Venus", "Moons"] }),
  ],
});
