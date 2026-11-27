import type { Metadata } from "next";
import Link from "next/link";
import { AbstentionScorer } from "@/components/AbstentionScorer";
import {
  formatDate,
  getNote,
  jsonLd,
  noteLabel,
  notePath,
  series,
} from "@/lib/notes";
import { siteConfig } from "@/lib/site";

const note = getNote("scoring-a-model-that-abstains");
const path = notePath(note);

export const metadata: Metadata = {
  title: note.title,
  description: note.description,
  keywords: note.keywords,
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    title: note.title,
    description: note.description,
    url: path,
    publishedTime: note.published,
    authors: [siteConfig.name],
    tags: note.keywords,
  },
  twitter: {
    card: "summary_large_image",
    title: note.title,
    description: note.description,
  },
};

const url = `${siteConfig.url}${path}`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: note.title,
      description: note.description,
      abstract: note.summary,
      datePublished: note.published,
      dateModified: note.published,
      url,
      mainEntityOfPage: url,
      inLanguage: "en-US",
      keywords: note.keywords.join(", "),
      timeRequired: `PT${note.readingMinutes}M`,
      isAccessibleForFree: true,
      position: note.number,
      author: {
        "@type": "Person",
        name: siteConfig.name,
        url: siteConfig.url,
        jobTitle: "Registered Nurse, Clinical Analytics & Data Science",
      },
      isPartOf: {
        "@type": "CreativeWorkSeries",
        name: series.name,
        url: `${siteConfig.url}${series.path}`,
      },
      isBasedOn: `${siteConfig.url}${note.source.href}`,
      citation: siteConfig.transferAssistantUrl,
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: note.title,
          acceptedAnswer: { "@type": "Answer", text: note.summary },
        },
      ],
    },
  ],
};

const prose = "mt-5 text-base leading-relaxed text-ink-muted";

export default function Note01() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-20 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />

      <Link
        href={series.path}
        className="text-sm font-medium text-accent-ink underline decoration-accent decoration-2 underline-offset-4"
      >
        ← {series.name}
      </Link>

      <article className="mt-10">
        <header>
          <p className="numeral text-xs uppercase tracking-[0.22em] text-ink-subtle">
            {series.name} · {noteLabel(note)} ·{" "}
            <time dateTime={note.published}>{formatDate(note.published)}</time> ·{" "}
            {note.readingMinutes} min
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {note.title}
          </h1>
        </header>

        <section
          aria-label="Short answer"
          className="mt-8 border-l-2 border-accent pl-4 text-base leading-relaxed text-ink"
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent-ink">
            Short answer
          </p>
          <p className="mt-2">
            Look at how often it is wrong when it does answer, not only at
            accuracy. On 250 test referrals my routing rules scored 73.2% and a
            decision tree scored 97.6%. The rules declined 67 referrals and
            were right on all 183 they answered. The tree never declined and
            got 6 wrong.
          </p>
        </section>

        <p className={prose}>
          A transfer referral almost always arrives missing something. When my
          prototype&apos;s routing rules don&apos;t have enough to go on, they
          decline to suggest a unit and hand the referral back to the
          coordinator. The decision tree never declines. It always picks a unit.
        </p>

        <AbstentionScorer />

        <p className={prose}>
          Standard accuracy treats a declined referral as a miss, which makes
          the rules look like the weaker tool. Change the lens and the picture
          flips. Every route the rules suggested was correct, and they produced
          no ICU false positives. The tree&apos;s extra coverage is exactly
          where its six errors live.
        </p>

        <p className={prose}>
          After twelve years in critical care and patient placement, I know
          which mistake I&apos;d rather get at 3 a.m. A declined suggestion
          sends a nurse back to the note. A confident wrong route can send a
          patient toward the wrong bed. That&apos;s why the app runs both
          approaches side by side and says so when they disagree, instead of
          letting the higher accuracy number win.
        </p>

        <p className="mt-8 rounded-sm bg-surface px-4 py-3 text-sm leading-relaxed text-ink-muted">
          Synthetic data, a development benchmark, and no real patients. This
          shows a scoring problem, not clinical safety. The full results,
          confusion matrices, and limitations are in the{" "}
          <Link
            href={note.source.href}
            className="font-medium text-accent-ink underline decoration-accent decoration-2 underline-offset-4"
          >
            case study
          </Link>{" "}
          and the{" "}
          <a
            href={siteConfig.transferAssistantUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent-ink underline decoration-accent decoration-2 underline-offset-4"
          >
            source repository
          </a>
          .
        </p>
      </article>

      <hr className="my-14 border-line" />

      <footer className="text-sm text-ink-muted">
        <p>
          {series.name} is a short, numbered series. Each note takes one idea
          from a project on this site and makes it hands-on.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          <Link
            href={series.path}
            className="font-medium text-accent-ink underline decoration-accent decoration-2 underline-offset-4"
          >
            All notes
          </Link>
          <a
            href={`${series.path}/feed.xml`}
            className="font-medium text-accent-ink underline decoration-accent decoration-2 underline-offset-4"
          >
            RSS feed
          </a>
          <Link
            href="/"
            className="font-medium text-accent-ink underline decoration-accent decoration-2 underline-offset-4"
          >
            Portfolio
          </Link>
        </p>
      </footer>
    </main>
  );
}
