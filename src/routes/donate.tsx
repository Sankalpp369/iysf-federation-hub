import { createFileRoute } from "@tanstack/react-router";
import { Nav, Footer, IYSF, DONATE_URL } from "../components/site-chrome";

export const Route = createFileRoute("/donate")({
  component: DonatePage,
  head: () => ({ meta: [{ title: "Donate — IYSF" }] }),
});

function DonatePage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Nav />
      <main className="mx-auto max-w-[900px] px-5 py-16 text-center md:px-8 md:py-24">
        <p
          className="text-[11px] font-bold uppercase tracking-[.2em]"
          style={{ color: IYSF.magenta }}
        >
          Donate
        </p>
        <h1
          className="mt-4 text-4xl font-extrabold md:text-6xl"
          style={{ fontFamily: "var(--font-display)", color: IYSF.charcoal }}
        >
          Donate to IYSF
        </h1>
        <a
          href={DONATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-12 items-center rounded-md px-6 py-3 font-bold text-white"
          style={{ background: IYSF.magenta }}
        >
          Donate
        </a>
      </main>
      <Footer />
    </div>
  );
}
