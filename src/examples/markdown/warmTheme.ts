import { Color } from "presenter";
import { defineSlideTheme } from "presenter/markdown";

export default defineSlideTheme({
  text: { color: Color("#1e293b"), fontFamily: "Georgia", fontSize: 150 },
  title: { color: Color("#b45309") },
  markdown: {
    marker: { color: Color("#b45309") },
    strong: { color: Color("#b45309") },
  },
});
