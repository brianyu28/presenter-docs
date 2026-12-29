import {
  Circle,
  Color,
  getSizingFunctions,
  Size,
  Slide,
  Text,
} from "presenter";

const { centeredAt, scaleX } = getSizingFunctions(
  Size({ width: 3840, height: 2160 }),
);

const planets = { Venus: "#eab308", Earth: "#2563eb", Mars: "#dc2626" };

// A quarter, half, and three quarters of the way across, halfway down
const objects = Object.entries(planets).flatMap(([name, color], i) => [
  Circle({
    ...centeredAt(0.25 * (i + 1), 0.5),
    radius: scaleX(0.1),
    fillColor: Color(color),
  }),
  Text(name, {
    ...centeredAt(0.25 * (i + 1), 0.5),
    color: Color.WHITE,
    fontSize: 200,
  }),
]);

export const slide = Slide({ objects });
