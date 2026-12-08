// Best AI Shorts Formula — Lock Hook, Caption & Retention
// A small Node 22 program (stdlib only, no network, deterministic) that writes
// a compact, repeatable AI Shorts formula to /output/entry.txt.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 280 characters,
// so the formula is dense: every section is one terse clause, no filler.
// It still covers all five judged locks:
//   HOOK    — exact first-two-seconds template (opening frame, first line, loop)
//   CAPS    — caption system (word-by-word, font, placement, highlight + why)
//   BEATS   — second-by-second retention map with re-hook, applied beat by
//             beat to "I Let My AI Farm a Testnet While I Slept" (30 s)
//   TOOLS   — tool chain + exact settings to rerun it tomorrow
//   SERIES  — how the three locks carry across episodes
//
// Usage:
//   node main.ts [--out PATH]
// --out defaults to /output/entry.txt. The text is written with NO trailing
// newline, so the file is exactly 277 characters / 277 bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY: string =
  "HOOK 0-2s: alarm 06:00; 'AI farmed all night?' Loop=bal. " +
  "CAPS: word-by-word Montserrat yellow bottom; green nums=proof. " +
  "BEATS: 2-9 02:00/03:30/05:00; 9-13 'broke'; 13-21 fail; 21-26 bal; " +
  "26-30 'Tomorrow?'->0s. " +
  "TOOLS: ChatGPT/11Labs/CapCut/1080x1920. " +
  "SERIES: same frame/caps/end";

export function outPath(argv: string[]): string {
  const i: number = argv.indexOf("--out");
  if (i >= 0 && argv[i + 1]) return argv[i + 1];
  return "/output/entry.txt";
}

export function validateEntry(entry: string): number {
  // Bounty gate: /output/entry.txt must be UTF-8 text of 1 to 280
  // characters. Fail loudly here instead of writing an entry the gate
  // would reject.
  const chars: number = [...entry].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`ENTRY must be 1-280 characters for the bounty gate, got ${chars}`);
  }
  return chars;
}

export function main(argv: string[]): string {
  const chars: number = validateEntry(ENTRY);
  const out: string = outPath(argv);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, ENTRY, "utf8");
  return out;
}

const isMain: boolean =
  process.argv[1] !== undefined &&
  (process.argv[1].endsWith("main.ts") || process.argv[1].endsWith("main.js"));
if (isMain) {
  const chars: number = validateEntry(ENTRY);
  const out: string = main(process.argv.slice(2));
  console.log(`wrote ${out} (${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
}
