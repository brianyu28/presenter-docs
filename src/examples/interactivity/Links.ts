import { Color, Slide, Text, TextUnit } from "presenter";

const ContentsSlide = Slide({
  title: "Contents",
  objects: [
    Text(
      [
        [TextUnit("Mars", { link: { slide: "Mars" }, underline: true })],
        [
          "Data from ",
          TextUnit("NASA", { link: "https://www.nasa.gov", underline: true }),
        ],
      ],
      { x: 400, y: 700, fontSize: 240, lineSpacing: 1.4 },
    ),
  ],
});

const MarsSlide = Slide({
  title: "Mars",
  objects: [
    Text("Back to contents", {
      x: 400,
      y: 800,
      fontSize: 200,
      color: Color.WHITE,
      backgroundColor: Color("#dc2626"),
      cornerRadius: 60,
      paddingX: 120,
      paddingY: 80,
      link: { slide: "Contents" },
    }),
  ],
});

export const slides = [ContentsSlide, MarsSlide];
