import { Anchor, Slide } from "presenter";
import { Terminal } from "presenter-code";

const terminal = Terminal({
  window: { title: "Terminal" },
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  cols: 32,
  lines: 7,
  fontSize: 140,
});

export const slide = Slide({
  objects: [terminal.group],
  animations: [
    terminal.run("python3 greet.py", "Hello, Mars!"),
    terminal.run("npm test", [
      { write: "Running tests..." },
      { wait: 600 },
      { text: " passed", color: "green" },
    ]),
  ],
});
