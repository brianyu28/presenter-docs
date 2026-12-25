import { Color } from "presenter";
import { defineSlideTheme } from "presenter/markdown";

export default defineSlideTheme({
  layouts: {
    footer: ({ regions }) => ({
      objects: [
        regions.main({ x: 240, y: 180, width: 3360, fontSize: 180 }),
        regions["footer"]?.({
          x: 240,
          y: 1840,
          width: 3360,
          fontSize: 100,
          color: Color("#6b7280"),
        }),
      ],
    }),
  },
});
