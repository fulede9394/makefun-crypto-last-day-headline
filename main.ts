// The Headline From Crypto's Last Day — entry generator.
// Writes one newspaper headline for crypto's final day to entry.txt
// inside the output directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The headline and its limits live in one config object, so the entry,
// its length cap and the output name are easy to audit.
const headlineEntry = {
  // An obituary-style front-page headline: crypto dies at 17, survived
  // by 40,000 worthless coins and one man still shouting "buy the dip".
  headline:
    "CRYPTO DIES PEACEFULLY AT 17, SURROUNDED BY 40,000 WORTHLESS COINS AND ONE MAN STILL SHOUTING 'BUY THE DIP'",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 200,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length.
function countChars(text: string): number {
  return [...text].length;
}

// A valid entry is non-blank, within the length cap, and exactly one
// line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < headlineEntry.minChars) return false;
  if (countChars(text) > headlineEntry.maxChars) return false;
  if (text.trim().length === 0) return false;
  // A headline is one line: any newline would split it across the page.
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}

async function buildHeadline(): Promise<string> {
  const headline = headlineEntry.headline;
  if (!validate(headline)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return headline;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildHeadline();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, headlineEntry.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
