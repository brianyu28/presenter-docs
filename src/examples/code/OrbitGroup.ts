import { Animate, Circle, Color, Group, Slide } from "presenter";

const earth = Circle({ x: 0, y: 0, radius: 320, fillColor: Color("#2563eb") });
const moon = Circle({ x: 700, y: 0, radius: 90, fillColor: Color("#9ca3af") });

const system = Group([earth, moon], { x: 1200, y: 1080 });

export const slide = Slide({
  objects: [system],
  animations: [
    Animate(system, { x: 2600 }),
    Animate(system, { rotation: 360 }, { duration: 2000 }),
    Animate(system, { scale: 0.5 }),
    Animate(moon, { fillColor: Color("#f59e0b") }),
  ],
});
