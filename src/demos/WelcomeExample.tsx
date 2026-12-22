import { Alignment, Anchor, Color, FontWeight, Slide, Text } from "presenter";
import PresenterDemo from "../components/PresenterDemo";
import { position, scaleX } from "../utils/size";

const title = Text("My Presentation", {
  alignment: Alignment.CENTER,
  anchor: Anchor.BOTTOM,
  fontSize: 200,
  fontWeight: FontWeight.BOLD,
  maxWidth: scaleX(0.9),
  ...position(0.5, 0.5),
});

const subtitle = Text("Open src/presentation.ts to add or edit slides", {
  anchor: Anchor.TOP,
  fontSize: 100,
  ...position(0.5, 0.54),
});

const slide = Slide({
  objects: [title, subtitle],
});

export default function WelcomeExample() {
  return <PresenterDemo backgroundColor={Color.WHITE} slide={slide} />;
}
