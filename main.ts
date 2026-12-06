// make.fun entry — rebuilt 2026-12-07; entry text unchanged
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Latchlight
You are a lighthouse keeper who paints moving beams of light to guide lost ships through a shifting reef.
Sweep and bend a beam across rocks, collect drifting sparks, and reveal a safe channel before the first ship arrives.
Each run changes the reef layout, fog banks, wind direction, and ship routes, so every beam plan must adapt.`;
const MAX_CHARS = 800;

function audit(text: string): void {
  if (!text || text.trim().length === 0) throw new Error("entry is empty");
  if (text.length > MAX_CHARS)
    throw new Error(`entry too long: ${text.length} > ${MAX_CHARS}`);
  const lines = text.split("\n");
  if (lines.length !== 4)
    throw new Error(`entry must be exactly 4 lines, got ${lines.length}`);
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > MAX_CHARS * 4)
    throw new Error(`entry byte size unreasonable: ${bytes}`);
}

audit(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n");
const bytes = Buffer.byteLength(ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars (${bytes} bytes) to /output/entry.txt`);
