import { Animate, Sequence, Slide } from "presenter";
import { ThreeModel, ThreeModelNode, ThreeScene } from "presenter/3d";

const door = ThreeModelNode({ name: "Door" });

const house = ThreeModel({
  src: "/models/house.glb",
  nodes: [door],
  scale: 0.3,
  y: -1,
});

const scene = ThreeScene([house], { width: 3840, height: 2160, cameraY: 0.8 });

export const slide = Slide({
  objects: [scene],
  animations: [
    Animate(house, { rotationY: -50 }),
    Animate(door, { rotationY: -120 }),
    Sequence([
      Animate(door, { rotationY: 0 }),
      Animate(house, { rotationY: 0 }),
    ]),
  ],
});
