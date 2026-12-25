import { LiveValue, Slide, Text, Variable, VariableSlider } from "presenter";

const speed = Variable(30, { name: "Speed", min: 0, max: 100, step: 5 });
const time = Variable(10, { name: "Time", min: 0, max: 60, step: 5 });

const distance = LiveValue.combine(
  [speed, time],
  (speed, time) => speed * time,
);

const style = {
  x: 420,
  width: 3000,
  textStyle: { fontSize: 110 },
  knobRadius: 56,
};

export const slide = Slide({
  objects: [
    Text(distance, {
      x: 420,
      y: 300,
      fontSize: 360,
      format: { suffix: " km" },
    }),
    VariableSlider(speed, { ...style, y: 1000 }),
    VariableSlider(time, { ...style, y: 1500 }),
  ],
});
