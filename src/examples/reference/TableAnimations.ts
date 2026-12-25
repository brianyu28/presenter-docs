import { Animate, Color, Slide, Table } from "presenter";

const table = Table({
  columns: ["Planet", "Moons", { title: "Year", format: { suffix: " days" } }],
  rows: [
    ["Venus", 0, 225],
    ["Earth", 1, 365],
    ["Mars", 2, 687],
  ],
  headerBackgroundColor: Color("#2563eb"),
  stripeColor: Color("#eff6ff"),
  fontSize: 150,
  x: 620,
  y: 400,
  width: 2600,
  rowsShown: 0,
});

export const slide = Slide({
  objects: [table],
  animations: [
    Animate(table, { rowsShown: null }),
    Animate(table, { highlight: ["Mars", "Moons"] }),
    // Rows move to their new places
    Animate(table, {
      highlight: null,
      rows: [
        ["Mars", 2, 687],
        ["Earth", 1, 365],
        ["Venus", 0, 225],
      ],
    }),
  ],
});
