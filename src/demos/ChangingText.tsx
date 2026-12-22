import { Anchor, Animate, Color, Slide, Text } from "presenter";
import PresenterExample from "../components/PresenterExample";

const style = {
  anchor: Anchor.LEFT,
  x: 900,
  fontSize: 200,
  color: Color.WHITE,
};

const faded = Text("First draft", { ...style, y: 780 });
const retyped = Text("First draft", { ...style, y: 1380 });

const slide = Slide({
  objects: [faded, retyped],
  animations: [
    [
      Animate(faded, { text: "First edition" }),
      Text.retype(retyped, "First edition"),
    ],
  ],
});

const code = `
import { Animate, Slide, Text } from "presenter";

const faded = Text("First draft", {
  /* ... additional properties ... */
});

const retyped = Text("First draft", {
  /* ... additional properties ... */
});

const slide = Slide({
  objects: [faded, retyped],
  animations: [
    [
      Animate(faded, { text: "First edition" }),
      Text.retype(retyped, "First edition"),
    ],
  ],
});
`;

export default function ChangingText() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
