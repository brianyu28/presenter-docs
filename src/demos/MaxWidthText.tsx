import { Color, Slide, Text } from "presenter";
import PresenterExample from "../components/PresenterExample";

const bubble = {
  x: 300,
  maxWidth: 2400,
  fontSize: 140,
  lineSpacing: 1.2,
  color: Color.WHITE,
  backgroundColor: Color("#2563eb"),
  cornerRadius: 80,
  paddingX: 100,
  paddingY: 70,
};

const slide = Slide({
  objects: [
    Text("Does it wrap?", { ...bubble, y: 420 }),
    Text(
      "Only once it reaches its maximum width, and it's still as wide as its longest line.",
      {
        ...bubble,
        y: 940,
      },
    ),
  ],
});

const code = `
import { Color, Text } from "presenter";

const bubble = {
  maxWidth: 2400,
  backgroundColor: Color("#2563eb"),
  cornerRadius: 80,
  paddingX: 100,
  paddingY: 70,
  /* ... additional properties ... */
};

const short = Text("Does it wrap?", bubble);

const long = Text(
  "Only once it reaches its maximum width, and it's still as wide as its longest line.",
  bubble,
);
`;

export default function MaxWidthText() {
  return <PresenterExample code={code} slide={slide} />;
}
