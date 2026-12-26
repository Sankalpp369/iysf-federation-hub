import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav, Footer, IYSF } from "../components/site-chrome";
import { DocumentSlot } from "../components/source-content";

export const Route = createFileRoute("/about/athletes")({
  head: () => ({ meta: [{ title: "Athletes — IYSF" }] }),
  component: AthletesPage,
});

function AthletesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main>
        <header className="bg-[#FAFAFA]">
          <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-8 md:py-16">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: IYSF.blue }}
            >
              Athletes
            </p>
            <h1
              className="mt-3 text-4xl font-extrabold md:text-6xl"
              style={{ fontFamily: "var(--font-display)", color: IYSF.charcoal }}
            >
              Athletes
            </h1>
          </div>
        </header>
        <section className="mx-auto max-w-[1100px] space-y-5 px-5 py-10 md:px-8 md:py-14">
          <h2 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            Inclusion as an IYSF Athlete
          </h2>
          <p>
            In order to compete as an IYSF Athlete at National and International events the
            applicant must fulfill the following requirements:
          </p>
          <p>
            ll IYSF athletes must be a member of their national federation if their country has one
            (complete list can be checked at this address:{" "}
            <Link to="/directory" className="underline" style={{ color: IYSF.blue }}>
              Directory
            </Link>
            )
          </p>
          <p>
            All Adult and Masters Athletes who compete at National and Regional events must complete
            a Rules Clinic with their National Federation or attend an online IYSF Rules Clinic (fee
            US $20 applicable)
          </p>
          <p>
            Athletes at International events who have not completed the online Rules clinic with
            IYSF, must attend a live Rules Clinic before the event starts
          </p>
          <p>
            For all Youth Divisions, the coach must attend a Rules Clinic either online or at an
            event in place of the Athlete
          </p>
          <p>
            For all competitions, the attendance of Athletes at a Rules Clinics will be checked at
            registration
          </p>
          <p>
            National Federations are responsible for registering their athletes on the IYSF website
            before the start of their regional and national competitions. The registration can be
            done by contacting IYSF via e-mail: info@iysf.org and paying the US$10 fee per Athlete
            which is valid for one year.
          </p>
          <p>
            This fee gives the Athlete access to all IYSF tools, the global athlete directory, the
            tabulation grid and online results. Athletes who do not have national federations must
            register on IYSF website as an Athlete and pay this fee directly.
          </p>
          <div className="rounded-xl border p-6" style={{ borderColor: IYSF.blueLine }}>
            <p
              className="text-xs font-bold uppercase tracking-[.18em]"
              style={{ color: IYSF.magenta }}
            >
              Posture Selection Assistant
            </p>
            <h2 className="mt-2 text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
              IYSF Pose Selection Assistant
            </h2>
            <p className="mt-3">
              You can test the power of your series with the 2019-2020 competition rules at the
              following address (public link). The higher percentage of difficulty, the higher score
              you can earn.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                className="rounded-md px-4 py-3 font-semibold text-white"
                style={{ background: IYSF.blue }}
                href="https://docs.google.com/spreadsheets/d/1pPjPC7i-l-ZD6B83r4GSv1qHzBbng31dFTF5PRU_GYI/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                Primary site
              </a>
              <a
                className="rounded-md border px-4 py-3 font-semibold"
                style={{ color: IYSF.blue }}
                href="https://docs.google.com/spreadsheets/d/1K-0sXWZLj6FthF34RCKGvmikEsGWz7AHuK9c6IYyNeU/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                Secondary site
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/rules" className="font-semibold underline" style={{ color: IYSF.blue }}>
              Rules
            </Link>
            <Link to="/directory" className="font-semibold underline" style={{ color: IYSF.blue }}>
              Directory
            </Link>
            <Link to="/events" className="font-semibold underline" style={{ color: IYSF.blue }}>
              Events
            </Link>
          </div>
          <DocumentSlot label="Rules PDF coming soon" path="/documents/athletes/rules.pdf" />
        </section>
      </main>
      <Footer />
    </div>
  );
}
