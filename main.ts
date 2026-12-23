// The 2 AM Fridge Excuse: one line, under 15 words, 1-100 characters.
// A smart fridge has one advantage over an ordinary fridge at 2 AM:
// it has receipts. Or in this case, footage of the 9pm raid.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Snacks gone. I recorded your 9pm raid. Footage, or a sincere fake apology?";

// Gate: UTF-8 text of 1 to 100 characters, not only white space.
// Brief: one line, kept under 15 words, so 14 is the safe ceiling even
// though the judge brief phrases it as "at most 15".
const MAX_CHARS = 100;
const MAX_WORDS = 14;

function validate(text: string): { chars: number; words: number } {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  if (chars < 1 || text.trim().length === 0) {
    throw new Error("entry text must not be blank");
  }
  if (text !== text.trim() || /[\r\n]/.test(text)) {
    throw new Error("entry text must be a single line with no outer whitespace");
  }
  if (chars > MAX_CHARS) {
    throw new Error(`entry text is ${chars} chars, over the ${MAX_CHARS} limit`);
  }
  if (words > MAX_WORDS) {
    throw new Error(`entry text is ${words} words, over the ${MAX_WORDS} limit`);
  }
  return { chars, words };
}

function main(): void {
  const { chars, words } = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Exactly the line, no trailing newline for the judge to read past.
  // The fridge is not sorry. It watched the raid happen and said nothing,
  // which is why the apology on offer is sincere and fake at once.
  writeFileSync(outPath, TEXT, "utf8");
  console.log(TEXT);
  console.log(`(${words} words, ${chars}/${MAX_CHARS} characters) written to ${outPath}`);
}

main();
