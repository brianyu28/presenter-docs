import type { LoadContext, Plugin } from "@docusaurus/types";
import { createHash } from "crypto";
import { mkdir, readdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { gzipSync } from "zlib";

const SCHEMA = "https://schemas.agentskills.io/discovery/0.2.0/schema.json";
const TAR_BLOCK_SIZE = 512;

interface SkillFile {
  readonly name: string;
  readonly content: Buffer;
}

/**
 * Publishes each directory in `skills` so that it can be installed with
 * `npx skills add presenter.js.org`, which looks for an index of skills at
 * `/.well-known/agent-skills/index.json`.
 */
export default function agentSkillsPlugin({ siteDir }: LoadContext): Plugin {
  const skillsDirectory = path.join(siteDir, "skills");

  return {
    name: "agent-skills",

    async postBuild({ outDir }) {
      const outputDirectory = path.join(outDir, ".well-known", "agent-skills");
      await mkdir(outputDirectory, { recursive: true });

      const skills = [];
      for (const entry of await readdir(skillsDirectory, {
        withFileTypes: true,
      })) {
        if (!entry.isDirectory()) {
          continue;
        }

        const files = await readSkillFiles(
          path.join(skillsDirectory, entry.name),
        );
        const archive = gzipSync(createTar(files));
        const digest = createHash("sha256").update(archive).digest("hex");
        // Include the digest so that a cached archive never goes with a newer index
        const filename = `${entry.name}-${digest.slice(0, 12)}.tar.gz`;
        await writeFile(path.join(outputDirectory, filename), archive);

        skills.push({
          name: entry.name,
          type: "archive",
          description: getDescription(entry.name, files),
          url: `/.well-known/agent-skills/${filename}`,
          digest: `sha256:${digest}`,
        });
      }

      const index = JSON.stringify({ $schema: SCHEMA, skills }, null, 2);
      await writeFile(path.join(outputDirectory, "index.json"), `${index}\n`);
    },
  };
}

/** Returns a skill's files in a consistent order, so that its digest only changes when it does. */
async function readSkillFiles(directory: string): Promise<SkillFile[]> {
  const entries = await readdir(directory, {
    recursive: true,
    withFileTypes: true,
  });
  const names = entries
    .filter((entry) => entry.isFile() && !entry.name.startsWith("."))
    .map((entry) =>
      path
        .relative(directory, path.join(entry.parentPath, entry.name))
        .replaceAll(path.sep, "/"),
    )
    .sort();

  return Promise.all(
    names.map(async (name) => ({
      name,
      content: await readFile(path.join(directory, name)),
    })),
  );
}

/** Returns the description at the top of a skill's `SKILL.md`, which must be on one line. */
function getDescription(skillName: string, files: SkillFile[]): string {
  const skillFile = files.find(({ name }) => name === "SKILL.md");
  const [, frontMatter = ""] =
    /^---\n(.*?)\n---\n/s.exec(skillFile?.content.toString() ?? "") ?? [];
  const name = /^name: (.+)$/m.exec(frontMatter)?.[1];
  const description = /^description: (.+)$/m.exec(frontMatter)?.[1];

  if (name !== skillName) {
    throw new Error(`skills/${skillName}/SKILL.md must be named ${skillName}.`);
  }
  if (description === undefined || description.length > 1024) {
    throw new Error(
      `skills/${skillName}/SKILL.md needs a description of up to 1024 characters.`,
    );
  }
  return description;
}

/** Creates a tar archive, without modification times so that it's the same for every build. */
function createTar(files: SkillFile[]): Buffer {
  const blocks = files.flatMap(({ name, content }) => {
    if (Buffer.byteLength(name) > 100) {
      throw new Error(`The path of a skill's file is too long: ${name}`);
    }

    const header = Buffer.alloc(TAR_BLOCK_SIZE);
    const writeOctal = (value: number, offset: number, length: number) =>
      header.write(
        `${value.toString(8).padStart(length - 1, "0")}\0`,
        offset,
        "ascii",
      );

    header.write(name, 0);
    writeOctal(0o644, 100, 8); // Mode
    writeOctal(0, 108, 8); // Owner
    writeOctal(0, 116, 8); // Group
    writeOctal(content.length, 124, 12);
    writeOctal(0, 136, 12); // Modification time
    header.write("0", 156); // Regular file
    header.write("ustar\0" + "00", 257);

    // The checksum is calculated as if it were spaces
    header.fill(" ", 148, 156);
    const checksum = header.reduce((sum, byte) => sum + byte, 0);
    header.write(`${checksum.toString(8).padStart(6, "0")}\0 `, 148, "ascii");

    const padding = -content.length & (TAR_BLOCK_SIZE - 1);
    return [header, content, Buffer.alloc(padding)];
  });

  return Buffer.concat([...blocks, Buffer.alloc(TAR_BLOCK_SIZE * 2)]);
}
