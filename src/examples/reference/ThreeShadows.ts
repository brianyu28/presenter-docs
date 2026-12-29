import { Animate, Color, Slide } from "presenter";
import {
  ThreeBox,
  ThreeScene,
  ThreeSphere,
  ThreeToneMapping,
} from "presenter/3d";

const box = ThreeBox({
  x: -1,
  y: 0.5,
  cornerRadius: 0.05,
  color: Color("#f59e0b"),
});
const ball = ThreeSphere({
  x: 1,
  y: 0.6,
  radius: 0.6,
  color: Color("#2563eb"),
});

const scene = ThreeScene([box, ball], {
  width: 3840,
  height: 2160,
  cameraY: 2,
  targetY: 0.5,
  shadows: true,
  shadowFloorY: 0,
  environmentLightIntensity: 0.5,
  toneMapping: ThreeToneMapping.NEUTRAL,
});

export const slide = Slide({
  objects: [scene],
  animations: [
    Animate(ball, { y: 1.6 }),
    Animate(scene, { directionalLightX: -4 }, { duration: 1500 }),
    Animate(scene, { shadowFloorOpacity: 0.6 }),
  ],
});
