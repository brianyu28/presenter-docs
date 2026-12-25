import { Circle, Color, Slide, Text } from "presenter";

const planet = Circle({
  x: 1920,
  y: 1080,
  radius: 500,
  fillColor: Color("#dc2626"),
  description: "More about Mars",
  onClick: ({ goTo }) => goTo("Mars Up Close"),
});

const MarsSlide = Slide({ title: "Mars", objects: [planet] });

const DetailSlide = Slide({
  title: "Mars Up Close",
  objects: [
    Circle({ ...planet, radius: 1000, onClick: ({ previous }) => previous() }),
    Text("Click to go back", { x: 200, y: 200, fontSize: 140 }),
  ],
});

export const slides = [MarsSlide, DetailSlide];
