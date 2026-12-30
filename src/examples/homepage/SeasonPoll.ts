import { Anchor, Chart, Color, FontWeight, Slide, Text } from "presenter";
import { Choice } from "presenter/live";

const poll = Choice("season", {
  prompt: "What is your favorite season?",
  options: ["Spring", "Summer", "Fall", "Winter"],
  open: true,
});

const title = Text("What is your favorite season?", {
  x: 240,
  y: 190,
  color: Color.WHITE,
  fontSize: 200,
  fontWeight: FontWeight.BOLD,
});

export const chart = Chart({
  kind: "donut",
  data: poll.counts,
  x: 240,
  y: 430,
  width: 2030,
  height: 1700,
  color: Color.WHITE,
  fontSize: 130,
  colors: {
    Spring: Color(82, 190, 128),
    Summer: Color(245, 196, 66),
    Fall: Color(235, 120, 60),
    Winter: Color(84, 150, 240),
  },
  legend: "none",
  showValues: true,
  valueFormat: { style: "decimal" },
});

export const total = Text(poll.count, {
  x: 2960,
  y: 1290,
  anchor: Anchor.BOTTOM,
  color: Color.WHITE,
  fontSize: 440,
  fontWeight: FontWeight.BOLD,
});

const label = Text("responses", {
  x: 2960,
  y: 1320,
  anchor: Anchor.TOP,
  color: Color(180, 180, 180),
  fontSize: 140,
});

export const slide = Slide({
  backgroundColor: Color("#1c1c1c"),
  objects: [poll, title, chart, total, label],
});
