import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Nav, Footer, IYSF } from "../components/site-chrome";
import results from "../data/results/16th-wcys-2025.json";
import replayLinks from "../../content/results/replay-url.txt?raw";

export const Route = createFileRoute("/results/16th-wcys-2025")({ component: MalaysianResults });

type Ranking = { rank: number; athleteName: string; country: string; score?: string | number };
type Division = { gender: string; ageGroup: string; event: string; rankings: Ranking[] };

function MalaysianResults() {
  const replayUrl = replayLinks.match(/Youth Categories:\s*(\S+)/)?.[1] ?? "#";
  const divisions = results.divisions as Division[];
  const [expanded, setExpanded] = useState<number[]>([]);
  const expandAll = () => setExpanded(divisions.map((_, index) => index));
  const collapseAll = () => setExpanded([]);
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
              Malaysia · April 5-6, 2025
            </p>
            <h1
              className="mt-3 text-4xl font-extrabold md:text-6xl"
              style={{ fontFamily: "var(--font-display)", color: IYSF.charcoal }}
            >
              {results.title}
            </h1>
          </div>
        </header>
        <section className="mx-auto max-w-[1100px] px-5 py-10 md:px-8 md:py-14">
          <h2
            className="text-2xl font-bold"
            style={{ fontFamily: "var(--font-display)", color: IYSF.charcoal }}
          >
            Winners by category
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={expandAll}
              disabled={!divisions.length}
              className="min-h-11 rounded-md border px-4 py-2 text-sm font-semibold disabled:opacity-50"
              style={{ borderColor: IYSF.blueLine, color: IYSF.blue }}
            >
              Expand all
            </button>
            <button
              type="button"
              onClick={collapseAll}
              disabled={!divisions.length}
              className="min-h-11 rounded-md border px-4 py-2 text-sm font-semibold disabled:opacity-50"
              style={{ borderColor: IYSF.blueLine, color: IYSF.blue }}
            >
              Collapse all
            </button>
          </div>
          {divisions.length ? (
            <div className="mt-5 space-y-4">
              {divisions.map((division, index) => {
                const podium = [1, 2, 3].map((rank) =>
                  division.rankings.find((row) => row.rank === rank),
                );
                return (
                  <article
                    key={`${division.gender}-${division.ageGroup}-${division.event}`}
                    className="rounded-xl border p-5"
                    style={{ borderColor: IYSF.blueLine }}
                  >
                    <h3 className="text-lg font-bold" style={{ color: IYSF.charcoal }}>
                      {division.gender} · {division.ageGroup} · {division.event}
                    </h3>
                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                      {podium.map((row, podiumIndex) => (
                        <div key={podiumIndex} className="rounded-md bg-[#FAFAFA] p-3">
                          <p
                            className="text-xs font-bold uppercase"
                            style={{ color: IYSF.magenta }}
                          >
                            {["Gold", "Silver", "Bronze"][podiumIndex]}
                          </p>
                          <p className="mt-1 font-semibold">
                            {row ? `${row.athleteName} · ${row.country}` : "—"}
                          </p>
                        </div>
                      ))}
                    </div>
                    <details
                      className="mt-4"
                      open={expanded.includes(index)}
                      onToggle={(event) =>
                        setExpanded((items) =>
                          event.currentTarget.open
                            ? [...new Set([...items, index])]
                            : items.filter((item) => item !== index),
                        )
                      }
                    >
                      <summary
                        className="cursor-pointer text-sm font-semibold underline"
                        style={{ color: IYSF.blue }}
                      >
                        View full results
                      </summary>
                      <div className="mt-3 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr>
                              <th>Rank</th>
                              <th>Athlete</th>
                              <th>Country</th>
                              <th>Score</th>
                            </tr>
                          </thead>
                          <tbody>
                            {division.rankings.map((row) => (
                              <tr key={`${row.rank}-${row.athleteName}`}>
                                <td>{row.rank}</td>
                                <td>{row.athleteName}</td>
                                <td>{row.country}</td>
                                <td>{row.score ?? ""}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </details>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="mt-4">Results content coming soon</p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/documents/results/16th-wcys-results.pdf"
              download
              className="rounded-md px-4 py-3 font-semibold text-white"
              style={{ background: IYSF.blue }}
            >
              Download original results
            </a>
            <a
              href={replayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border px-4 py-3 font-semibold"
              style={{ borderColor: IYSF.blue, color: IYSF.blue }}
            >
              Watch replay
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
