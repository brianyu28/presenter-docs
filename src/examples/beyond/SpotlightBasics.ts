import {
  Animate,
  Circle,
  Color,
  FadeIn,
  FadeOut,
  Slide,
  Spotlight,
} from "presenter";

const planet = (x: number, color: string) =>
  Circle({ x, y: 1080, radius: 360, fillColor: Color(color) });

const venus = planet(820, "#eab308");
const earth = planet(1920, "#2563eb");
const mars = planet(3020, "#dc2626");

const spotlight = Spotlight({ around: venus, gap: 90, cornerRadius: 100 });

export const slide = Slide({
  objects: [venus, earth, mars, spotlight],
  animations: [
    FadeIn(spotlight),
    Animate(spotlight, { around: earth }),
    Animate(spotlight, { around: [earth, mars] }),
    FadeOut(spotlight),
  ],
});
