import { Anchor, Animate, Slide, SVG } from "presenter";

const star = SVG({
  svg: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path
        fill="#f59e0b"
        d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z"
      />
    </svg>
  `,
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  width: 600,
  height: 600,
});

export const slide = Slide({
  objects: [star],
  animations: [Animate(star, { width: 1600, height: 1600 })],
});
