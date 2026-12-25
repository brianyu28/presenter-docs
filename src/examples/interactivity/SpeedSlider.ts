import { Slide, Text, Variable, VariableSlider } from "presenter";

const speed = Variable(30, { name: "Speed", min: 0, max: 100, step: 5 });

const label = Text(speed, {
  x: 420,
  y: 500,
  fontSize: 400,
  format: { suffix: " km/s" },
});

const slider = VariableSlider(speed, {
  x: 420,
  y: 1300,
  width: 3000,
  textStyle: { fontSize: 110 },
  knobRadius: 56,
});

export const slide = Slide({ objects: [label, slider] });
