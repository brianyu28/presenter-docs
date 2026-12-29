import { Anchor, Animate, Circle, Color, Slide, Text } from "presenter";
import { ThreeBox, ThreePresenterGroup, ThreeScene } from "presenter/3d";

const label = Text("Mars", {
  x: 500,
  y: 500,
  anchor: Anchor.CENTER,
  fontSize: 240,
  color: Color.WHITE,
});

const tile = ThreeBox({
  x: -1.3,
  width: 2,
  height: 2,
  depth: 0.3,
  cornerRadius: 0.1,
  color: Color("#dc2626"),
  front: [label],
  rotationY: 25,
});

const sun = Circle({
  x: 500,
  y: 500,
  radius: 300,
  fillColor: Color("#f59e0b"),
});

const panel = ThreePresenterGroup([sun], {
  x: 1.3,
  width: 2,
  height: 2,
  textureWidth: 1000,
  textureHeight: 1000,
  rotationY: -25,
});

const scene = ThreeScene([tile, panel], { width: 3840, height: 2160 });

export const slide = Slide({
  objects: [scene],
  animations: [
    [Animate(tile, { rotationY: -25 }), Animate(panel, { rotationY: 25 })],
    [Animate(label, { fontSize: 360 }), Animate(sun, { radius: 480 })],
  ],
});
