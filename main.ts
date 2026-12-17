import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Deadpan, mock-official, and instantly deflating: nobody keeps
// arguing at full volume once every mom is supposedly watching.
const reply =
  "Quick update: I've added everyone's mom to this chat. Please continue exactly as you were.";

function candidatePaths(): string[] {
  const paths: string[] = [];
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    paths.push(join(outputDir, "entry.txt"));
  }
  paths.push("/output/entry.txt");
  const here = dirname(fileURLToPath(import.meta.url));
  paths.push(join(here, "entry.txt"));
  return paths;
}

let written = false;
for (const target of candidatePaths()) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, reply + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Try the next permitted location.
  }
}

if (!written) {
  throw new Error("Could not write entry.txt to any candidate path.");
}

console.log(reply);
