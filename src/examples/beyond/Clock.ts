import { Anchor, Animate, Color, Slide, WebView } from "presenter";

const clock = WebView({
  x: 1920,
  y: 1080,
  width: 1800,
  height: 700,
  anchor: Anchor.CENTER,
  cornerRadius: 80,
  backgroundColor: Color("#dbeafe"),
  mount: (root) => {
    root.style.font = "260px / 700px sans-serif";
    root.style.textAlign = "center";
    const tick = () => (root.textContent = new Date().toLocaleTimeString());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  },
});

export const slide = Slide({
  objects: [clock],
  animations: [Animate(clock, { rotation: -8 })],
});
