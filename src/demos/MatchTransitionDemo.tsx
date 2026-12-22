import { Anchor, Circle, Color, MatchTransition, Slide, Text } from "presenter";
import PresenterExample from "../components/PresenterExample";

const sun = Color("#fbbf24");
const earth = Color("#60a5fa");

const PlanetsSlide = Slide({
  objects: [
    Circle({ key: "sun", x: 1100, y: 1080, radius: 500, fillColor: sun }),
    Circle({ key: "earth", x: 2700, y: 980, radius: 120, fillColor: earth }),
    Text("Earth", {
      key: "name",
      x: 2700,
      y: 1200,
      anchor: Anchor.CENTER,
      fontSize: 120,
      color: Color.WHITE,
    }),
  ],
});

const EarthSlide = Slide({
  objects: [
    Circle({ key: "sun", x: 200, y: 300, radius: 100, fillColor: sun }),
    Circle({ key: "earth", x: 1200, y: 1080, radius: 600, fillColor: earth }),
    Text("Earth", {
      key: "name",
      x: 2050,
      y: 980,
      anchor: Anchor.LEFT,
      fontSize: 300,
      color: Color.WHITE,
    }),
    Text("12,756 km wide", {
      x: 2050,
      y: 1260,
      anchor: Anchor.LEFT,
      fontSize: 150,
      color: Color.WHITE,
    }),
  ],
  transition: MatchTransition(),
});

const code = `
import { Circle, MatchTransition, Slide, Text } from "presenter";

const PlanetsSlide = Slide({
  objects: [
    Circle({ key: "sun", x: 1100, y: 1080, radius: 500 }),
    Circle({ key: "earth", x: 2700, y: 980, radius: 120 }),
    Text("Earth", { key: "name", x: 2700, y: 1200, fontSize: 120 }),
  ],
});

const EarthSlide = Slide({
  objects: [
    Circle({ key: "sun", x: 200, y: 300, radius: 100 }),
    Circle({ key: "earth", x: 1200, y: 1080, radius: 600 }),
    Text("Earth", { key: "name", x: 2050, y: 980, fontSize: 300 }),
    Text("12,756 km wide", { x: 2050, y: 1260, fontSize: 150 }),
  ],
  transition: MatchTransition(),
});
`;

const slides = [PlanetsSlide, EarthSlide];

export default function MatchTransitionDemo() {
  return <PresenterExample code={code} slide={slides} showControls />;
}
