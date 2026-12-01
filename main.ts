// Funniest Robot Vacuum Dating Bio — entry for
// make.fun bounty u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
// Deterministic, standard library only, no network, no paid API.
// Writes the single bio line to /output/entry.txt (the gate path in
// RULES.txt) and to output/entry.txt for local runs.
import { mkdirSync, writeFileSync } from "node:fs";

// Sharpened from a flat feature list into a real dating profile: a
// résumé-style opener ("Professional crumb-chaser, fluent in corners,
// allergic to stairs"), the sock confession as the turn, and loyalty to
// the dock as the closer that earns the swipe.
const LINE =
  "Professional crumb-chaser, fluent in corners, allergic to stairs. I will eat your favourite sock — but I always come home to my dock. Swipe right.";

// Self-checks: exactly one line, 1 to 160 characters.
if (LINE.includes("\n") || LINE.includes("\r")) throw new Error("line must be a single line");
if (LINE.length === 0 || LINE.length > 160) throw new Error(`line must be 1-160 characters, got ${LINE.length}`);
if (LINE !== LINE.trim()) throw new Error("line must not have leading/trailing whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
