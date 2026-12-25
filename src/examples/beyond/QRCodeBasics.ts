import { Anchor, QRCode, Slide, Text } from "presenter";

const code = QRCode({
  text: "https://presenter.js.org",
  x: 1920,
  y: 900,
  anchor: Anchor.CENTER,
  size: 1200,
});

const label = Text("presenter.js.org", {
  x: 1920,
  y: 1720,
  anchor: Anchor.CENTER,
  fontSize: 160,
});

export const slide = Slide({ objects: [code, label] });
