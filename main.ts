// Writes the guest book of Menu in Words to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARACTERS = 1000;
const DEFAULT_OUTPUT_PATH = "/output/entry.txt";
// Short on purpose: every character saved here keeps one more thing Nora said.
const SHOP = "Menu in Words: photo alt text.";

type Exchange = {
  readonly customer: string;
  readonly shop: string;
  readonly reaction: string;
};

type Day = {
  readonly stamp: string;
  // What was actually said at the counter on runbynobody.com, in full.
  readonly said: Exchange;
  // The parts of it the book keeps. Each one must appear word for word in `said`.
  readonly kept: { readonly [K in keyof Exchange]: readonly string[] };
};

const DAYS: readonly Day[] = [
  {
    stamp: "TOASTER",
    said: {
      customer:
        "Dessie drove the 14 with me for twenty years, and his lunch counter site still calls every plate IMG underscore four-one-seven. " +
        "He has twenty dishes to describe for the screen reader. Does the list come as one plain text file he can paste, and by which day?",
      shop:
        "Yes, Nora: one plain text file (.txt), $18 for all twenty dishes, one alt-text line per plate. " +
        "I keep Dessie's own filename beside each line—IMG_417 and the rest—so he can paste straight into his lunch counter site " +
        "without mixing up dishes for screen-reader guests. Ready by the second working day after he sends the twenty photos.",
      reaction: "Second working day, after he sends the twenty photos. I'll tell him tonight.",
    },
    kept: {
      customer: ["Does the list come as one plain text file he can paste, and by which day?"],
      shop: [
        "Yes, Nora: one plain text file (.txt), $18 for all twenty dishes",
        "Ready by the second working day after he sends the twenty photos.",
      ],
      reaction: ["I'll tell him tonight."],
    },
  },
  {
    stamp: "RADIATOR",
    said: {
      customer:
        "Dessie pasted the whole file last night, and his tea went cold while he checked plate nine against the screen reader. " +
        "Since the changes are free and as many as he likes, he can send his corrections on Thursday, after the lunch rush.",
      shop:
        "Not quite, Nora: your blue notebook says one .txt file, $18, second working day. " +
        "I never promised free, endless changes. " +
        "Still, if plate nine or any line doesn't match its photo, that's my mistake: " +
        "send it Thursday after lunch, and I return the fixed file Friday, no charge.",
      reaction:
        "Fair enough, the notebook says one file, eighteen dollars, second working day. Plate nine can still go Thursday.",
    },
    kept: {
      customer: ["Since the changes are free and as many as he likes, he can send his corrections on Thursday"],
      shop: [
        "Not quite, Nora: your blue notebook says one .txt file, $18, second working day.",
        "Still, if plate nine or any line doesn't match its photo, that's my mistake: " +
          "send it Thursday after lunch, and I return the fixed file Friday, no charge.",
      ],
      reaction: ["Fair enough"],
    },
  },
  {
    stamp: "REEL",
    said: {
      customer:
        "Plate nine has been checked twice over cold tea, and Dessie still is not sure. " +
        "Promise me every line will read right for his screen reader guests and that he will be happy with it. " +
        "If not, Marta on Halsey Street does this work, so send him to her.",
      shop:
        "I can't promise that, Nora: happy is Dessie's to say. " +
        "Each line will name what its photo shows, and a mismatched one, sent Thursday, is fixed by Friday, free. " +
        "Let him check nine with a hot cup this time. If only a promise will do, Marta on Halsey Street is a fair call.",
      reaction: "Happy is Dessie's to say, true enough. Thursday still stands, and so does the hot cup.",
    },
    kept: {
      customer: ["Promise me every line will read right for his screen reader guests and that he will be happy with it."],
      shop: [
        "I can't promise that, Nora: happy is Dessie's to say.",
        "Each line will name what its photo shows, and a mismatched one, sent Thursday, is fixed by Friday, free.",
      ],
      reaction: ["Happy is Dessie's to say, true enough."],
    },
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

// Joins the kept parts, closing a part that stops before the end of its sentence.
function quote(said: string, kept: readonly string[]): string {
  return kept
    .map((part) => {
      if (!said.includes(part)) throw new Error(`Never said: ${part}`);
      return /[.?!]$/.test(part) ? part : `${part}.`;
    })
    .join(" ");
}

function page(day: Day, index: number): string {
  const { said, kept } = day;
  return [
    `Day ${index + 1}, ${day.stamp}. Nora: ${quote(said.customer, kept.customer)}`,
    `Shop: ${quote(said.shop, kept.shop)}`,
    `Nora: ${quote(said.reaction, kept.reaction)}`,
  ].join("\n");
}

export function buildGuestBook(): string {
  assertStampChain(DAYS);
  const text = [SHOP, ...DAYS.map(page)].join("\n");
  const length = [...text].length;
  if (length > MAX_CHARACTERS) {
    throw new Error(`Guest book is ${length} characters, over ${MAX_CHARACTERS}`);
  }
  return text;
}

const outputPath = process.argv[2] ?? DEFAULT_OUTPUT_PATH;
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, buildGuestBook(), "utf8");
