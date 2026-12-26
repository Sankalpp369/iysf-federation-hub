import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { IYSF } from "./site-chrome";

export function SourceContent({ source }: { source: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) {
      blocks.push(
        <ul key={`list-${blocks.length}`} className="list-disc space-y-2 pl-5">
          {list.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };
  for (const [index, line] of source.split(/\r?\n/).entries()) {
    const text = line.trim();
    if (!text) {
      flush();
      continue;
    }
    const heading = text.match(/^(#{1,3})\s+(.+)$/);
    const item = text.match(/^(?:\d+\.\s+|-\s+)(.+)$/);
    if (heading) {
      flush();
      blocks.push(
        heading[1].length === 1 ? (
          <h2
            key={index}
            className="text-2xl font-extrabold"
            style={{ color: IYSF.charcoal, fontFamily: "var(--font-display)" }}
          >
            {heading[2]}
          </h2>
        ) : (
          <h3
            key={index}
            className="pt-2 text-xl font-bold"
            style={{ color: IYSF.charcoal, fontFamily: "var(--font-display)" }}
          >
            {heading[2]}
          </h3>
        ),
      );
    } else if (item) list.push(item[1]);
    else if (text === "You can learn more about upcoming weekend camps here.") {
      flush();
      blocks.push(
        <p key={index}>
          You can learn more about upcoming weekend camps{" "}
          <Link to="/events" className="font-semibold underline" style={{ color: IYSF.blue }}>
            here
          </Link>
          .
        </p>,
      );
    } else if (
      text.startsWith(
        "Click here to see the Judges’ training and certification for national Federations.",
      )
    ) {
      flush();
      blocks.push(
        <p key={index}>
          <a
            href="https://iysf.learnworlds.com/path-player?courseid=iysf-rules-clinics-2021-postures-guideline&unit=60cb301ef0302367cd01816cUnit"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
            style={{ color: IYSF.blue }}
          >
            Click here to
          </a>{" "}
          see the Judges’ training and certification for national Federations.
        </p>,
      );
    } else if (text.startsWith("Register Here for the Athletes Sessions: ")) {
      flush();
      const url = text.slice("Register Here for the Athletes Sessions: ".length);
      blocks.push(
        <p key={index}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
            style={{ color: IYSF.blue }}
          >
            Register Here for the Athletes Sessions
          </a>
        </p>,
      );
    } else {
      flush();
      blocks.push(
        <p key={index} className="leading-relaxed text-[#414042]">
          {text}
        </p>,
      );
    }
  }
  flush();
  return <div className="space-y-5">{blocks}</div>;
}

export function DocumentSlot({ label, path }: { label: string; path: string }) {
  return (
    <a
      href={path}
      className="inline-flex min-h-11 items-center rounded-md border px-4 py-3 text-sm font-semibold"
      style={{ borderColor: IYSF.blueLine, color: IYSF.blue }}
    >
      {label}
    </a>
  );
}
