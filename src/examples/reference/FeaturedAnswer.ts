import { Slide, Text } from "presenter";
import { Open, TextInput } from "presenter/live";

const mountain = TextInput("mountain", {
  prompt: "What do you think is the tallest mountain in the solar system?",
  maxLength: 30,
  sample: [
    "Mount Everest",
    "K2",
    { text: "Olympus Mons", name: "Ada", featured: true },
    "Everest",
    "Denali",
    "Everest?",
    "Kilimanjaro",
  ],
});

const title = Text(
  "What do you think is the tallest mountain in the solar system?",
  { x: 420, y: 240, width: 3000, fontSize: 160 },
);

const featured = Text(
  mountain.featured.map(
    ([answer]) =>
      answer && `“${answer.value}”\n– ${answer.name ?? "Anonymous"}`,
  ),
  { x: 420, y: 860, width: 3000, fontSize: 240 },
);

const words = Text(
  mountain.wordCounts.map((words) =>
    words.map(({ word, count }) => `${word} (${count})`).join("   "),
  ),
  { x: 420, y: 1660, width: 3000, fontSize: 110 },
);

export const slide = Slide({
  objects: [mountain, title, featured, words],
  animations: [Open(mountain)],
});
