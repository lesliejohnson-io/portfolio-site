"use client";

import { useEffect, useRef, useState } from "react";

/*
  Calibrate's Alert Triage demo (pattern 14), rebuilt as a component so it can
  play as a one-time animation on the home page. The data and wording are the
  demo's own, from calibrate's alert-triage.html: a stuck relief valve at a
  plant control room, simplified, not plant data.

  The story it plays: on the left, thirty alarms type in one by one at the
  same weight, in arrival order. On the right, the same alarms build into a
  ranked view as they arrive. The cause lands in "Act now" the moment its
  alarm comes in (twelfth, indistinguishable on the left), the two related
  alarms fill "Act soon", and everything else counts up as consequences of
  the valve, one step away.

  Progressive enhancement: the server renders the finished state, so with no
  JavaScript, or under prefers-reduced-motion, the demo is simply complete.
  It only rewinds and plays when the section first scrolls into view, once.

  It is an illustration, not a control: the event switch is drawn but inert,
  and the whole panel is one image to assistive tech, with a label that says
  what it shows.
*/

const CAUSE = {
  t: "04:00:37",
  s: "Relief valve open, position indicator disagrees",
  proc: "Close the block valve. Confirm pressurizer level before reducing injection.",
};
const SOON = ["Containment sump level rising", "Reactor coolant pump vibration high"];
const CONSEQ = [
  "Pressurizer level high",
  "Drain tank temperature high",
  "Drain tank pressure high",
  "Drain tank level high",
  "Coolant loop A temperature high",
  "Coolant loop B temperature high",
  "Pressurizer heater group 1 on",
  "Pressurizer heater group 2 on",
  "Letdown flow low",
  "Makeup tank level low",
  "Containment humidity high",
  "Containment temperature high",
  "Condensate polisher isolated",
  "Feedwater pump A tripped",
  "Feedwater pump B tripped",
  "Emergency feedwater started",
  "Turbine tripped",
  "Generator breaker open",
  "Steam generator A level low",
  "Steam generator B level low",
  "Condenser vacuum low",
  "Radiation monitor RM-A1 high",
  "Radiation monitor RM-A3 high",
  "Sump pump 1 running",
  "Sump pump 2 running",
  "Waste gas header pressure high",
  "Auxiliary building vent high",
];

function clock(i: number) {
  const base = 37 + Math.round(i * 4.3);
  const m = Math.floor(base / 60);
  const s = base % 60;
  return `04:0${m}:${s < 10 ? "0" : ""}${s}`;
}

type Kind = "conseq" | "cause" | "soon";
type Line = { t: string; s: string; kind: Kind };

/* The flat list, in arrival order, exactly as the demo builds it. */
const LINES: Line[] = (() => {
  const out: Line[] = [];
  let i = 0;
  CONSEQ.slice(0, 11).forEach((s) => out.push({ t: clock(i++), s, kind: "conseq" }));
  out.push({ t: CAUSE.t, s: CAUSE.s, kind: "cause" });
  SOON.forEach((s) => out.push({ t: clock(i++), s, kind: "soon" }));
  CONSEQ.slice(11).forEach((s) => out.push({ t: clock(i++), s, kind: "conseq" }));
  return out;
})();

/*
  Typing speed. Each alarm's text types in at CHAR_MS per character, with a
  short beat between alarms: about eight seconds for all thirty.
*/
const CHAR_MS = 7;
const GAP_MS = 45;
const LINE_START: number[] = [];
const LINE_END: number[] = [];
let clockMs = 0;
for (const line of LINES) {
  LINE_START.push(clockMs);
  clockMs += line.s.length * CHAR_MS;
  LINE_END.push(clockMs);
  clockMs += GAP_MS;
}
const TOTAL_MS = clockMs;

