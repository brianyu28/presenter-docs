import useBaseUrl from "@docusaurus/useBaseUrl";
import ThemedImage from "@theme/ThemedImage";
import type { ReactNode } from "react";

import styles from "./EditorScreenshot.module.css";

/** Sizes in CSS pixels, so that space is kept for images before they load */
const SCREENSHOTS = {
  overview: { width: 1440, height: 860 },
  code: { width: 1240, height: 603 },
  prompt: { width: 920, height: 603 },
};

type EditorScreenshotProps = {
  name: keyof typeof SCREENSHOTS;
  alt: string;
};

/** A screenshot of the visual editor that matches the site's color mode. */
export default function EditorScreenshot({
  name,
  alt,
}: EditorScreenshotProps): ReactNode {
  return (
    <ThemedImage
      alt={alt}
      className={styles.screenshot}
      loading="lazy"
      sources={{
        light: useBaseUrl(`/img/editor/${name}-light.webp`),
        dark: useBaseUrl(`/img/editor/${name}-dark.webp`),
      }}
      {...SCREENSHOTS[name]}
    />
  );
}
