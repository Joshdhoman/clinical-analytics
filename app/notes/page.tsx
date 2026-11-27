import type { Metadata } from "next";
import Link from "next/link";
import {
  formatDate,
  jsonLd,
  noteLabel,
  notePath,
  notesByDate,
  series,
} from "@/lib/notes";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: series.name,
  description: series.description,
  alternates: {
    canonical: series.path,
    types: { "application/rss+xml": `${series.path}/feed.xml` },
  },
};

export default function NotesIndex() {
  const list = notesByDate();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWorkSeries",
    name: series.name,
    description: series.description,
    url: `${siteConfig.url}${series.path}`,
    author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    hasPart: list.map((note) => ({
      "@type": "BlogPosting",
      headline: note.title,
      url: `${siteConfig.url}${notePath(note)}`,
      datePublished: note.published,
      position: note.number,
    })),
  };

  return (
    <main className="mx-auto w-full max-w-content px-6 py-20 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />

      <Link
        href="/"
        className="text-sm font-medium text-accent-ink underline decoration-accent decoration-2 underline-offset-4"
      >
        ← Josh Homan
      </Link>

      <header className="mt-10">
        <p className="numeral text-xs uppercase tracking-[0.22em] text-ink-subtle">
          Series · {list.length} {list.length === 1 ? "note" : "notes"}
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {series.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
          {series.description}
        </p>
        <p className="mt-4 text-sm">
          <a
            href={`${series.path}/feed.xml`}
            className="font-medium text-accent-ink underline decoration-accent decoration-2 underline-offset-4"
          >
            Follow by RSS
          </a>
        </p>
      </header>

      <ol className="mt-14 max-w-2xl">
        {list.map((note) => (
          <li key={note.slug} className="border-t border-line py-6">
            <p className="numeral text-xs uppercase tracking-[0.22em] text-ink-subtle">
              {noteLabel(note)} ·{" "}
              <time dateTime={note.published}>{formatDate(note.published)}</time>
            </p>
            <h2 className="mt-2 text-xl font-medium text-ink">
              <Link href={notePath(note)} className="hover:text-accent-ink">
                {note.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {note.description}
            </p>
          </li>
        ))}
      </ol>
    </main>
  );
}
