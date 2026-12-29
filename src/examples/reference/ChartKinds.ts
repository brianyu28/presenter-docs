import { Chart, ChartKind, Slide } from "presenter";

const kinds = Object.values(ChartKind);

const charts = kinds.map((kind, i) =>
  Chart({
    kind,
    data: { Mon: 4, Tue: 7, Wed: 5, Thu: 9 },
    x: 240 + (i % 3) * 1180,
    y: 200 + Math.floor(i / 3) * 940,
    width: 1000,
    height: 780,
    fontSize: 60,
  }),
);

export const slide = Slide({ objects: charts });
