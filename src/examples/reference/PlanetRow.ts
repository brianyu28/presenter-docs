import {
  Animate,
  blend,
  Circle,
  Color,
  defineObject,
  getPresence,
  matchParts,
  Slide,
} from "presenter";

const COLORS: Record<string, Color> = {
  Venus: Color("#f59e0b"),
  Earth: Color("#2563eb"),
  Mars: Color("#dc2626"),
};

const PlanetRow = defineObject({
  type: "PlanetRow",
  defaults: { planets: [] as string[] },
  draw: (_, ctx) => {
    const layouts = ctx.layouts(["planets"], ({ planets }) =>
      planets.map((name, i) => ({ name, x: 720 + i * 800 })),
    );
    const matches = matchParts(
      layouts,
      (circles) => circles,
      (circle) => circle.name,
    );
    return matches.map((sides) =>
      Circle({
        x: blend(sides, (circle) => circle.x),
        y: 1080,
        radius: 300,
        fillColor: COLORS[sides[0]!.value.name]!,
        opacity: getPresence(sides),
      }),
    );
  },
});

const row = PlanetRow({ planets: ["Venus", "Earth"] });

export const slide = Slide({
  objects: [row],
  animations: [
    Animate(row, { planets: ["Earth", "Venus"] }),
    Animate(row, { planets: ["Earth", "Mars", "Venus"] }),
    Animate(row, { planets: ["Mars"] }),
  ],
});
