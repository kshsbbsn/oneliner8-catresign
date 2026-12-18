// A house cat's formal one-line resignation letter: corporate memo
// language applied to the unpaid duties of living with a human —
// 3 a.m. door service, auditing the empty bowl, and warming the laptop
// by sitting on it. Signed with the cat's inflated job title.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Dear Management, I resign effective immediately: five years of 3 a.m. door service, empty-bowl audits, and laptop-sitting remain uncompensated. — Mittens, Senior Lap Warmer";

const out = "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", entry + "\n", "utf8");
}
console.log(entry);
console.log(`characters: ${entry.length}`);
console.log(`words: ${entry.trim().split(/\s+/).length}`);
