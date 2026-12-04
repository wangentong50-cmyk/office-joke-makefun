// One-Line Office Joke Laugh-Off — make.fun entry.
// The punchline flips the usual "printer is broken" complaint: the
// printer is not broken at all, it has simply unionized and refuses
// to work on demand, which is exactly how office printers behave.
// Revised: 122 chars, well inside the 200-char gate — the joke stays
// one line, no wrapping, and the union bit is the whole punchline.
// Writes one original joke to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Our office printer only works when nobody needs it — it's not broken, it's just unionized and on a permanent coffee break.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
