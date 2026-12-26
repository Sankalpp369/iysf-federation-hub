import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Globe2, Trophy, GraduationCap } from "lucide-react";
import { Nav, Footer, IYSF } from "../components/site-chrome";
import { Reveal } from "../components/history-motion";
import heroChampionship from "../assets/hero-championship.jpg";
import { listPublishedPosts } from "@/lib/cms.functions";
import { fmtDate } from "../components/news-article";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { safeHref, safeImageSrc } from "@/lib/blocks";
import { WORLD_CHAMPIONSHIP_2026 } from "@/data/iysf";
import aboutCompetition from "../assets/about-competition.jpg";
import aboutSport from "../assets/about-sport.jpg";
import aboutChampions from "../assets/about-champions.jpg";
import aboutGovernance from "../assets/about-governance.jpg";
import delegation1 from "../assets/delegation-1.jpg";
import delegation2 from "../assets/delegation-2.jpg";
import delegation3 from "../assets/delegation-3.jpg";
import event1 from "../assets/event-1.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  loader: async () => {
    try {
      const res = (await Promise.race([
        listPublishedPosts({ data: { limit: 5, offset: 0 } }),
        new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 2000)),
      ])) as { posts?: any[] };
      return { news: res?.posts ?? [] };
    } catch {
      return { news: [] };
    }
  },
  head: () => ({
    meta: [
      { title: "IYSF — International Yoga Sports Federation" },
      {
        name: "description",
        content:
          "IYSF is the global governing body for Yogasana sport: 64 member federations, world championships, judge certification, working toward wider international recognition for Yogasana as a sport.",
      },
      { property: "og:title", content: "IYSF — International Yoga Sports Federation" },
      {
        property: "og:description",
        content: "64 member federations. Is yours one of them? Join the global governing body for Yogasana sport.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", href: heroChampionship },
    ],
  }),
});

const CARD: React.CSSProperties = {
  background: "#fff",
  border: `1px solid ${IYSF.blueLine}`,
  borderRadius: 14,
  boxShadow: IYSF.blueShadow,
};

const H2 = (extra?: React.CSSProperties): React.CSSProperties => ({
  fontFamily: "var(--font-display)",
  fontWeight: 800,
  color: IYSF.charcoal,
  letterSpacing: "-0.02em",
  ...extra,
});

