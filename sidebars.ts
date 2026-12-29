import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

/** A section, whose own page lists the pages in it. */
const section = (
  label: string,
  slug: string,
  description: string,
  items: (string | ReturnType<typeof group>)[],
) => ({
  type: "category" as const,
  label,
  link: { type: "generated-index" as const, slug, description },
  items,
});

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
  docs: [
    "overview",
    section(
      "Core",
      "/core",
      "Presentations, slides, and object fundamentals.",
      [
        "core/presentation",
        "core/slide",
        "core/common-properties",
        "core/position-and-anchor",
        "core/color",
        "core/resources-and-fonts",
        "core/browser-canvas-renderer",
      ],
    ),
    section("Objects", "/objects", "Content that can be rendered on a slide.", [
      group("Text", "Words and numbers", [
        "objects/text",
        "objects/styled-text",
        "objects/number-formats",
        "objects/text-highlight",
      ]),
      group("Shapes", "Rectangles, circles, and other shapes and paths", [
        "objects/rectangle",
        "objects/circle",
        "objects/polygon",
        "objects/path",
      ]),
      group("Lines", "Lines and arrows", ["objects/line", "objects/arrow"]),
      group("Media", "Images, videos, web pages, and screens", [
        "objects/image",
        "objects/video",
        "objects/svg",
        "objects/web-view",
        "objects/screen-capture",
        "objects/qr-code",
      ]),
      group("Data", "Charts, tables, and equations", [
        "objects/chart",
        "objects/table",
        "objects/equation",
      ]),
      group("Layout", "Move and arrange objects together.", [
        "objects/group",
        "objects/grid",
        "objects/row-and-stack",
      ]),
      group("Focus", "Focus on part of a slide.", [
        "objects/mask",
        "objects/outline",
        "objects/spotlight",
      ]),
    ]),
    section(
      "Animation",
      "/animation",
      "Animate objects and move between slides.",
      [
        "animation/animate",
        "animation/presets",
        "animation/morph",
        "animation/sequence-and-pause",
        "animation/timing-and-stagger",
        "animation/easing",
        "animation/interpolators",
        "animation/match-transition",
      ],
    ),
    section(
      "Markdown",
      "/markdown",
      "Write slides in Markdown and choose how they look.",
      [
        "markdown/syntax",
        "markdown/slide-options",
        "markdown/layouts",
        "markdown/themes",
        "markdown/functions",
      ],
    ),
    section(
      "Interactivity",
      "/interactivity",
      "Change slides while you present them.",
      [
        "interactivity/variable",
        "interactivity/variable-slider",
        "interactivity/live-value",
        "interactivity/event-handling",
        "interactivity/links",
      ],
    ),
    section(
      "Audience",
      "/audience",
      "Ask your audience questions and show their answers on your slides.",
      [
        "audience/live-options",
        group("Inputs", "What your audience can answer from their phones", [
          "audience/choice",
          "audience/number-input",
          "audience/scale",
          "audience/text-input",
          "audience/questions",
          "audience/reactions",
        ]),
        group("Going Live", "Open inputs, and let phones connect", [
          "audience/open-and-close",
          "audience/join-codes",
          "audience/relay",
        ]),
      ],
    ),
    section("3D", "/3d", "Show 3D shapes and models with Three.js.", [
      "3d/scene",
      "3d/shapes",
      "3d/models",
      "3d/lighting",
    ]),
    section(
      "Code and Terminals",
      "/code-and-terminal",
      "Animate code and terminals with the presenter-code package.",
      [
        "code-and-terminal/code",
        "code-and-terminal/terminal",
        "code-and-terminal/languages-and-themes",
      ],
    ),
    section("Extensions", "/extensions", "Make new kinds of objects.", [
      "extensions/define-object",
      "extensions/drawing-context",
      "extensions/transition-helpers",
      "extensions/utilities",
    ]),
    section(
      "Tools",
      "/tools",
      "Create, check, run, and export presentations.",
      [
        "tools/create-presenter",
        "tools/cli",
        "tools/export-config",
        "tools/export-renderers",
        "tools/vite-plugin",
        "tools/keyboard-shortcuts",
      ],
    ),
  ],
};

export default sidebars;
