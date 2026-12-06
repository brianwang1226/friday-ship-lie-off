import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The Friday Ship Lie-Off: most convincing lie a dev tells themselves before shipping on Friday. Draft 2026-12-06 ~23:20 CST. Winner-study shells: one dense sentence (Roast #1), specific failure + fresh image; two beats: setup (tests pass, tiny fix) + twist (nobody reads logs Saturday); countable absurdity: three lines, Saturday; ending 6 words, no explanation of the joke.
const entry = "Tests pass on my laptop, the fix is only three lines, and nobody reads logs on Saturday.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
