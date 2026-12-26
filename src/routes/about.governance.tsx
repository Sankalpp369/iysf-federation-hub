import { createFileRoute } from "@tanstack/react-router";
import { FileDown } from "lucide-react";
import { PageShell, PageHeader, Section } from "../components/page-shell";
import { IYSF } from "../components/site-chrome";
import statutesSource from "../data/iysf-statutes.txt?raw";

export const Route = createFileRoute("/about/governance")({
  head: () => ({
    meta: [
      { title: "Governance — How IYSF Is Structured" },
      {
        name: "description",
        content: "The International Yoga Sports Federation Statutes, revised June 8, 2013.",
      },
      { property: "og:title", content: "Governance — IYSF" },
      {
        property: "og:description",
        content: "The International Yoga Sports Federation Statutes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GovernancePage,
});

type StatuteSection = { title: string; paragraphs: string[] };

function cleanPdfText(text: string) {
  return text
    .replace(/\f/g, "\n")
    .replace(/\uFFFD/g, "•")
    .split(/\r?\n/)
    .filter((line) => !/^\s*\d+\s*$/.test(line))
    .filter((line) => !/^\s*IYSF Statutes\s+\d+\s*$/i.test(line))
    .join("\n");
}

function paragraphsFrom(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);
}

function getStatuteSections(source: string): StatuteSection[] {
  const cleaned = cleanPdfText(source);
  const preambleStart = cleaned.search(/(?:^|\n)\s*[\u00B7•]?\s*Preamble\s*\n/i);
  if (preambleStart < 0) return [];
  const body = cleaned.slice(preambleStart).replace(/^\s*[\u00B7•]?\s*Preamble\s*\n/i, "");
  const chapterPattern = /^\s*[\u00B7•]?\s*((?:I{1,3}|IV|V|VI{1,3}|VII|VIII))\.\s+(.+?)\s*$/gm;
  const chapters = [...body.matchAll(chapterPattern)];
  const sections: StatuteSection[] = [];
  const preambleEnd = chapters[0]?.index ?? body.length;
  sections.push({ title: "Preamble", paragraphs: paragraphsFrom(body.slice(0, preambleEnd)) });

  chapters.forEach((chapter, index) => {
    const start = (chapter.index ?? 0) + chapter[0].length;
    const end = chapters[index + 1]?.index ?? body.length;
    sections.push({
      title: `${chapter[1]}. ${chapter[2]}`,
      paragraphs: paragraphsFrom(body.slice(start, end)),
    });
  });
  return sections;
}

function GovernancePage() {
  const sections = getStatuteSections(statutesSource);

  return (
    <PageShell compact>
      <PageHeader
        compact
        kicker="About — Governance"
        title="How IYSF is structured"
        sub="The International Yoga Sports Federation Statutes, revised June 8, 2013."
      />

      <Section compact>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[720px] text-[15px] leading-relaxed md:text-base" style={{ color: IYSF.charcoal }}>
            The International Yoga Sports Federation ("IYSF") has been constituted on April 29, 2013, as a non-profit Association under Swiss law with its seat in Lausanne.
          </p>
          <a
            href="/documents/governance/IYSF_Statutes.pdf"
            download
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold"
            style={{ background: IYSF.orange, color: IYSF.charcoal }}
          >
            <FileDown size={16} aria-hidden="true" />
            Download statutes
          </a>
        </div>

        <div className="space-y-3">
          {sections.map((section, index) => (
            <details key={section.title} className="group rounded-[12px] border bg-white" style={{ borderColor: IYSF.blueLine }}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                <span style={{ color: IYSF.charcoal }}>{section.title}</span>
                <span className="text-xl leading-none text-[#4298D3] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <div className="space-y-3 border-t px-5 py-5 text-sm leading-relaxed md:text-[15px]" style={{ color: IYSF.charcoal, borderColor: IYSF.blueLine }}>
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={`${index}-${paragraphIndex}`}>{paragraph}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
