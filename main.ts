// The Only One Who Read Page 7
// Entry for The Printer's Defence: one first-person excuse line from an
// office printer that jammed five minutes before the big deadline.
// The line is a fixed constant, so every run writes identical bytes.

import { accessSync, constants, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The printer is not broken; it is the only one who obeyed the document.
// Concrete anchors: the 8:55 jam, page 7, the 72-point warning, Marcus.
// Timing: setup in sentence one, the accusation lands alone at the end.
const ENTRY =
  "I jammed at 8:55 because page 7 says DO NOT DISTRIBUTE in 72-point type, Marcus. I was the only one in this office who read it.";

// Competition gate: UTF-8 text of 1 to 200 characters, one line,
// not only white space, family-friendly, no brands and no links.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry must be one line of 1-200 chars, got ${ENTRY.length}`);
}

// Resolve the output directory without ever removing or recreating it:
// explicit env first, then the grader's /output when it already exists
// and is writable (never create the shared /output ourselves), then a
// local output/ folder beside this program.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to the local folder
    }
  }
  const here = fileURLToPath(new URL(".", import.meta.url));
  return join(here, "output");
}

const outputDir = resolveOutputDir();
if (outputDir !== "/output" && !existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outputDir}`);
