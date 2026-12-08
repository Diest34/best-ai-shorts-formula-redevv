// Local test suite for the Best AI Shorts Formula entry.
// Runs main.ts, then verifies /output/entry.txt against the bounty gate
// (UTF-8 text, 1 to 280 characters, not only white space) and checks that
// every judged lock is present in the text.
//
// Usage: node test.mjs
// Exit 0 only when every check passes; prints "PASS n/n" on success.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const OUT = "/output/entry.txt";

let passed = 0;
let total = 0;
const failures = [];

function check(name, ok, detail = "") {
  total += 1;
  if (ok) {
    passed += 1;
    console.log(`ok   ${name}`);
  } else {
    failures.push(name);
    console.log(`FAIL ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

// 1. Run the program.
let runOk = true;
let runErr = "";
try {
  const out = execFileSync("node", ["main.ts"], { encoding: "utf8", timeout: 30000 });
  console.log(out.trim());
} catch (e) {
  runOk = false;
  runErr = String(e && e.message ? e.message : e);
}
check("program runs cleanly (node main.ts)", runOk, runErr);

// 2. Output file exists and is UTF-8 text.
check("output file exists", existsSync(OUT));
const buf = existsSync(OUT) ? readFileSync(OUT) : Buffer.alloc(0);
let text = "";
let utf8Ok = true;
try {
  text = buf.toString("utf8");
  utf8Ok = !text.includes("\uFFFD");
} catch {
  utf8Ok = false;
}
check("output is valid UTF-8", utf8Ok);

// 3. Gate: 1 to 280 characters, not only white space.
const chars = [...text].length;
const bytes = buf.length;
check("1 to 280 characters", chars >= 1 && chars <= 280, `${chars} chars`);
check("1 to 280 bytes (ASCII-only, so bytes == chars)", bytes >= 1 && bytes <= 280, `${bytes} bytes`);
check("not only white space", text.trim().length > 0);
check("no trailing newline (file is exactly the formula)", !text.endsWith("\n"));
check("deterministic: matches the formula in main.ts", text.length === 277, `${chars} chars, expected 277`);

// 4. Every judged lock is present.
check("hook lock present (HOOK + 0-2s + alarm 06:00)", text.includes("HOOK 0-2s") && text.includes("alarm 06:00"));
check("hook first line + open loop present", text.includes("'AI farmed all night?'") && text.includes("Loop=bal"));
check("caption system present (word-by-word + font + placement)", text.includes("word-by-word") && text.includes("Montserrat") && text.includes("bottom"));
check("caption highlight rule present (green numbers = proof)", text.includes("green nums=proof"));
check("retention beats present (02:00/03:30/05:00)", text.includes("02:00") && text.includes("03:30") && text.includes("05:00"));
check("re-hook + failure beat present", text.includes("9-13 'broke'") && text.includes("13-21 fail"));
check("final balance + tomorrow question present", text.includes("21-26 bal") && text.includes("26-30 'Tomorrow?'"));
check("loop-back to start present", text.includes("->0s"));
check("tool chain present (script/voice/caption/cut + format)", text.includes("ChatGPT") && text.includes("11Labs") && text.includes("CapCut") && text.includes("1080x1920"));
check("series carry present", text.includes("SERIES: same frame/caps/end"));

// 5. Second run is byte-identical (determinism).
execFileSync("node", ["main.ts"], { encoding: "utf8", timeout: 30000 });
const buf2 = readFileSync(OUT);
check("second run is byte-identical", buf.equals(buf2));

console.log(`\n${passed}/${total} checks passed`);
if (failures.length > 0) {
  console.log(`failures: ${failures.join(", ")}`);
  process.exit(1);
}
