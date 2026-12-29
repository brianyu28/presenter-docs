import { FadeOut, PauseVideo, PlayVideo, Slide, Video } from "presenter";

const orbits = Video({
  src: "/video/orbits.mp4",
  x: 320,
  y: 180,
  width: 3200,
  cornerRadius: 80,
  description: "Planets going around the Sun",
});

export const slide = Slide({
  objects: [orbits],
  animations: [PlayVideo(orbits), PauseVideo(orbits), FadeOut(orbits)],
});
