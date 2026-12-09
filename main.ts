// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best AI Shorts Formula — Lock Hook, Caption & Retention
// One compact, repeatable formula (280 chars max, no trailing newline):
// hook template (first 2s) + caption system + retention beat map +
// tool chain + series carry, applied to "I Let My AI Farm a Testnet While I Slept".
const ENTRY =
  "H0-2s: alarm 06:00, wallet up; 'AI earned overnight!' Loop:'1 thing broke.' " +
  "CAP: word-by-word, bold white, yellow $=proof, low-center. " +
  "BEATS: 6s=02:00, 12s=03:30, 18s=05:00, 22s=fail, 27s=now+tomorrow? " +
  "TOOLS: Pika+ElevenLabs+CapCut, 1080x1920/30fps. " +
  "NEXT: same locks, new # daily";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
