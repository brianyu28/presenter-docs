import { Color, Rectangle, Text } from "presenter";
import { defineSlideTheme } from "presenter/markdown";

export default defineSlideTheme({
  layouts: {
    quote: ({ options, regions }) => ({
      objects: [
        Rectangle({
          x: 400,
          y: 700,
          width: 16,
          height: 640,
          fillColor: Color("#f59e0b"),
        }),
        regions.main({ x: 520, y: 700, width: 2900, fontSize: 180 }),
        Text(options["author"] ?? "", {
          x: 520,
          y: 1200,
          color: Color("#6b7280"),
          fontSize: 130,
        }),
      ],
    }),
  },
});
