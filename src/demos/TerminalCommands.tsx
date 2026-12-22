import { Anchor, Slide } from "presenter";
import { Terminal } from "presenter-code";
import PresenterExample from "../components/PresenterExample";
import { position } from "../utils/size";

const terminal = Terminal({
  window: { title: "zsh" },
  anchor: Anchor.CENTER,
  ...position(0.5, 0.5),
  cols: 32,
  lines: 8,
  fontSize: 140,
});

const slide = Slide({
  objects: [terminal.group],
  animations: [
    terminal.run("python3 greet.py", "Hello, Ada!"),
    terminal.run("npm test", [
      { write: "Running tests..." },
      { wait: 600 },
      { text: " done", color: "green" },
      [{ text: "PASS", color: "green" }, " greet.test.ts"],
    ]),
    terminal.focus("PASS"),
    terminal.unfocus(),
  ],
});

const code = `
import { Slide } from "presenter";
import { Terminal } from "presenter-code";

const terminal = Terminal({
  window: { title: "zsh" },
  cols: 32,
  lines: 8,
  /* ... additional properties ... */
});

const slide = Slide({
  objects: [terminal.group],
  animations: [
    terminal.run("python3 greet.py", "Hello, Ada!"),
    terminal.run("npm test", [
      { write: "Running tests..." },
      { wait: 600 },
      { text: " done", color: "green" },
      [{ text: "PASS", color: "green" }, " greet.test.ts"],
    ]),
    terminal.focus("PASS"),
    terminal.unfocus(),
  ],
});
`;

export default function TerminalCommands() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
