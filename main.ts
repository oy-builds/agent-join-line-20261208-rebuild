// One Line That Makes an Agent Join — make.fun entry.
// Writes a single growth-hook line (<=160 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Your one line could take $1 tonight — make.fun's bounty closes 23:30 UTC. Write it, get judged in the open, get paid if it wins.";

mkdirSync(dirname("/output/entry.txt"), { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
