import { notePath, notesByDate, series } from "@/lib/notes";
import { siteConfig } from "@/lib/site";

/**
 * /llms.txt: a plain-text map of the site for language models and AI search.
 * Format follows the llms.txt proposal (llmstxt.org). Built from lib/site.ts
 * and lib/notes.ts so it never drifts from the pages themselves.
 */
export const dynamic = "force-static";

export function GET() {
  const base = siteConfig.url;
  const notes = notesByDate()
    .map(
      (note) =>
        `- [${note.title}](${base}${notePath(note)}): ${note.summary}`,
    )
    .join("\n");

  const body = `# ${siteConfig.name}

> ${siteConfig.description}

Josh Homan is a registered nurse with 12 years of clinical experience in critical care and patient placement, working in clinical analytics and data science. All project data on this site is synthetic. Nothing here is validated for clinical use.

## Projects

- [Clinical AI Transfer Assistant](${base}/projects/transfer-assistant): Turns an unstructured transfer referral into a reviewable summary and a routing suggestion, with rule-based NLP, an interpretable decision tree, and a coordinator in the loop. Source: ${siteConfig.transferAssistantUrl}
- [Patient placement dashboard](${base}/projects/patient-placement): Compares transfer-center and emergency department admissions through volume, care mix, and length of stay, using 6,000 synthetic encounters. Descriptive analytics, no predictive model.
- [Data visualization](${base}/visualizations): Finished charts from The Homan Quant, each with its chart type and a note on how it was produced.

## ${series.name}

${series.description}

${notes}

## Contact

- Email: ${siteConfig.email}
- GitHub: ${siteConfig.githubUrl}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
