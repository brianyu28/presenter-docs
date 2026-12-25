import { Animate, Color, Easing, Slide } from "presenter";
import { ThreeScene, ThreeSphere } from "presenter/3d";

const earth = ThreeSphere({ radius: 1, color: Color("#2563eb") });

const moon = ThreeSphere({
  parent: earth,
  x: 2,
  radius: 0.3,
  color: Color("#cbd5e1"),
});

const scene = ThreeScene([earth, moon], {
  width: 3840,
  height: 2160,
  cameraY: 1.5,
});

export const slide = Slide({
  objects: [scene],
  animations: [
    Animate(
      earth,
      { rotationY: 360 },
      { duration: 3000, easing: Easing.LINEAR },
    ),
    Animate(earth, { scale: 0.5 }),
  ],
});
