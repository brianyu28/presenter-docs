import { Anchor, Animate, Color, Easing, Slide, Text } from "presenter";
import PresenterExample from "../components/PresenterExample";

const style = {
  anchor: Anchor.CENTER,
  x: 1920,
  fontSize: 250,
  color: Color.WHITE,
};

const visitors = Text(0, { ...style, y: 540 });

const growth = Text(0, {
  ...style,
  y: 1080,
  format: { style: "percent" },
});

const revenue = Text(0, {
  ...style,
  y: 1620,
  format: { style: "currency", currency: "USD" },
});

const options = { duration: 2000, easing: Easing.CUBIC };

const slide = Slide({
  objects: [visitors, growth, revenue],
  animations: [
    [
      Animate(visitors, { value: 12480 }, options),
      Animate(growth, { value: 0.85 }, options),
      Animate(revenue, { value: 1299.99 }, options),
    ],
  ],
});

const code = `
import { Animate, Slide, Text } from "presenter";

const visitors = Text(0, {
  /* ... additional properties ... */
});

const growth = Text(0, {
  format: { style: "percent" },
  /* ... additional properties ... */
});

const revenue = Text(0, {
  format: { style: "currency", currency: "USD" },
  /* ... additional properties ... */
});

const slide = Slide({
  objects: [visitors, growth, revenue],
  animations: [
    [
      Animate(visitors, { value: 12480 }),
      Animate(growth, { value: 0.85 }),
      Animate(revenue, { value: 1299.99 }),
    ],
  ],
});
`;

export default function NumberText() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
