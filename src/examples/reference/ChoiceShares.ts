import { Animate, Chart, Slide, Text } from "presenter";
import { Choice, Open } from "presenter/live";

const poll = Choice("planet", {
  prompt: "What is your favorite planet?",
  options: ["Venus", "Mars", "Saturn"],
  sample: { Venus: 8, Mars: 13, Saturn: 21 },
});

const winner = Text(
  poll.leader.map((leader) => `Winning: ${leader ?? "nobody yet"}`),
  { x: 420, y: 240, fontSize: 200 },
);

const chart = Chart({
  data: poll.shares,
  horizontal: true,
  yFormat: { style: "percent" },
  showValues: true,
  x: 420,
  y: 640,
  width: 3000,
  height: 1200,
  fontSize: 120,
});

export const slide = Slide({
  objects: [poll, winner, chart],
  animations: [Open(poll), Animate(chart, { highlight: poll.leader })],
});
