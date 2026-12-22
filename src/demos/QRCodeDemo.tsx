import { Anchor, QRCode, Slide } from "presenter";
import PresenterExample from "../components/PresenterExample";

const code = `
import { Anchor, QRCode, Slide } from "presenter";

const link = QRCode({
  text: "https://presenter.js.org",
  size: 1200,
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  cornerRadius: 60,
});

const slide = Slide({
  objects: [link],
});
`;

const link = QRCode({
  text: "https://presenter.js.org",
  size: 1200,
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  cornerRadius: 60,
});

const slide = Slide({
  objects: [link],
});

export default function QRCodeDemo() {
  return <PresenterExample code={code} slide={slide} />;
}
