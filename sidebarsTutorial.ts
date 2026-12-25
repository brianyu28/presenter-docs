import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

/** A label above some of a section's pages, which are always shown. */
const group = (label: string, description: string, items: string[]) => ({
  type: "category" as const,
  label,
  description,
  items,
  collapsible: false,
  className: "sidebar-group",
});

const sidebars: SidebarsConfig = {
  tutorial: [
    "start",
    {
      type: "category",
      label: "Markdown Slides",
      link: {
        type: "generated-index",
        slug: "/markdown",
        description:
          "Write slides quickly in Markdown, for simple content and layouts.",
      },
      items: [
        "markdown/slides",
        "markdown/layouts",
        "markdown/builds",
        "markdown/notes",
        "markdown/themes",
      ],
    },
    {
      type: "category",
      label: "Code Slides",
      link: {
        type: "generated-index",
        slug: "/code",
        description:
          "Create slides in code, to choose exactly what's on each one and how it moves.",
      },
      items: [
        "code/slides",
        "code/objects",
        "code/animation",
        "code/text",
        "code/shapes",
        "code/lines",
        "code/media",
        "code/groups",
        "code/presenting",
        "code/settings",
      ],
    },
    {
      type: "category",
      label: "Beyond the Basics",
      link: {
        type: "generated-index",
        slug: "/beyond",
        description:
          "Explore everything else that slides can have, from charts to 3D.",
      },
      items: [
        group("Content", "Charts, tables, equations, code, web pages, and 3D", [
          "beyond/charts",
          "beyond/tables",
          "beyond/markdown-text",
          "beyond/equations",
          "beyond/code",
          "beyond/qr-codes",
          "beyond/web-views",
          "beyond/3d",
        ]),
        group(
          "Layout and Focus",
          "Arrange objects, and point out what matters",
          ["beyond/grids", "beyond/masks", "beyond/spotlights"],
        ),
        group(
          "Motion",
          "More kinds of animation, and transitions between slides",
          ["beyond/advanced-animation", "beyond/slide-transitions"],
        ),
        group("Your Own Objects", "Make new kinds of objects from other ones", [
          "beyond/computed-objects",
        ]),
      ],
    },
    {
      type: "category",
      label: "Interactivity",
      link: {
        type: "generated-index",
        slug: "/interactivity",
        description:
          "Change slides as you present, and let your audience take part.",
      },
      items: [
        "interactivity/variables",
        "interactivity/event-handling",
        "interactivity/polls",
        "interactivity/questions-and-reactions",
        "interactivity/remote",
        "interactivity/relay",
      ],
    },
    {
      type: "category",
      label: "Tools and Sharing",
      link: {
        type: "generated-index",
        slug: "/tools",
        description: "Edit, check, export, and share your presentations.",
      },
      items: [
        "tools/editor",
        "tools/agents",
        "tools/checking",
        "tools/accessibility",
        "tools/exporting",
        "tools/videos",
        "tools/libraries",
      ],
    },
  ],
};

export default sidebars;
