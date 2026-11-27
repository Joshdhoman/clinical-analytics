/**
 * Field notes: a short, numbered series. One entry per post.
 *
 * Every surface that lists posts (the /notes index, the RSS feed, llms.txt,
 * the sitemap, each post's JSON-LD) reads from this array, so a new note is
 * added here once and shows up everywhere.
 *
 * Every number in a note must trace back to a page on this site or to a
 * linked repository. The audience will click through.
 */

export const series = {
  name: "Field notes",
  description:
    "Short, numbered notes on clinical analytics and clinical AI, written by a nurse who works with the data. Each one takes a single idea from a project on this site and makes it hands-on.",
  path: "/notes",
} as const;

export type Note = {
  number: number;
  slug: string;
  title: string;
  /** One or two sentences. Used as the meta description and the feed summary. */
  description: string;
  /** The answer up front, in plain sentences, for skimmers and for machines. */
  summary: string;
  /** ISO date, YYYY-MM-DD. */
  published: string;
  readingMinutes: number;
  keywords: string[];
  /** The page on this site the note is drawn from. */
  source: { label: string; href: string };
};

export const notes: Note[] = [
  {
    number: 1,
    slug: "scoring-a-model-that-abstains",
    title: "How do you score a model that says “I don’t know”?",
    description:
      "My transfer routing rules scored 73.2% accuracy against a decision tree’s 97.6%. Score only the referrals each one answered and the rules were right every time. An interactive look at why abstention changes the scoreboard.",
    summary:
      "In my transfer assistant prototype, the routing rules scored 73.2% accuracy and the decision tree scored 97.6% on 250 held-out synthetic referrals. Standard accuracy counts a declined referral as a miss. The rules declined 67 referrals and were right on all 183 they answered. The tree answered all 250 and got 6 wrong, including one ICU false positive. Which number matters depends on what a wrong answer costs, and at a transfer center a confident wrong route costs more than an honest “not enough information.”",
    published: "2026-11-27",
    readingMinutes: 2,
    keywords: [
      "clinical AI evaluation",
      "model abstention",
      "selective prediction",
      "accuracy vs coverage",
      "transfer center",
      "patient placement",
      "clinical decision support",
      "nurse data scientist",
    ],
    source: {
      label: "Clinical AI Transfer Assistant case study",
      href: "/projects/transfer-assistant",
    },
  },
];

export function notePath(note: Note): string {
  return `${series.path}/${note.slug}`;
}

export function noteLabel(note: Note): string {
  return `No. ${String(note.number).padStart(2, "0")}`;
}

/** Newest first. */
export function notesByDate(): Note[] {
  return [...notes].sort((a, b) => b.published.localeCompare(a.published));
}

export function getNote(slug: string): Note {
  const note = notes.find((n) => n.slug === slug);
  if (!note) throw new Error(`Unknown note: ${slug}`);
  return note;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Safe JSON-LD serialisation, per the Next.js JSON-LD guide. */
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
