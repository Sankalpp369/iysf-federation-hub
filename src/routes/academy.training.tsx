import { createFileRoute } from "@tanstack/react-router";
import { Nav, Footer, IYSF } from "../components/site-chrome";
import { SourceContent, DocumentSlot } from "../components/source-content";
import source from "../../content/academy/training.md?raw";

export const Route = createFileRoute("/academy/training")({ component: TrainingPage });

function TrainingPage() {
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
              Education · Training
            </p>
            <h1
              className="mt-3 text-4xl font-extrabold md:text-6xl"
              style={{ fontFamily: "var(--font-display)", color: IYSF.charcoal }}
            >
              Training
            </h1>
          </div>
        </header>
        <section className="mx-auto max-w-[1100px] space-y-6 px-5 py-10 md:px-8 md:py-14">
          <SourceContent source={source} />
          <a
            href="https://iysf.learnworlds.com/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-md px-4 py-3 text-sm font-semibold text-white"
            style={{ background: IYSF.blue }}
          >
            Contact us
          </a>
          <DocumentSlot
            label="Coaching manual"
            path="/documents/academy/coaching/IYSF_Coaching_Manual_v2.pdf"
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
