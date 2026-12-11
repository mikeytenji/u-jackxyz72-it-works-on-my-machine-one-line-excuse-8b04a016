import { writeFileSync, mkdirSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";

// One-line excuse entry: writes the champion line (158 chars, gate 1-200)
// exactly as judged, no trailing newline added.
const excuse =
  "It works on my machine, where the cache is warm, the timezone is mine, and nobody double-clicks Pay at 2 a.m. — our first customer did, while the CEO watched.";

const envDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = envDir && isAbsolute(envDir) ? envDir : resolve(envDir || "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