export default function AlertTriageDemo() {
  // Milliseconds into the playback. Starts at the end: the finished state.
  const [elapsed, setElapsed] = useState(TOTAL_MS);
  // True once playback has rewound: from then on the list follows the newest alarm.
  const [played, setPlayed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min(now - start, TOTAL_MS);
      setElapsed(t);
      if (t < TOTAL_MS) frame = requestAnimationFrame(tick);
    };

    // Rewind out of sight, then play the first time it is mostly on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          frame = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    const rewind = requestAnimationFrame(() => {
      setElapsed(0);
      setPlayed(true);
      observer.observe(root);
    });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rewind);
      cancelAnimationFrame(frame);
    };
  }, []);

  // How many alarms have started arriving, and how far the latest has typed.
  const started = LINE_START.filter((s) => s <= elapsed).length;
  const arrived = LINES.slice(0, started);
  const causeIn = arrived.some((l) => l.kind === "cause");
  const soonIn = arrived.filter((l) => l.kind === "soon");
  const conseqIn = arrived.filter((l) => l.kind === "conseq").length;

  /*
    Keep the newest alarm in view as the list floods past its height. Only
    once playback has begun: the server-rendered finished state, shown with
    no JavaScript or reduced motion, stays scrolled to the top.
  */
  useEffect(() => {
    const list = listRef.current;
    if (list && played) list.scrollTop = list.scrollHeight;
  }, [played, started, elapsed]);

  return (
    <div
      ref={rootRef}
      className="triage-demo"
      role="img"
      aria-label="Calibrate’s Alert Triage demo. Without the pattern: thirty control room alarms in arrival order, all at equal weight, with the stuck relief valve twelfth among them. With the pattern: the relief valve alone under Act now, with its procedure; two alarms under Act soon; and twenty-seven consequences of the stuck valve grouped behind one line."
    >
      <div aria-hidden="true">
        <div className="triage-demo__ctl">
          <span className="triage-demo__lab">Event</span>
          <div className="triage-demo__seg">
            <span data-pressed="true">
              Stuck relief valve<small>One fault, thirty alarms</small>
            </span>
            <span>
              Low lube oil<small>One fault, one alarm</small>
            </span>
          </div>
        </div>

        <p className="triage-demo__craft">Control room · simplified illustration, not plant data</p>

        <div className="triage-demo__pair">
          <section className="triage-demo__panel">
            <div className="triage-demo__panel-lab">Without the pattern</div>
            <div className="triage-demo__body">
              <div className="triage-demo__count">
                <span>Active</span>
                <b data-alarm="">{started}</b>
              </div>
              <ul ref={listRef} className="triage-demo__flood">
                {arrived.map((line, i) => {
                  const typed = Math.max(
                    0,
                    Math.floor((elapsed - LINE_START[i]) / CHAR_MS)
                  );
                  const done = elapsed >= LINE_END[i];
                  return (
                    <li key={i}>
                      <time>{line.t}</time>
                      <span>
                        {done ? line.s : line.s.slice(0, typed)}
                        {!done && <i className="triage-demo__caret" />}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="triage-demo__note">All equal weight, in arrival order.</p>
            </div>
          </section>

          <section className="triage-demo__panel">
            <div className="triage-demo__panel-lab">With the pattern</div>
            <div className="triage-demo__body">
              <div className="triage-demo__count">
                <span>Act now</span>
                <b data-alarm="">{causeIn ? 1 : 0}</b>
              </div>
              <div className="triage-demo__rank">
                <div className="triage-demo__band triage-demo__band--now" data-in={causeIn}>
                  <div className="triage-demo__band-hd">
                    <span>Act now</span>
                    <span>1</span>
                  </div>
                  <div className="triage-demo__band-body">
                    <div className="triage-demo__item">
                      {CAUSE.s}
                      <time>{CAUSE.t}</time>
                      <small>{CAUSE.proc}</small>
                    </div>
                  </div>
                </div>

                <div className="triage-demo__band" data-in={soonIn.length > 0}>
                  <div className="triage-demo__band-hd">
                    <span>Act soon</span>
                    <span>{soonIn.length}</span>
                  </div>
                  <div className="triage-demo__band-body">
                    <ul className="triage-demo__soon">
                      {SOON.map((s, i) => (
                        <li key={s} data-in={i < soonIn.length}>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="triage-demo__band" data-in={conseqIn > 0}>
                  <div className="triage-demo__group">
                    <b>{conseqIn} consequences</b> of the stuck valve
                    <em>Show</em>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
