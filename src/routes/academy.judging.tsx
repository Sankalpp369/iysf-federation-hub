import { createFileRoute } from "@tanstack/react-router";
import { Nav, Footer, IYSF } from "../components/site-chrome";
import { SourceContent, DocumentSlot } from "../components/source-content";
import source from "../../content/academy/judging.md?raw";

export const Route = createFileRoute("/academy/judging")({ component: JudgingTrack });

function JudgingTrack() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main>
        <header className="bg-[#FAFAFA]">
          <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-8 md:py-16">
            <p
              className="text-[11px] font-bold uppercase tracking-[.2em]"
              style={{ color: IYSF.blue }}
            >
              Education · Judging
            </p>
            <h1
              className="mt-3 text-4xl font-extrabold md:text-6xl"
              style={{ fontFamily: "var(--font-display)", color: IYSF.charcoal }}
            >
              Judging
            </h1>
          </div>
        </header>
        <section className="mx-auto max-w-[1100px] space-y-6 px-5 py-10 md:px-8 md:py-14">
          <SourceContent source={source} />
          <DocumentSlot
            label="Judging document coming soon"
            path="/documents/academy/judging/judging-document.pdf"
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
