import projectileCode from "!!raw-loader!@site/src/examples/homepage/Projectile.ts";
import type { ReactNode } from "react";
import PresenterDemo from "../components/PresenterDemo";
import { slide } from "../examples/homepage/Projectile";

const code = `
const angle = Variable(55, { min: 15, max: 75 });
const speed = Variable(22, { min: 10, max: 25 });
const progress = Variable(0);
const sliders = [angle, speed].map((v) => VariableSlider(v));

const x = LiveValue.combine([angle, speed, progress], getX);
const y = LiveValue.combine([angle, speed, progress], getY);
const ball = Circle({ x, y, radius: 60 });

const launch = () => progress.set(1, 2000);
const button = Text("Click to launch", { onClick: launch });
const slide = Slide({ objects: [...sliders, button, ball] });
`;

/** A ball to launch, with sliders for its angle and speed. */
export default function ProjectileLauncher(): ReactNode {
  return <PresenterDemo slide={slide} code={code} fullCode={projectileCode} />;
}
