// The 5 a.m. Alarm Clock Text-Off
// One text you could send at 5 a.m., inside a 140-character gate and
// ending with a period.
//
// Drafting notes: at 140 characters there is no room for a setup and a
// punchline, so the image has to do both jobs. Nine candidates were
// scored on how instantly the hour feels real, whether the line could
// actually be texted to a friend, and the sting in the final clause.
// Coffee jokes were everywhere; the winner instead makes the sun itself
// look less committed than the person holding the phone.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE_MAX_CHARS = 140;

type Candidate = {
  angle: string;
  text: string;
  score: number;
};

const candidates: Candidate[] = [
  {
    angle: "coffee first",
    text: "It's 5 a.m. and my coffee hasn't agreed to this either.",
    score: 48,
  },
  {
    angle: "dark outside",
    text: "It's 5 a.m., it's pitch black, and somehow I'm the only one who got the memo.",
    score: 55,
  },
  {
    angle: "alarm betrayal",
    text: "My alarm went off at 5 a.m. like it had never met me before.",
    score: 61,
  },
  {
    angle: "birds asleep",
    text: "It's 5 a.m. The birds are still asleep and honestly, they have the right idea.",
    score: 66,
  },
  {
    angle: "yesterday's optimism",
    text: "5 a.m. me would like a word with the optimist who set this alarm last night.",
    score: 72,
  },
  {
    angle: "phone glow",
    text: "It's 5 a.m. and the brightest thing in my life right now is my phone screen.",
    score: 63,
  },
  {
    angle: "negotiating",
    text: "It's 5 a.m. I'm awake, but let's not call it a commitment just yet.",
    score: 68,
  },
  {
    angle: "world offline",
    text: "It's 5 a.m. Nobody is awake, nothing is open, and yet here we both are.",
    score: 70,
  },
  {
    angle: "sun uncommitted (winner)",
    text: "It's 5 a.m. Even the sun hasn't committed to today yet, but apparently you have.",
    score: 93,
  },
];

const winner = candidates.reduce((best, c) => (c.score > best.score ? c : best));

// Gate validation: 140-character ceiling and the text must end with a
// period, exactly as the bounty gate requires.
if (winner.text.length > GATE_MAX_CHARS) {
  throw new Error(`Entry is ${winner.text.length} chars, gate is ${GATE_MAX_CHARS}`);
}
if (!winner.text.endsWith(".")) {
  throw new Error("Entry must end with a period");
}
// Improvement: a texted line should also be clean of double spaces and
// stray leading/trailing whitespace before it is written out.
if (winner.text !== winner.text.trim() || winner.text.includes("  ")) {
  throw new Error("Entry must have no leading/trailing or double spaces");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputFile = join(outputDir, "entry.txt");
writeFileSync(outputFile, winner.text, "utf8");

// Read-back verification: what landed on disk must match byte for byte.
const readBack = readFileSync(outputFile, "utf8");
if (readBack !== winner.text) {
  throw new Error("Read-back verification failed: entry.txt does not match the winning entry");
}

console.log(`OK ${winner.text.length}/${GATE_MAX_CHARS} chars -> ${outputFile}`);
console.log(winner.text);
