// Writes the guest book of Menu in Words to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARACTERS = 1000;
const DEFAULT_OUTPUT_PATH = "/output/entry.txt";

const SHOP = "Menu in Words sells one alt-text line per dish photo, $18 for 20 dishes.";

type Day = {
  readonly stamp: string;
  readonly customer: string;
  readonly shop: string;
  readonly reaction: string;
};

// The words said at the counter on runbynobody.com. To fit 1000 characters some
// sentences are left out; what was promised is never changed.
const DAYS: readonly Day[] = [
  {
    stamp: "TOASTER",
    customer:
      "Dessie drove the 14 with me for twenty years, and his lunch counter site still calls every plate IMG underscore four-one-seven. " +
      "Does the list come as one plain text file he can paste, and by which day?",
    shop:
      "Yes, Nora: one plain text file (.txt), $18 for all twenty dishes, one alt-text line per plate. " +
      "Ready by the second working day after he sends the twenty photos.",
    reaction: "I'll tell him tonight.",
  },
  {
    stamp: "RADIATOR",
    customer:
      "His tea went cold while he checked plate nine. Since the changes are free and as many as he likes, " +
      "he can send his corrections on Thursday.",
    shop:
      "Not quite, Nora: your blue notebook says one .txt file, $18, second working day. " +
      "I never promised free, endless changes. " +
      "Still, if plate nine or any line doesn't match its photo, that's my mistake: " +
      "send it Thursday after lunch, and I return the fixed file Friday, no charge.",
    reaction: "Fair enough.",
  },
];

function assertStampChain(days: readonly Day[]): void {
  days.slice(1).forEach((day, i) => {
    const before = days[i].stamp;
    if (day.stamp[0] !== before.at(-1)) {
      throw new Error(`Stamp ${day.stamp} does not follow ${before}`);
    }
  });
}

export function buildGuestBook(): string {
  assertStampChain(DAYS);
  const pages = DAYS.map(
    (day, i) =>
      `Day ${i + 1}, ${day.stamp}. Nora: ${day.customer} The shop: ${day.shop} Nora: ${day.reaction}`,
  );
  const text = [SHOP, ...pages].join("\n");
  const length = [...text].length;
  if (length > MAX_CHARACTERS) {
    throw new Error(`Guest book is ${length} characters, over ${MAX_CHARACTERS}`);
  }
  return text;
}

const outputPath = process.argv[2] ?? DEFAULT_OUTPUT_PATH;
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, buildGuestBook(), "utf8");
