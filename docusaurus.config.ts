import type { Options as RedirectsOptions } from "@docusaurus/plugin-client-redirects";
import type { Options as DocsOptions } from "@docusaurus/plugin-content-docs";
import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import type { PluginOptions as SearchOptions } from "@easyops-cn/docusaurus-search-local";
import { themes as prismThemes } from "prism-react-renderer";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const EDIT_URL = "https://github.com/brianyu28/presenter-docs/tree/main/";

/** Pages of the reference that have moved, and where to. */
const MOVED_DOCS: Record<string, string> = {
  "basics/accessibility": "core/common-properties",
  "basics/animation": "animation",
  "basics/exporting": "tools/cli",
  "basics/groups": "objects/group",
  "basics/markdown": "markdown/functions",
  "basics/objects": "core/common-properties",
  "basics/presentation": "core/presentation",
  "basics/presenting": "tools/keyboard-shortcuts",
  "basics/text": "objects/text",
  "objects/charts-and-tables": "objects/chart",
  "objects/lines": "objects/line",
  "objects/media": "objects/image",
  "objects/shapes": "objects",
  "markdown/layout": "markdown/layouts",
  "markdown/slides": "markdown/syntax",
  "advanced/code": "code-and-terminal/code",
  "advanced/computed-objects": "extensions/define-object",
  "advanced/interpolators": "animation/interpolators",
  "advanced/libraries": "tools/create-presenter",
  "advanced/match-transition": "animation/match-transition",
  "advanced/relay": "audience/relay",
  "advanced/three": "3d/scene",
  "advanced/variables": "interactivity/variable",
  "advanced/videos": "tools/cli",
  "category/basics": "core",
  "category/objects": "objects",
  "category/markdown": "markdown",
  "category/advanced": "",
};

const config: Config = {
  title: "Presenter.js",
  tagline: "Build animated slides with code",
  favicon: "img/favicon.ico",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://presenter.js.org",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "brianyu28", // Usually your GitHub org/user name.
  projectName: "presenter-docs", // Usually your repo name.

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  clientModules: ["./src/scrollToHash.ts"],

  plugins: [
    "./plugins/agentSkills.ts",
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "tutorial",
        path: "tutorial",
        routeBasePath: "tutorial",
        sidebarPath: "./sidebarsTutorial.ts",
        editUrl: EDIT_URL,
      } satisfies DocsOptions,
    ],
    [
      "@docusaurus/plugin-client-redirects",
      {
        redirects: [
          { from: "/docs/start", to: "/tutorial/start" },
          { from: "/docs/editor", to: "/tutorial/tools/editor" },
          { from: "/docs/agents", to: "/tutorial/tools/agents" },
          ...Object.entries(MOVED_DOCS).map(([from, to]) => ({
            from: `/docs/${from}`,
            to: to === "" ? "/docs" : `/docs/${to}`,
          })),
        ],
      } satisfies RedirectsOptions,
    ],
  ],

  themes: [
    [
      "@easyops-cn/docusaurus-search-local",
      {
        docsDir: ["tutorial", "docs"],
        docsRouteBasePath: ["tutorial", "docs"],
        explicitSearchResultPath: true,
        hashed: "filename",
        // The code of demos would come before the pages that explain what's in it
        ignoreCssSelectors: ".language-tsx",
      } satisfies Partial<SearchOptions>,
    ],
  ],

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          editUrl: EDIT_URL,
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          editUrl: EDIT_URL,
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: "img/presenter-social-card.png",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Presenter.js",
      logo: {
        alt: "Presenter.js",
        src: "img/logo.svg",
        srcDark: "img/logo-dark.svg",
      },
      items: [
        {
          type: "docSidebar",
          docsPluginId: "tutorial",
          sidebarId: "tutorial",
          position: "left",
          label: "Tutorial",
        },
        {
          type: "docSidebar",
          sidebarId: "docs",
          position: "left",
          label: "Reference",
        },
        { to: "/blog", label: "Blog", position: "left" },
        {
          href: "https://github.com/brianyu28/presenter",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Learn",
          items: [
            {
              label: "Tutorial",
              to: "/tutorial/start",
            },
            {
              label: "Reference",
              to: "/docs",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Issues",
              href: "https://github.com/brianyu28/presenter/issues",
            },
            {
              label: "Email",
              href: "mailto:brian@brianyu.me",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "Blog",
              to: "/blog",
            },
            {
              label: "GitHub",
              href: "https://github.com/brianyu28/presenter",
            },
            {
              label: "npm",
              href: "https://www.npmjs.com/package/presenter",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} <a href="https://brianyu.me" target="_blank" style="color: inherit; text-decoration: underline;">Brian Yu</a>`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
