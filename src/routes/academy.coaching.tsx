import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Nav, Footer, IYSF } from "../components/site-chrome";
import { TrackHeader } from "../components/academy-shared";
import manualSource from "../data/iysf-coaching-manual.txt?raw";

export const Route = createFileRoute("/academy/coaching")({
  head: () => ({
    meta: [
      { title: "Coaching — IYSF Academy" },
      {
        name: "description",
        content:
          "Coaching curriculum and certification tiers for coaches supporting IYSF athletes.",
      },
      { property: "og:title", content: "Coaching — IYSF Academy" },
      {
        property: "og:description",
        content: "Curriculum and certification tiers for IYSF coaches.",
      },
    ],
  }),
  component: CoachingTrack,
});

const COLOR = "#DE007A";

function cleanPdfText(text: string) {
  return text
    .replace(/\f/g, "\n")
    .split(/\r?\n/)
    .filter((line) => !/^\s*IYSF Coaching Manual\s+\d+\s*$/i.test(line))
    .filter((line) => !/^\s*[3-9]\s*$/.test(line))
    .join("\n");
}

function getManualSections(source: string) {
  const text = cleanPdfText(source);
  const markers = [...text.matchAll(/^\s*0([1-7])\s*$/gm)].slice(0, 7);

  return markers.map((marker, index) => {
    const start = (marker.index ?? 0) + marker[0].length;
    const end = markers[index + 1]?.index ?? text.length;
    const sectionText = text.slice(start, end).trim();
    const firstParagraphEnd = sectionText.search(/\n\s*\n/);
    const heading = (firstParagraphEnd < 0 ? sectionText : sectionText.slice(0, firstParagraphEnd))
      .replace(/\s*\n\s*/g, " ")
      .trim();
    const body = firstParagraphEnd < 0 ? "" : sectionText.slice(firstParagraphEnd + 1);
    const paragraphs = body
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " ").trim())
      .filter(Boolean);

    return { number: marker[0].trim(), heading, paragraphs };
  });
}

function CoachingTrack() {
  const sections = getManualSections(manualSource);

  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <TrackHeader
        track="Coaching"
        color={COLOR}
        heading="Coaching"
        sub="Curriculum and certification tiers for coaches supporting IYSF athletes."
      />
      <main className="bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1240px] px-5 py-10 md:px-8 md:py-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p
              className="max-w-[720px] text-sm leading-relaxed md:text-base"
              style={{ color: IYSF.charcoal }}
            >
              IYSF Coaching Manual · Technical Committee
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/documents/academy/coaching/IYSF_Coaching_Manual_v2.pdf"
                download
                className="inline-flex min-h-11 items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold"
                style={{ background: COLOR, color: "#fff" }}
              >
                <Download size={15} aria-hidden="true" />
                Download coaching manual
              </a>
              <a
                href="/documents/academy/coaching/IYSF_Posture_Guidelines.pdf"
                download
                className="inline-flex min-h-11 items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-semibold"
                style={{ borderColor: COLOR, color: COLOR }}
              >
                <Download size={15} aria-hidden="true" />
                Download posture guidelines
              </a>
            </div>
          </div>

          <div className="space-y-3">
            {sections.map((section) => (
              <details
                key={section.number}
                className="group rounded-lg border border-black/10 bg-white"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                  <span>
                    <span className="mr-3 font-mono text-xs" style={{ color: COLOR }}>
                      {section.number}
                    </span>{" "}
                    {section.heading}
                  </span>
                  <span
                    className="text-xl leading-none transition-transform group-open:rotate-45"
                    style={{ color: COLOR }}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <div className="space-y-3 border-t border-black/10 px-5 py-5 text-sm leading-relaxed text-[#414042] md:text-[15px]">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={`${section.number}-${index}`}>{paragraph}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
          <section className="mt-12">
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <article className="rounded-lg border p-5">
                <h3 className="font-bold">International Coach – A-Level</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
                  <li>
                    must participate in the on-line IYSF coaching program and get certified by IYSF
                    only
                  </li>
                  <li>
                    existing World Yoga Champions qualify directly for A-level certification
                    (coaching program for free, pls reach out to IYSF for the further information)
                  </li>
                  <li>
                    everyone else must be trained and certified by IYSF (NF recommendation for A
                    level certification is needed)
                  </li>
                  <li>50 USD membership for 2 years is included in the price of the training</li>
                  <li>
                    IYSF will promote A level coaches to coach on an international level and
                    recommend them to help NF with running their National B level training
                    certification
                  </li>
                  <li>
                    each NF must have at least one A- level coach who serves as the communication
                    channel between national and international coaching compliant with IYSF rules,
                    this coach should be a NF Head Coach
                  </li>
                  <li>becoming an official IYSF ambassadors of yoga sport</li>
                  <li>must be listed on IYSF website</li>
                </ul>
              </article>
              <article className="rounded-lg border p-5">
                <h3 className="font-bold">National coaches – B Level</h3>
                <p className="mt-2 text-sm">
                  trained and certified by National federation (compliant with IYSF rules)
                </p>
                <p className="mt-2 text-sm">coaching on national level</p>
              </article>
              <article className="rounded-lg border p-5">
                <h3 className="font-bold">Local/regional coaches – C level</h3>
                <p className="mt-2 text-sm">
                  trained and certified by national federation (compliant with IYSF rules)
                </p>
                <p className="mt-2 text-sm">coaching on regional and local level</p>
              </article>
            </div>
            <p className="mt-4 text-sm">
              <strong>For all A,B,C coaches</strong> — coaches cannot be IYSF judges
            </p>
            <h2
              className="mt-10 text-2xl font-extrabold"
              style={{ color: IYSF.charcoal, fontFamily: "var(--font-display)" }}
            >
              International (A-Level) coach profiles
            </h2>
            <article className="mt-4 rounded-lg border p-5">
              <h3 className="font-bold">Kim Tang (Head Coach)</h3>
              <p className="mt-2 text-sm">Coach photo coming soon</p>
              <details className="mt-2">
                <summary
                  className="cursor-pointer text-sm font-semibold underline"
                  style={{ color: IYSF.blue }}
                >
                  Read more
                </summary>
                <p className="mt-3 text-sm">Profile content coming soon</p>
              </details>
            </article>
            <p className="mt-3 text-sm">Additional coach profile content coming soon</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
