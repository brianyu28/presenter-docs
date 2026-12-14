import { Animate, Color, Rectangle, Slide, Text } from "presenter";
import PresenterExample from "../components/PresenterExample";

const paragraph = Text(
  "Presenter.js can wrap long paragraphs of text, so you don't need to choose where each line ends.",
  {
    x: 300,
    y: 300,
    width: 3200,
    fontSize: 150,
    lineSpacing: 1.2,
    color: Color.WHITE,
  },
);

const guide = Rectangle({
  x: 300,
  y: 200,
  width: 3200,
  height: 12,
  fillColor: Color("#60a5fa"),
});

const slide = Slide({
  objects: [guide, paragraph],
  animations: [
    [
      Animate(guide, { width: 1800 }, { duration: 1500 }),
      Animate(paragraph, { width: 1800 }, { duration: 1500 }),
    ],
  ],
});

const code = `
import { Animate, Slide, Text } from "presenter";

const paragraph = Text(
  "Presenter.js can wrap long paragraphs of text, so you don't need to choose where each line ends.",
  {
    width: 3200,
    /* ... additional properties ... */
  },
);

const slide = Slide({
  objects: [paragraph],
  animations: [Animate(paragraph, { width: 1800 }, { duration: 1500 })],
});
`;

export default function WrappedText() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
