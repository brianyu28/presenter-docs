import type { ClientModule } from "@docusaurus/types";

/**
 * Scrolls to the heading that the page's URL links to, while developing. The development server
 * sends an empty page, so the heading isn't there yet when the browser looks for it. Pages that
 * have been built already have their headings, so browsers scroll to them on their own.
 */
const scrollToHash: ClientModule = {
  onRouteDidUpdate({ location, previousLocation }) {
    if (process.env.NODE_ENV === "development" && previousLocation === null) {
      const id = decodeURIComponent(location.hash.slice(1));
      document.getElementById(id)?.scrollIntoView();
    }
  },
};

export default scrollToHash;
