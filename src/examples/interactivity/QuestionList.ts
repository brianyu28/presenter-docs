import { Slide, Text } from "presenter";
import { Open, Questions } from "presenter/live";

const questions = Questions("questions", {
  prompt: "What do you want to know about Mars?",
  sample: [
    { text: "Is there water on Mars?", votes: 12 },
    { text: "How long does it take to get there?", votes: 8 },
    { text: "Why is it red?", votes: 5 },
  ],
});

const list = Text(
  questions
    .top(3)
    .map((top) => top.map(({ text, votes }) => `${votes}  ${text}`).join("\n")),
  { x: 420, y: 600, fontSize: 160, lineSpacing: 1.8 },
);

export const slide = Slide({
  objects: [questions, list],
  animations: [Open(questions)],
});
