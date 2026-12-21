// The cat's excuse for knocking it over: one line, 280 characters or fewer.
// Revised: unrepentant cat voice, twist kept at the end.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I didn't knock it over, I promoted it to the floor, where it can finally stop showing off at eye level — you're welcome, and no, I will not be attending its funeral.";
if (line.length > 280) throw new Error(`Line is ${line.length} chars, limit is 280.`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
