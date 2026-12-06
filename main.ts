// The 3AM Confession — make.fun entry (Cluster A4, Submit ke-1).
// Writes the gated entry text to /output/entry.txt. Deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "At 03:09 I paid $4.10 in gas to send myself $0.01. I've verified the signature 31 times. It's me. The memo says 'proud of you.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
