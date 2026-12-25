import { Animate, Color, Slide } from "presenter";
import { ThreeBox, ThreeScene, ThreeSphere } from "presenter/3d";

const sphere = ThreeSphere({ x: -1.5, radius: 1, color: Color("#2563eb") });
const box = ThreeBox({ x: 1.5, rotationX: 20, color: Color("#f59e0b") });

const scene = ThreeScene([sphere, box], { width: 3840, height: 2160 });

export const slide = Slide({
  objects: [scene],
  animations: [
    Animate(box, { rotationY: 180 }),
    [Animate(sphere, { x: 1.5 }), Animate(box, { x: -1.5 })],
    Animate(scene, { cameraY: 3 }),
  ],
});
