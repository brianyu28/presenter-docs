import { Slide } from "presenter";
import { Terminal } from "presenter-code";

const terminal = Terminal({
  prompt: [{ text: "~/planets", color: "cyan" }, " $ "],
  cols: 40,
  lines: 6,
  x: 240,
  y: 560,
  fontSize: 130,
});

export const slide = Slide({
  objects: [terminal.group],
  animations: [
    terminal.type("ls"),
    terminal.enter("mars.txt  venus.txt"),
    terminal.rerun("ls -l", [
      ["-rw-r--r--  120  ", { text: "mars.txt", color: "yellow" }],
      ["-rw-r--r--   84  ", { text: "venus.txt", color: "yellow" }],
    ]),
    terminal.focus("120"),
    terminal.unfocus(),
    terminal.clear(),
  ],
});
