import { Animate, Circle, Color, defineObject, Easing, Slide } from "presenter";

const Orbit = defineObject({
  type: "Orbit",
  defaults: { angle: 0, distance: 700 },
  draw: ({ angle, distance }, { slideSize }) => {
    const x = slideSize.width / 2;
    const y = slideSize.height / 2;
    const radians = (angle * Math.PI) / 180;
    return [
      Circle({
        x,
        y,
        radius: distance,
        fillColor: Color.TRANSPARENT,
        strokeColor: Color("#cbd5e1"),
        strokeWidth: 8,
      }),
      Circle({ x, y, radius: 250, fillColor: Color("#f59e0b") }),
      Circle({
        x: x + distance * Math.cos(radians),
        y: y - distance * Math.sin(radians),
        radius: 90,
        fillColor: Color("#2563eb"),
      }),
    ];
  },
});

const orbit = Orbit();

export const slide = Slide({
  objects: [orbit],
  animations: [
    Animate(orbit, { angle: 360 }, { duration: 3000, easing: Easing.LINEAR }),
    Animate(orbit, { distance: 450 }),
  ],
});
