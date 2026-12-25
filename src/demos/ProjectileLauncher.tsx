import {
  Anchor,
  Circle,
  Color,
  FontWeight,
  Group,
  Line,
  LiveValue,
  Path,
  Rectangle,
  Slide,
  Text,
  Variable,
  VariableSlider,
  type VariableSliderProps,
} from "presenter";
import type { ReactNode } from "react";
import PresenterDemo from "../components/PresenterDemo";

const BLUE = Color(90, 150, 255);
const ORANGE = Color(255, 150, 70);
const GRAY = Color(110, 110, 110);

/** Where the ball starts, and how many pixels there are for each meter. */
const START = { x: 320, y: 1800 };
const SCALE = 44;
const RADIUS = 60;

/** How many times faster than real life the ball moves. */
const PLAYBACK_SPEED = 2;

const angle = Variable(55, { name: "Angle", min: 15, max: 75, step: 1 });
const speed = Variable(22, { name: "Speed", min: 10, max: 25, step: 1 });

/** How far along its path the ball is, from 0 to 1. */
const progress = Variable(0);

/** Returns the ball's speed across and up when it's launched, in meters per second. */
function getVelocity(): [across: number, up: number] {
  const radians = (angle.get() * Math.PI) / 180;
  return [speed.get() * Math.cos(radians), speed.get() * Math.sin(radians)];
}

/** Returns how long the ball is in the air, in seconds. */
function getFlightTime(): number {
  const [, up] = getVelocity();
  return up / 4.9;
}

function getPoint(progress: number): { x: number; y: number } {
  const [across, up] = getVelocity();
  const time = progress * getFlightTime();
  return {
    x: START.x + SCALE * across * time,
    y: START.y - SCALE * (up * time - 4.9 * time ** 2),
  };
}

/** Undoes the easing of `progress`, since a ball in the air moves at a steady speed across. */
function getSteadyProgress(): number {
  const eased = progress.get();
  return eased < 0.5
    ? Math.cbrt(eased / 4)
    : 1 - Math.cbrt((1 - eased) * 2) / 2;
}

function getPath(end: number): string {
  const points = Array.from({ length: 61 }, (_, i) => getPoint((end * i) / 60));
  return `M ${points.map(({ x, y }) => `${x} ${y}`).join(" L ")}`;
}

function launch(): void {
  progress.set(0, 0);
  progress.set(1, (1000 * getFlightTime()) / PLAYBACK_SPEED);
}

const slider: Partial<VariableSliderProps> = {
  y: 170,
  width: 1060,
  textStyle: { color: Color.WHITE, fontSize: 120 },
  fillColor: BLUE,
  knobColor: Color.WHITE,
  trackColor: Color(80, 80, 80),
  trackHeight: 28,
  knobRadius: 60,
  gap: 36,
};

const slide = Slide({
  objects: [
    Line({
      startX: 0,
      startY: START.y + RADIUS,
      endX: 3840,
      endY: START.y + RADIUS,
      color: GRAY,
      width: 12,
    }),
    // The path that it will take, and as much of it as it has taken so far
    Path({
      path: LiveValue(() => getPath(1)),
      width: 3840,
      height: 2160,
      strokeColor: GRAY,
      strokeWidth: 14,
      dashLength: 40,
      isRounded: true,
    }),
    Path({
      path: LiveValue(() => getPath(getSteadyProgress())),
      width: 3840,
      height: 2160,
      strokeColor: ORANGE,
      strokeWidth: 24,
      isRounded: true,
    }),
    Circle({
      x: LiveValue(() => getPoint(getSteadyProgress()).x),
      y: LiveValue(() => getPoint(getSteadyProgress()).y),
      radius: RADIUS,
      fillColor: ORANGE,
    }),
    Text(
      LiveValue(() => getVelocity()[0] * getFlightTime()),
      {
        x: LiveValue(() => getPoint(1).x),
        y: START.y + RADIUS + 40,
        anchor: Anchor.TOP,
        color: Color.WHITE,
        fontSize: 130,
        format: { suffix: " m", maximumFractionDigits: 0 },
      },
    ),
    VariableSlider(angle, { ...slider, x: 240, format: { suffix: "°" } }),
    VariableSlider(speed, { ...slider, x: 1460, format: { suffix: " m/s" } }),
    Group(
      [
        Rectangle({
          width: 920,
          height: 240,
          cornerRadius: 120,
          fillColor: ORANGE,
        }),
        Text("Click to launch", {
          x: 460,
          y: 120,
          anchor: Anchor.CENTER,
          color: Color(28, 28, 28),
          fontSize: 104,
          fontWeight: FontWeight.BOLD,
        }),
      ],
      { x: 2680, y: 160, description: "Click to launch", onClick: launch },
    ),
  ],
});

const code = `
const angle = Variable(55, { min: 15, max: 75 });
const speed = Variable(22, { min: 10, max: 25 });
const progress = Variable(0);

const x = LiveValue.combine([angle, speed, progress], getX);
const y = LiveValue.combine([angle, speed, progress], getY);
const ball = Circle({ x, y, radius: 60 });

const launch = () => {
  progress.set(0, 0);
  progress.set(1, 2000);
};
const button = Text("Click to launch", { onClick: launch });
const sliders = [angle, speed].map((v) => VariableSlider(v));
const slide = Slide({ objects: [...sliders, button, ball] });
`;

/** A ball to launch, with sliders for its angle and speed. */
export default function ProjectileLauncher(): ReactNode {
  return <PresenterDemo slide={slide} code={code} />;
}