function Hero({ settings }: { settings?: any }) {
  const heroImage = safeImageSrc(settings?.hero_image_url ?? "") ?? heroChampionship;
  const buttonUrl = safeHref(settings?.button_url ?? "") ?? "/join-us";
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden lg:min-h-0" style={{ background: IYSF.charcoal }}>
      {/* Responsive hero image: object-cover, top-center positioning so athletes remain visible across mobile/landscape */}
      <img
        src={heroImage}
        width={1280}
        height={646}
        fetchPriority="high"
        decoding="async"
        alt={`${WORLD_CHAMPIONSHIP_2026.name} — ${WORLD_CHAMPIONSHIP_2026.location}, ${WORLD_CHAMPIONSHIP_2026.countryName}, ${WORLD_CHAMPIONSHIP_2026.date}`}
        className="block aspect-[1280/646] w-full bg-white object-cover object-top max-h-[50svh] sm:max-h-[60svh] md:max-h-[72svh] md:object-center"
      />
      {/* Gradient overlay for text contrast */}
      <div style={{ background: `linear-gradient(180deg, rgba(43,42,44,0) 0%, ${IYSF.charcoal} 100%)`, position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden="true" />
      <div className="flex flex-1 flex-col lg:flex-none" style={{ background: `linear-gradient(180deg, #2b2a2c 0%, ${IYSF.charcoal} 100%)` }}>
        <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-4 py-8 sm:px-5 sm:py-10 md:px-8 md:py-14 lg:flex-none lg:justify-start">
          <h1
            id="hero-title"
            className="text-[clamp(2rem,9vw,3rem)] font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-7xl"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}
          >
            {settings?.headline || "A practice, judged as a sport."}
          </h1>
          <p className="mt-3 max-w-[560px] text-base font-medium text-white/90 md:text-xl">
            64 member federations. Is yours one of them?
          </p>
          {/* CTAs: stacked full-width on mobile, inline from sm up */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={buttonUrl}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[12px] px-5 py-3 text-base font-bold motion-safe:transition-transform hover:-translate-y-0.5 motion-reduce:transform-none sm:w-auto sm:justify-start"
              style={{ background: IYSF.orange, color: "#3A2400" }}
            >
              {settings?.button_text || "Join a federation"}
            </a>
            <Link
              to="/results"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[12px] border-2 border-white px-5 py-[10px] text-base font-bold text-white motion-safe:transition-colors hover:bg-white/10 sm:w-auto"
            >
              See results
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeLetter() {
  return (
    <section aria-label="Letter" className="flex min-h-[60svh] items-center bg-white">
      <div className="mx-auto grid w-full max-w-[1100px] gap-8 border-l-4 px-5 py-12 md:grid-cols-[minmax(0,1fr)_220px] md:items-center md:px-8 md:py-16" style={{ borderColor: IYSF.magenta }}>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[.2em]" style={{ color: IYSF.magenta }}>Letter</p>
          <p className="mt-5 max-w-3xl text-[24px] font-semibold leading-relaxed md:text-[32px]" style={{ fontFamily: "var(--font-display)", color: IYSF.charcoal }}>Letter content coming soon</p>
          <p className="mt-6 text-sm text-[#414042]/75">Signer name and role coming soon</p>
        </div>
        <div className="flex aspect-square max-w-[180px] items-center justify-center rounded-full border border-dashed border-black/20 bg-[#FAFAFA] text-center text-xs text-[#414042]/70">Photo coming soon</div>
      </div>
    </section>
  );
}

function MissionStrip({ text }: { text?: string }) {
  return (
    <section className="bg-white" style={{ borderBottom: `1px solid ${IYSF.blueLine}` }}>
      <div className="mx-auto max-w-[1100px] px-4 py-10 text-center sm:px-5 md:px-8 md:py-12">
        <p
          className="text-[18px] leading-snug sm:text-[22px] md:text-[26px]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: IYSF.charcoal }}
        >
          {text || "IYSF exists to govern Yogasana as a measured sport — one rulebook, one scoring standard, and one competitive pathway for every national federation."}
        </p>
      </div>
    </section>
  );
}

function StatStrip() {
  const stats = [
    "Founded 2013",
    "64 member federations",
    "48 countries represented",
    "16 championships held",
  ];
  return (
    <section style={{ background: IYSF.blue }}>
      <div className="mx-auto grid max-w-[1320px] grid-cols-2 px-4 sm:px-5 md:grid-cols-4 md:px-8">
        {stats.map((s, i) => (
          <Reveal
            key={s}
            delay={i * 90}
            className={`flex min-h-16 min-w-0 items-center justify-center px-3 py-4 text-center text-[11px] font-bold uppercase leading-snug tracking-[0.06em] text-white sm:min-h-20 sm:py-5 sm:text-xs sm:tracking-[0.12em] md:min-h-[unset] md:py-6 md:text-sm md:tracking-[0.14em] ${
              i % 2 === 1 ? "border-l border-white/25" : ""
            } ${
              i >= 2 ? "border-t border-white/20 md:border-t-0" : ""
            } ${
              i > 0 ? "md:border-l md:border-white/25" : "md:border-l-0"
            }`}
          >
            <span className="block">{s}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AboutPreview() {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto grid max-w-[1320px] items-center gap-6 px-4 py-8 sm:px-5 sm:py-10 md:grid-cols-2 md:px-8 md:py-16 lg:gap-12">
        <Reveal>
          <div>
            <h2 className="text-[28px] sm:text-[36px] md:text-[44px]" style={H2()}>
              About the federation
            </h2>
            <p className="mt-4 text-base leading-relaxed md:text-[17px]" style={{ color: "rgba(65,64,66,0.78)" }}>
              IYSF was founded in 2013 to give competitive Yogasana the same footing as any other
              judged sport: written rules, certified officials, and results that hold up to
              scrutiny. From a single international championship, the federation now oversees
              national qualifiers, continental rounds and a world final each season.
            </p>
            <p className="mt-4 text-base leading-relaxed md:text-[17px]" style={{ color: "rgba(65,64,66,0.78)" }}>
              The federation is working toward wider international recognition for Yogasana
              as a sport.
            </p>
            <Link
              to="/about/history"
              className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold"
              style={{ color: IYSF.magenta }}
            >
              Learn more <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={100}>
          {/* 2-column image grid with consistent aspect ratio, lazy loading, and explicit dimensions */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { src: aboutCompetition, alt: "Athlete mid-routine at an IYSF championship" },
              { src: aboutSport, alt: "Judges scoring a competition round" },
              { src: aboutChampions, alt: "Medal ceremony at a world championship" },
              { src: aboutGovernance, alt: "Federation officials in session" },
            ].map((c) => (
              <figure key={c.src} className="min-w-0">
                <img
                  src={c.src}
                  alt={c.alt}
                  loading="lazy"
                  decoding="async"
                  width={900}
                  height={675}
                  className="aspect-[4/3] h-auto w-full rounded-[12px] object-cover"
                  style={{ border: `1px solid ${IYSF.blueLine}` }}
                />
                <figcaption className="mt-1.5 text-xs leading-snug" style={{ color: IYSF.charcoal }}>{c.alt}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MembershipCta() {
  return (
    <section style={{ background: IYSF.orange }}>
      <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:px-5 md:flex-row md:items-center md:px-8 md:py-8 md:text-left">
        <div>
          <h2 className="max-w-[720px] text-[21px] leading-tight sm:text-[26px] md:text-[30px]" style={H2({ color: "#3A2400" })}>
            Bring Your Federation Into IYSF
          </h2>
          <p className="mt-1 max-w-[560px] text-sm leading-snug" style={{ color: "#3A2400" }}>
            Membership gives your athletes a graded route to continental and world competition,
            and your officials the certification to run it.
          </p>
        </div>
        <Link
          to="/join-us"
          className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center rounded-[12px] px-7 py-4 text-base font-bold text-white motion-safe:transition-transform hover:-translate-y-0.5 motion-reduce:transform-none sm:w-auto"
          style={{ background: "#414042" }}
        >
          Join us
        </Link>
      </div>
    </section>
  );
}

function WhyJoin() {
  const benefits = [
    {
      Icon: Globe2,
      title: "Global recognition",
      desc: "Your national federation joins the international body governing Yogasana as a sport.",
    },
    {
      Icon: Trophy,
      title: "Compete internationally",
      desc: "Send athletes to world and continental championships.",
    },
    {
      Icon: GraduationCap,
      title: "Access training & certification",
      desc: "IYSF Academy judge and coach certification for your federation's staff.",
    },
  ];
  const strip = [
    { src: delegation1, alt: "National delegation at an IYSF championship opening ceremony" },
    { src: delegation2, alt: "Flags of member federations inside the championship arena" },
    { src: delegation3, alt: "Federation officials at an international championship" },
    { src: event1, alt: "Championship arena during competition" },
  ];
  return (
    <section style={{ background: IYSF.blueWash }}>
      <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-5 sm:py-10 md:px-8 md:py-16">
        <Reveal>
          <h2 className="text-[28px] sm:text-[36px] md:text-[44px]" style={H2()}>
            Why join IYSF
          </h2>
        </Reveal>
        {/* Single column on mobile, 3 cols from md */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-3 md:gap-6">
          {benefits.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 90}>
              <div className="h-full p-5 sm:p-7" style={CARD}>
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] sm:h-12 sm:w-12"
                  style={{ background: "rgba(66,152,211,0.12)" }}
                >
                  <Icon size={22} color={IYSF.blue} aria-hidden="true" />
                </span>
                <h3
                  className="mt-4 text-base font-bold leading-tight sm:mt-5 sm:text-[19px]"
                  style={{ color: IYSF.charcoal, fontFamily: "var(--font-display)" }}
                >
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "rgba(65,64,66,0.72)" }}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          {/* Horizontal snap-scroll on mobile; 2-col grid on sm; 4-col on md */}
          <div className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible md:grid-cols-4">
            {strip.map((s) => (
              <figure key={s.src} className="w-[78vw] max-w-[280px] shrink-0 snap-start sm:w-auto">
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  decoding="async"
                  width={720}
                  height={540}
                  className="aspect-[4/3] h-auto w-full rounded-[12px] object-cover"
                  style={{ border: `1px solid ${IYSF.blueLine}` }}
                />
                <figcaption className="mt-1.5 text-xs leading-snug" style={{ color: IYSF.charcoal }}>{s.alt}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-center text-sm font-medium" style={{ color: "rgba(65,64,66,0.72)" }}>
            Delegations from member federations at past IYSF championships.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function News() {
  const { news } = Route.useLoaderData();
  return (
    <section id="news" className="bg-white">
      <div className="mx-auto max-w-[1320px] px-4 pb-8 pt-8 sm:px-5 sm:pb-10 sm:pt-10 md:px-8 md:pb-16 md:pt-12">
        <Reveal>
          <h2 className="text-[28px] sm:text-[36px] md:text-[44px]" style={H2()}>
            News
          </h2>
        </Reveal>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {news.length === 0 && <li className="py-4 text-sm">No news published yet.</li>}
          {news.map((n) => (
            <li key={n.id} className="min-w-0 overflow-hidden rounded-xl border" style={{ borderColor: IYSF.blueLine }}>
              <Link
                to="/news/$slug"
                params={{ slug: n.slug }}
                className="group block h-full"
              >
                <img
                  src={safeImageSrc(n.cover_image_url ?? "") ?? heroChampionship}
                  alt={n.cover_alt?.trim() || n.title}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <span className="flex min-h-[88px] flex-col p-3">
                  <time dateTime={n.published_at ?? undefined} className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: IYSF.blue, fontFamily: "var(--font-sans)" }}>
                    {fmtDate(n.published_at)}
                  </time>
                  <span className="mt-1 flex items-start justify-between gap-2 text-[15px] font-bold leading-snug group-hover:underline md:text-base" style={{ color: IYSF.charcoal, fontFamily: "var(--font-display)" }}>
                    <span className="min-w-0 break-words">{n.title}</span>
                    <ArrowRight size={16} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: IYSF.magenta }} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/news" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline" style={{ color: IYSF.magenta }}>
          View all news <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function Index() {
  const { data: homeSettings } = useQuery({ queryKey: ["homepage-settings"], queryFn: async () => {
    const { data, error } = await (supabase as any).from("cms_homepage").select("*").eq("id", true).maybeSingle();
    if (error) throw error; return data;
  } });
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);
  const sectionMap: Record<string, React.ReactNode> = {
    mission: <MissionStrip text={homeSettings?.intro_text} />,
    stats: <StatStrip />,
    about: <AboutPreview />,
    why: <WhyJoin />,
    news: <News />,
    membership: <MembershipCta />,
  };
  const sectionOrder = Array.isArray(homeSettings?.sections) && homeSettings.sections.length
    ? homeSettings.sections.filter((name: unknown): name is string => typeof name === "string" && name in sectionMap)
    : ["mission", "stats", "about", "why", "news", "membership"];
  return (
    <div style={{ fontFamily: "var(--font-sans)", color: IYSF.charcoal, background: "#fff" }}>
      <Nav />
      <main>
        <Hero settings={homeSettings} />
      <HomeLetter />
        {sectionOrder.map((name: string, index: number) => <div key={`${name}-${index}`}>{sectionMap[name]}</div>)}
      </main>
      <Footer />
    </div>
  );
}
