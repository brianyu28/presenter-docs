import { Anchor, Animate, Color, Easing, Slide, WebView } from "presenter";
import PresenterExample from "../components/PresenterExample";

const counter = WebView({
  x: 1920,
  y: 1080,
  width: 1500,
  height: 900,
  anchor: Anchor.CENTER,
  cornerRadius: 60,
  backgroundColor: Color("#60a5fa"),
  mount: (root) => {
    const button = document.createElement("button");
    button.style.cssText =
      "width: 100%; height: 100%; border: 0; background: none; color: #111827; font: 160px sans-serif; cursor: pointer;";
    let clicks = 0;
    const show = () => (button.textContent = `Clicked ${clicks}×`);
    button.onclick = () => {
      clicks++;
      show();
    };
    show();
    root.append(button);
  },
});

const slide = Slide({
  objects: [counter],
  animations: [
    Animate(
      counter,
      { width: 2400, rotation: -8 },
      { duration: 900, easing: Easing.CUBIC },
    ),
  ],
});

const code = `
import { Anchor, Animate, Color, Slide, WebView } from "presenter";

const counter = WebView({
  x: 1920,
  y: 1080,
  width: 1500,
  height: 900,
  anchor: Anchor.CENTER,
  cornerRadius: 60,
  backgroundColor: Color("#60a5fa"),
  mount: (root) => {
    const button = document.createElement("button");
    let clicks = 0;
    button.textContent = "Clicked 0×";
    button.onclick = () => {
      clicks++;
      button.textContent = \`Clicked \${clicks}×\`;
    };
    root.append(button);
  },
});

const slide = Slide({
  objects: [counter],
  animations: [
    Animate(counter, { width: 2400, rotation: -8 }),
  ],
});
`;

export default function WebViewDemo() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
