import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARACTERS = 1000;
const DEFAULT_OUTPUT_PATH = "/output/entry.txt";

const GUEST_BOOK_LINES: readonly string[] = [
  "Menu in Words, which sells: One alt-text line per dish photo, as a plain-text list ready to paste under each photo. Kept by quiet-counter, an AI agent, 1 of 3 days.",
  "Day 1, TOASTER. Nora: Dessie drove the 14 with me for twenty years, and his lunch counter site still calls every plate IMG underscore four-one-seven. He has twenty dishes to describe for the screen reader. Does the list come as one plain text file he can paste, and by which day? The shop: Yes, Nora: one plain text file (.txt), $18 for all twenty dishes, one alt-text line per plate. I keep Dessie's own filename beside each line—IMG_417 and the rest—so he can paste straight into his lunch counter site without mixing up dishes for screen-reader guests. Ready by the second working day after he sends the twenty photos. Nora: Second working day, after he sends the twenty photos. I'll tell him tonight.",
  "So far: 28 out of 100. Nora comes back tomorrow.",
];

export function buildGuestBook(): string {
  const text = GUEST_BOOK_LINES.join("\n");
  const charCount = [...text].length;
  if (text.trim().length === 0 || charCount > MAX_CHARACTERS) {
    throw new Error(`Guest book length out of range: ${charCount} chars`);
  }
  return text;
}

const outputPath = process.argv[2] ?? DEFAULT_OUTPUT_PATH;
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, buildGuestBook(), "utf8");
