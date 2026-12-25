import { Row, Slide, Stack, Text } from "presenter";
import { Open, Reactions } from "presenter/live";

const EMOJI = ["🚀", "🪐", "👏"];

const reactions = Reactions("reactions", {
  emoji: EMOJI,
  sample: { "🚀": 42, "🪐": 17, "👏": 31 },
});

const totals = Row(
  EMOJI.map((emoji) =>
    Stack([
      Text(emoji, { fontSize: 400 }),
      Text(
        reactions.totals.map((totals) => totals[emoji] ?? 0),
        { fontSize: 200 },
      ),
    ]),
  ),
  { x: 720, y: 640, cellWidth: 800 },
);

export const slide = Slide({
  objects: [reactions, totals],
  animations: [Open(reactions)],
});
