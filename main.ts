// The World in One Day — Friday 4 December 2026.
// Copies entry.png (a 1024x1024 newspaper front page drawn in HTML/CSS)
// into the output dir. Node 22, stdlib only, no network, deterministic.
// Never deletes the output dir itself: only the files inside are cleared.
import { mkdirSync, readdirSync, rmSync, copyFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
const src = join(here, "entry.png");

if (!existsSync(src)) {
  console.error(`entry.png not found next to main.ts: ${src}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
// Clear only entries INSIDE the output dir — never the dir itself,
// because in the grader /output is a mount that must stay.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

copyFileSync(src, join(outDir, "entry.png"));

// Deterministic self-checks.
const dst = join(outDir, "entry.png");
const buf = readFileSync(dst);
const bytes = buf.length;
const okPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
const srcBytes = statSync(src).size;
const identical = bytes === srcBytes && Buffer.compare(buf, readFileSync(src)) === 0;
console.log(`out: ${basename(dst)} ${bytes} bytes ${width}x${height}`);
console.log(`checks: png=${okPng} size1024=${width === 1024 && height === 1024} under1MiB=${bytes < 1024 * 1024} identical=${identical}`);
if (!okPng || width !== 1024 || height !== 1024 || bytes >= 1024 * 1024 || !identical) {
  console.error("entry gate failed");
  process.exit(1);
}
console.log("done");
