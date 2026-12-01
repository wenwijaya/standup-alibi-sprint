// Standup Alibi Sprint — writes one funny one-line excuse for missing the
// morning standup to entry.txt. Deterministic: the line is fixed, so every
// run produces the same entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I missed standup \u2014 my dog figured out the door handle, walked into my office, and has been sitting in my chair on camera since 8:55, so technically someone showed up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
} catch (err) {
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
  } catch {
    console.error(err);
  }
}
