import { Animate, Color, Slide } from "presenter";
import {
  ThreeModel,
  ThreeModelMaterial,
  ThreeModelNode,
  ThreeScene,
} from "presenter/3d";

const chimney = ThreeModelNode({ name: "Chimney" });
const roof = ThreeModelMaterial({ name: "Red Roof" });

const house = ThreeModel({
  src: "/models/house.glb",
  nodes: [chimney],
  materials: [roof],
  scale: 0.3,
  y: -1,
  rotationY: -30,
});

const scene = ThreeScene([house], { width: 3840, height: 2160, cameraY: 0.8 });

export const slide = Slide({
  objects: [scene],
  animations: [
    Animate(roof, { materialColor: Color("#2563eb") }),
    Animate(chimney, { y: 2 }),
    Animate(chimney, { opacity: 0 }),
  ],
});
