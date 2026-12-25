import {
  Animate,
  Circle,
  Color,
  Slide,
  Variable,
  VariableSlider,
} from "presenter";

const size = Variable(300, { name: "Size", min: 100, max: 600 });

const planet = Circle({
  x: 1300,
  y: 1080,
  radius: size,
  fillColor: Color("#2563eb"),
});

const moon = Circle({
  x: size.map((radius) => 1300 + radius + 200),
  y: 1080,
  radius: size.map((radius) => radius / 4),
  fillColor: Color("#9ca3af"),
});

const slider = VariableSlider(size, {
  x: 2500,
  y: 960,
  width: 1000,
  textStyle: { fontSize: 110 },
  knobRadius: 56,
});

export const slide = Slide({
  objects: [planet, moon, slider],
  animations: [Animate(size, { value: 600 }), Animate(size, { value: 100 })],
});
