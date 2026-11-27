import { notePath, notesByDate, series } from "@/lib/notes";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

function escape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const base = siteConfig.url;
  const items = notesByDate()
    .map((note) => {
      const link = `${base}${notePath(note)}`;
      return `    <item>
      <title>${escape(note.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${new Date(`${note.published}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escape(note.summary)}</description>
${note.keywords.map((k) => `      <category>${escape(k)}</category>`).join("\n")}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${series.name} by ${siteConfig.name}`)}</title>
    <link>${base}${series.path}</link>
    <atom:link href="${base}${series.path}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${escape(series.description)}</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
