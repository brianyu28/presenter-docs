import seasonPollCode from "!!raw-loader!@site/src/examples/homepage/SeasonPoll.ts";
import { Text, Variable } from "presenter";
import { isLiveInput } from "presenter/live";
import { useEffect, useRef, type ReactNode } from "react";
import PresenterDemo from "../components/PresenterDemo";
import {
  chart,
  slide as pollSlide,
  total,
} from "../examples/homepage/SeasonPoll";

const SEASONS = ["Spring", "Summer", "Fall", "Winter"] as const;
type Votes = Readonly<Record<(typeof SEASONS)[number], number>>;

const FIRST_VOTES: Votes = { Spring: 3, Summer: 5, Fall: 4, Winter: 2 };
const FINAL_VOTES: Votes = { Spring: 34, Summer: 47, Fall: 56, Winter: 19 };

const getTotal = (votes: Votes) =>
  SEASONS.reduce((total, season) => total + votes[season], 0);

// There's no audience here, so this stands in for the poll's `counts` and `count`
const counts = Variable<Votes>(FIRST_VOTES);
const count = counts.map(getTotal);

const { text, value } = Text(count);
const slide = {
  ...pollSlide,
  objects: pollSlide.objects
    .filter((object) => !isLiveInput(object))
    .map((object) => {
      switch (object) {
        case chart:
          return { ...chart, data: counts };
        case total:
          return { ...total, text, value };
        default:
          return object;
      }
    }),
};

const code = `
const poll = Choice("season", {
  prompt: "What is your favorite season?",
  options: ["Spring", "Summer", "Fall", "Winter"],
});

const chart = Chart({
  kind: "donut",
  data: poll.counts,
  showValues: true,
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
      <PresenterDemo slide={slide} code={code} fullCode={seasonPollCode} />
    </div>
  );
}
