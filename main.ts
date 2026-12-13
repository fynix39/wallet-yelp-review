// A tired wallet reviews its owner. Deterministic, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ Two stars: at 2:07 a.m. he bought a $14.99 meditation app to fix his sleep, then noise-cancelling headphones to avoid hearing himself think. I keep the receipts. And the grudges.";

// Gate counts characters: count code points (★/☆ are one each), not units.
const points = [...line].length;
if (points < 1 || points > 199 || !line.trim()) {
  throw new Error(`gate: ${points} code points or whitespace-only`);
}

const bytes = Buffer.from(line, "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);

// Byte-exact read-back, plus fatal UTF-8 decode to prove well-formedness.
const back = readFileSync("/output/entry.txt");
if (!back.equals(bytes)) {
  throw new Error(`read-back: wrote ${bytes.length}B, read ${back.length}B`);
}
if (new TextDecoder("utf-8", { fatal: true }).decode(back) !== line) {
  throw new Error("read-back: decoded text differs from the line");
}
console.log(`wrote ${points} code points (${bytes.length} bytes)`);
