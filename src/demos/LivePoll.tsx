import {
  Anchor,
  Chart,
  Color,
  FontWeight,
  Slide,
  Text,
  Variable,
} from "presenter";
import { useEffect, useRef, type ReactNode } from "react";
import PresenterDemo from "../components/PresenterDemo";

const SEASONS = ["Spring", "Summer", "Fall", "Winter"] as const;
type Votes = Readonly<Record<(typeof SEASONS)[number], number>>;

const FIRST_VOTES: Votes = { Spring: 3, Summer: 5, Fall: 4, Winter: 2 };
const FINAL_VOTES: Votes = { Spring: 34, Summer: 47, Fall: 56, Winter: 19 };

const getTotal = (votes: Votes) =>
  SEASONS.reduce((total, season) => total + votes[season], 0);

// There's no audience here, so this stands in for the poll's `counts` and `count`
const counts = Variable<Votes>(FIRST_VOTES);
const count = counts.map(getTotal);

const slide = Slide({
  objects: [
    Text("What is your favorite season?", {
      x: 240,
      y: 190,
      color: Color.WHITE,
      fontSize: 200,
      fontWeight: FontWeight.BOLD,
    }),
    Chart({
      kind: "donut",
      data: counts,
      x: 240,
      y: 430,
      // Any wider, and values go beside names instead of under them
      width: 2030,
      height: 1700,
      color: Color.WHITE,
      fontSize: 130,
      colors: {
        Spring: Color(82, 190, 128),
        Summer: Color(245, 196, 66),
        Fall: Color(235, 120, 60),
        Winter: Color(84, 150, 240),
      },
      legend: "none",
      showValues: true,
      valueFormat: { style: "decimal" },
    }),
    Text(count, {
      x: 2960,
      y: 1290,
      anchor: Anchor.BOTTOM,
      color: Color.WHITE,
      fontSize: 440,
      fontWeight: FontWeight.BOLD,
    }),
    Text("responses", {
      x: 2960,
      y: 1320,
      anchor: Anchor.TOP,
      color: Color(180, 180, 180),
      fontSize: 140,
    }),
  ],
});

const code = `
const poll = Choice("season", {
  prompt: "What is your favorite season?",
  options: ["Spring", "Summer", "Fall", "Winter"],
});

const chart = Chart({
  kind: "donut",
  data: poll.counts,
  showValues: true,
  valueFormat: { style: "decimal" },
});
const total = Text(poll.count);

const slide = Slide({ objects: [poll, chart, total] });
`;

/** Adds a vote for a season, which is likelier for one that's further from its final count. */
function addVote(votes: Votes): Votes {
  let choice = Math.random() * (getTotal(FINAL_VOTES) - getTotal(votes));
  const season = SEASONS.find(
    (name) => (choice -= FINAL_VOTES[name] - votes[name]) < 0,
  );
  return season === undefined
    ? votes
    : { ...votes, [season]: votes[season] + 1 };
}

/** Adds votes one at a time for as long as it runs, starting over once they're all in. */
function simulateVotes(): () => void {
  let timer: ReturnType<typeof setTimeout>;
  const step = () => {
    const isDone = getTotal(counts.get()) >= getTotal(FINAL_VOTES);
    counts.set(isDone ? FIRST_VOTES : addVote);
    const isLast = getTotal(counts.get()) >= getTotal(FINAL_VOTES);
    timer = setTimeout(step, isLast ? 6000 : 150 + Math.random() * 650);
  };
  timer = setTimeout(step, 600);
  return () => clearTimeout(timer);
}

/** A live poll, with made-up votes that arrive while it's on screen. */
export default function LivePoll(): ReactNode {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      counts.set(FINAL_VOTES);
      return;
    }
    let stop: (() => void) | null = null;
    const observer = new IntersectionObserver(([entry]) => {
      stop?.();
      stop = entry?.isIntersecting ? simulateVotes() : null;
    });
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      stop?.();
    };
  }, []);

  return (
    <div ref={ref}>
      <PresenterDemo slide={slide} code={code} />
    </div>
  );
}
