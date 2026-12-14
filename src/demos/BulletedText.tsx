import {
  Color,
  FontWeight,
  Slide,
  Text,
  TextParagraph,
  TextUnit,
} from "presenter";
import PresenterExample from "../components/PresenterExample";

const item = { marker: "•", indent: 120, spaceBefore: 60 };

const list = Text(
  [
    [TextUnit("Hello, world!", { fontWeight: FontWeight.BOLD })],
    TextParagraph("One", item),
    TextParagraph("Two", item),
    TextParagraph("This is a nested item, which is long enough to wrap", {
      marker: "–",
      indent: 240,
      markerIndent: 120,
      spaceBefore: 30,
    }),
  ],
  {
    x: 300,
    y: 300,
    width: 2600,
    fontSize: 140,
    color: Color.WHITE,
  },
);

const slide = Slide({
  objects: [list],
});

const code = `
import { FontWeight, Slide, Text, TextParagraph, TextUnit } from "presenter";

const item = { marker: "•", indent: 120, spaceBefore: 60 };

const list = Text(
  [
    [TextUnit("Hello, world!", { fontWeight: FontWeight.BOLD })],
    TextParagraph("One", item),
    TextParagraph("Two", item),
    TextParagraph("This is a nested item, which is long enough to wrap", {
      marker: "–",
      indent: 240,
      markerIndent: 120,
      spaceBefore: 30,
    }),
  ],
  {
    width: 2600,
    fontSize: 140,
    /* ... additional properties ... */
  },
);

const slide = Slide({
  objects: [list],
});
`;

export default function BulletedText() {
  return <PresenterExample code={code} slide={slide} />;
}
