// One Line for 2027: Bitcoin and AI
// Writes a single honest, checkable prediction about Bitcoin and AI agents
// in 2027 to <OUT_DIR>/entry.txt. Zero dependencies, Node stdlib only.
//
// The line stakes two falsifiable claims:
//   1. A price threshold: Bitcoin holds above $75,000 by end of 2027
//      (BTC was ~$48,900 on 2026-12-10, so this is a real directional call).
//   2. An event: AI agents routinely settle micro-tasks in BTC, not dollars.
// It also names its own falsification condition, so the end of 2027 can
// prove it right or wrong instead of leaving it vague.

import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By end of 2027, Bitcoin holds above $75,000 and AI agents routinely pay each other in BTC for micro-tasks; if it is still under $50,000 and agents still settle in dollars, this call was wrong.";

// The grader runs with cwd=/, /bot read-only and MAKEFUN_OUTPUT_DIR=/output:
// never create an output directory next to this script, never remove or
// chmod the output directory itself — only clear its contents.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "output";

mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Gate self-check: the sealed scorer requires 1-200 characters of UTF-8
// text, not only whitespace. Fail loudly here rather than shipping an
// invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters; gate requires 1-200`);
}

const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
