import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav, Footer, IYSF } from "../components/site-chrome";
import { SourceContent, DocumentSlot } from "../components/source-content";
import source from "../../content/academy/overview.md?raw";

export const Route = createFileRoute("/academy/")({
  head: () => ({ meta: [{ title: "IYSF Academy" }] }),
  component: AcademyOverview,
});

function AcademyOverview() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main>
        <header className="bg-[#FAFAFA]">
          <div className="mx-auto max-w-[1240px] px-5 py-12 md:px-8 md:py-16">
            <p
              className="text-[11px] font-bold uppercase tracking-[.2em]"
              style={{ color: IYSF.blue }}
            >
              Academy
            </p>
            <h1
              className="mt-3 text-4xl font-extrabold md:text-6xl"
              style={{ fontFamily: "var(--font-display)", color: IYSF.charcoal }}
            >
              IYSF Academy
            </h1>
          </div>
        </header>
        <section className="mx-auto max-w-[1100px] px-5 py-10 md:px-8 md:py-14">
          <SourceContent source={source} />
          <div className="mt-8 rounded-lg border border-dashed border-black/20 bg-[#FAFAFA] p-5 text-sm text-[#414042]">
            Image coming soon
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["Training", "/academy/training"],
              ["Judging", "/academy/judging"],
              ["Coaching", "/academy/coaching"],
            ].map(([label, to]) => (
              <Link
                key={to}
                to={to}
                className="rounded-lg border p-5 font-semibold"
                style={{ borderColor: IYSF.blueLine, color: IYSF.blue }}
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="mt-5">
            <DocumentSlot
              label="Academy document coming soon"
              path="/documents/academy/overview/academy-document.pdf"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
