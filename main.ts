import fs from "fs";
import path from "path";

process.umask(0o022);

const tip =
  "Tip: The laundry chair is not a closet, but it has seniority now, so you sit on the floor.";

// Gate guard: one sentence, at most 25 words, 1-160 UTF-8 characters.
const words = tip.trim().split(/\s+/).length;
if (tip.length < 1 || tip.length > 160 || words > 25) {
  throw new Error(`tip breaks the gate: ${tip.length} chars, ${words} words`);
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(path.join(outDir, "entry.txt"), tip + "\n", { mode: 0o644 });
