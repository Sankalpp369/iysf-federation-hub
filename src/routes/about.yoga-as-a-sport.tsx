import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav, Footer, IYSF } from "../components/site-chrome";
import yogaSource from "../../content/about/yoga-as-a-sport.md?raw";
import aboutSource from "../../content/about/about.md?raw";

export const Route = createFileRoute("/about/yoga-as-a-sport")({ component: YogaSportPage });

function SourceSections({ source, prefix }: { source: string; prefix: string }) {
  const lines = source.split(/\r?\n/);
  const blocks: Array<{ type: "heading" | "p" | "li"; level?: number; text: string }> = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const heading = trimmed.match(/^(#{1,3})\s+(.*)$/);
    if (heading) blocks.push({ type: "heading", level: heading[1].length, text: heading[2] });
    else if (/^\d+\.\s/.test(trimmed))
      blocks.push({ type: "li", text: trimmed.replace(/^\d+\.\s/, "") });
    else if (/^-\s/.test(trimmed)) blocks.push({ type: "li", text: trimmed.slice(2) });
    else blocks.push({ type: "p", text: trimmed });
  }
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        const key = `${prefix}-${index}`;
        if (block.type === "heading")
          return block.level === 1 ? (
            <h2
              key={key}
              className="text-3xl font-extrabold md:text-4xl"
              style={{ fontFamily: "var(--font-display)", color: IYSF.charcoal }}
            >
              {block.text}
            </h2>
          ) : (
            <h3
              key={key}
              className="pt-4 text-2xl font-bold"
              style={{ fontFamily: "var(--font-display)", color: IYSF.charcoal }}
            >
              {block.text}
            </h3>
          );
        if (block.type === "li")
          return (
            <p key={key} className="ml-5 list-item list-disc leading-relaxed">
              {block.text}
            </p>
          );
        return (
          <p key={key} className="max-w-[680px] leading-[1.85] text-[#414042]">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}

function YogaSportPage() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main>
        <header className="bg-[#FAFAFA]">
          <div className="mx-auto max-w-[1240px] px-5 py-12 md:px-8 md:py-16">
            <p
              className="text-[11px] font-semibold uppercase tracking-[.22em]"
              style={{ color: IYSF.magenta }}
            >
              Yoga as a sport?
            </p>
            <h1
              className="mt-3 text-4xl font-extrabold md:text-6xl"
              style={{ fontFamily: "var(--font-display)", color: IYSF.charcoal }}
            >
              Yoga as a sport?
            </h1>
          </div>
        </header>
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-10 md:grid-cols-[180px_minmax(0,680px)] md:px-8 md:py-14">
          <aside className="self-start md:sticky md:top-28">
            <nav aria-label="Section index" className="flex flex-wrap gap-3 text-sm md:flex-col">
              <a href="#yoga-as-a-sport" className="underline">
                Yoga as a sport?
              </a>
              <a href="#about-iysf" className="underline">
                about
              </a>
            </nav>
          </aside>
          <article id="yoga-as-a-sport" className="space-y-14">
            <SourceSections source={yogaSource} prefix="sport" />
            <section id="about-iysf" className="border-t border-black/10 pt-10">
              <div className="mb-8 rounded-lg border border-dashed border-black/20 bg-[#FAFAFA] p-5 text-sm text-[#414042]">
                Image coming soon
              </div>
              <SourceSections source={aboutSource} prefix="about" />
              <div className="mt-8 rounded-lg border border-dashed border-black/20 bg-[#FAFAFA] p-5 text-sm text-[#414042]">
                Image coming soon
              </div>
            </section>
          </article>
        </div>
        <section className="bg-[#FAFAFA]">
          <div className="mx-auto flex max-w-[1240px] flex-wrap gap-3 px-5 py-10 md:px-8">
            <Link
              to="/events"
              className="rounded-md px-5 py-3 font-semibold text-white"
              style={{ background: IYSF.blue }}
            >
              Events
            </Link>
            <Link
              to="/join-us"
              className="rounded-md px-5 py-3 font-semibold"
              style={{ background: IYSF.orange, color: IYSF.charcoal }}
            >
              Join us
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
