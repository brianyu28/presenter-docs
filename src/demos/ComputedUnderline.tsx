import {
  Animate,
  Color,
  defineObject,
  Easing,
  Rectangle,
  Slide,
  Text,
  type SlideObject,
} from "presenter";
import PresenterExample from "../components/PresenterExample";

const Underline = defineObject<{ target: SlideObject | null }>({
  type: "Underline",
  defaults: { target: null },
  draw: ({ target }, ctx) => {
    const bounds = target && ctx.boundsOf(target);
    if (!bounds) return [];
    const { origin, size } = bounds;
    return [
      Rectangle({
        x: origin.x,
        y: origin.y + size.height,
        width: size.width,
        height: 20,
        fillColor: Color("#fbbf24"),
      }),
    ];
  },
});

const title = Text("Hello!", {
  x: 400,
  y: 700,
  fontSize: 200,
  color: Color.WHITE,
});

const slide = Slide({
  objects: [title, Underline({ target: title })],
  animations: [
    Animate(title, { x: 1500, fontSize: 500 }, { easing: Easing.CUBIC }),
  ],
});

const code = `
const Underline = defineObject<{ target: SlideObject | null }>({
  type: "Underline",
  defaults: { target: null },
  draw: ({ target }, ctx) => {
    const bounds = target && ctx.boundsOf(target);
    if (!bounds) return [];
    const { origin, size } = bounds;
    return [
      Rectangle({
        x: origin.x,
        y: origin.y + size.height,
        width: size.width,
        height: 20,
        fillColor: Color("#fbbf24"),
      }),
    ];
  },
});

const title = Text("Hello!", {
  /* ... additional properties ... */
});

const slide = Slide({
  objects: [title, Underline({ target: title })],
  animations: [Animate(title, { x: 1500, fontSize: 500 })],
});
`;

export default function ComputedUnderline() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
