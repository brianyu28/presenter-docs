import { Color, Slide, Variable, VariableSlider } from "presenter";

const distance = Variable(150, {
  name: "Distance",
  min: 50,
  max: 400,
  step: 10,
});

const plain = VariableSlider(distance, {
  x: 420,
  y: 400,
  width: 3000,
  textStyle: { fontSize: 110 },
});

const styled = VariableSlider(distance, {
  x: 420,
  y: 1200,
  width: 3000,
  label: "Kilometers from the Sun",
  format: { suffix: " million" },
  showRange: true,
  textStyle: { fontSize: 110, color: Color("#b45309") },
  fillColor: Color("#f59e0b"),
  knobColor: Color("#b45309"),
  trackColor: Color("#fef3c7"),
  trackHeight: 40,
  knobRadius: 60,
  gap: 50,
});

export const slide = Slide({ objects: [plain, styled] });
