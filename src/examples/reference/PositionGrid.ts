import { Circle, Color, getSizingFunctions, Size, Slide } from "presenter";

const { position, scaleX } = getSizingFunctions(
  Size({ width: 3840, height: 2160 }),
);

const colors = ["#dc2626", "#f59e0b", "#2563eb"];

// A quarter, half, and three quarters of the way across, halfway down
const circles = colors.map((color, i) =>
  Circle({
    ...position(0.25 * (i + 1), 0.5),
    radius: scaleX(0.1),
    fillColor: Color(color),
  }),
);

export const slide = Slide({ objects: circles });
