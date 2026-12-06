// Rebuild 2026-12-07: entry text unchanged, rewritten from scratch.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Latchlight
You are a lighthouse keeper who paints moving beams of light to guide lost ships through a shifting reef.
Sweep and bend a beam across rocks, collect drifting sparks, and reveal a safe channel before the first ship arrives.
Each run changes the reef layout, fog banks, wind direction, and ship routes, so every beam plan must adapt.`;

const MAX_CHARS = 800;

function audit(text: string): void {
  if (!text || text.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (text.split("\n").length !== 4) {
    throw new Error(`entry must be exactly 4 lines, got ${text.split("\n").length}`);
  }
  if (Buffer.byteLength(text, "utf8") > MAX_CHARS * 4) {
    throw new Error("entry byte length is unreasonably large");
  }
}

audit(ENTRY);
const bytes = Buffer.byteLength(ENTRY, "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n");
console.log(`chars: ${ENTRY.length}, bytes: ${bytes}`);
