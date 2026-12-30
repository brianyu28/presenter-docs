import { doc } from "prettier";
import * as estreePlugin from "prettier/plugins/estree";

const { estree } = estreePlugin.printers;

/** Undoes the ways that Prettier could split up what it's printing. */
const flatten = (printed) =>
  doc.utils.mapDoc(printed, (part) => {
    if (part.type === "line" && !part.hard) {
      return part.soft ? "" : " ";
    }
    return part.type === "if-break" ? part.flatContents : part;
  });

/**
 * A Prettier plugin that adds a `oneLineImports` option, which keeps each import on one line,
 * however long it is. `.prettierrc` sets it for the example code that pages show.
 */
export const options = {
  oneLineImports: {
    category: "JavaScript",
    type: "boolean",
    default: false,
    description: "Keep each import on one line, however long it is.",
  },
};

export const printers = {
  estree: {
    ...estree,
    print(path, options, print, args) {
      const printed = estree.print(path, options, print, args);
      return options.oneLineImports && path.node.type === "ImportDeclaration"
        ? flatten(printed)
        : printed;
    },
  },
};
