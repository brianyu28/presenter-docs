import { Chart, Slide, Text } from "presenter";
import { Choice, Close, Open } from "presenter/live";

const poll = Choice("planet", {
  prompt: "What is your favorite planet?",
  options: ["Venus", "Mars", "Saturn"],
  sample: { Venus: 4, Mars: 17, Saturn: 11 },
});

const title = Text("What is your favorite planet?", {
  x: 420,
  y: 240,
  fontSize: 200,
});

const chart = Chart({
  data: poll.counts,
  x: 420,
  y: 640,
  width: 3000,
  height: 1200,
  fontSize: 120,
  showValues: true,
});

export const slide = Slide({
  objects: [poll, title, chart],
  animations: [Open(poll), Close(poll)],
});
