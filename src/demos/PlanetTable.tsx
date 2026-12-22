import { Anchor, Animate, Color, Easing, Slide, Table } from "presenter";
import PresenterExample from "../components/PresenterExample";

const table = Table({
  columns: ["Planet", "Moons", { title: "Year", format: { suffix: " days" } }],
  rows: [
    ["Earth", 1, 365],
    ["Mars", 2, 687],
    ["Jupiter", 95, 4333],
  ],
  rowsShown: 0,
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  width: 2800,
  fontSize: 140,
  color: Color.WHITE,
});

const options = { duration: 1000, easing: Easing.CUBIC };

const slide = Slide({
  objects: [table],
  animations: [
    Animate(table, { rowsShown: null }, options),
    Animate(table, { highlight: "Mars" }, options),
    Animate(table, { highlight: ["Jupiter", "Moons"] }, options),
  ],
});

const code = `
import { Animate, Slide, Table } from "presenter";

const table = Table({
  columns: [
    "Planet",
    "Moons",
    { title: "Year", format: { suffix: " days" } },
  ],
  rows: [
    ["Earth", 1, 365],
    ["Mars", 2, 687],
    ["Jupiter", 95, 4333],
  ],
  rowsShown: 0,
  /* ... additional properties ... */
});

const slide = Slide({
  objects: [table],
  animations: [
    Animate(table, { rowsShown: null }),
    Animate(table, { highlight: "Mars" }),
    Animate(table, { highlight: ["Jupiter", "Moons"] }),
  ],
});
`;

export default function PlanetTable() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
