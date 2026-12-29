import { Animate, Circle, Color, Draw, Outline, Slide } from "presenter";

const planet = (x: number, color: string) =>
  Circle({ x, y: 1080, radius: 300, fillColor: Color(color) });

const venus = planet(820, "#eab308");
const earth = planet(1920, "#2563eb");
const mars = planet(3020, "#dc2626");

const outline = Outline({
  around: venus,
  gap: 80,
  strokeWidth: 24,
  cornerRadius: 60,
});

export const slide = Slide({
  objects: [venus, earth, mars, outline],
  animations: [
    Draw(outline),
    Animate(outline, { around: earth }),
    Animate(outline, { around: [earth, mars] }),
  ],
});
