"use client";

import { useEffect, useRef, useState } from "react";
import AlertTriageDemo from "@/components/AlertTriageDemo";

/*
  The right side of the Calibrate section: a still of a Calibrate pattern
  page, a pull quote floating over its top, and the live Alert Triage demo
  floating over its lower right.

  The composition is laid out once, on a fixed 692 x 696 canvas with every
  piece in pixels, then scaled as a single unit to whatever width the column
  gives it. That keeps the overlaps exactly as designed at every screen size,
  instead of each piece reflowing on its own and drifting off the image.
  The scale comes from a ResizeObserver; before it runs (or without
  JavaScript) the canvas sits at full size, clipped to its frame.
*/

const W = 692;
const H = 696;

/*
  A blurred still of Calibrate's Alert Triage page (701 x 827). Already soft,
  so the scale-up to fill the canvas doesn't show. Set this to null to bring
  back the designed placeholder.
*/
const PAGE_SRC: string | null = "/images/calibrate/alert-triage-page.png";

export default function CalibrateVisual() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / W);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: `${W} / ${H}` }}
    >
      <div
        className="calibrate-visual absolute left-0 top-0 origin-top-left"
        style={{ width: W, height: H, transform: `scale(${scale})` }}
      >
        {PAGE_SRC ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={PAGE_SRC}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <div className="calibrate-visual__page absolute inset-0 flex items-end p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em]">
              Calibrate page image pending
            </span>
          </div>
        )}

        {/*
          The pull quote is real text, not part of the image, so it stays
          crisp and is read out. It sits on a fixed light card because the
          page still behind it is light in both site themes.
        */}
        <blockquote
          className="calibrate-visual__card absolute"
          style={{ left: 26, top: 68, width: 425 }}
        >
          <p>
            <strong>Three Mile Island, 1979.</strong> More than a hundred
            alarms, every one as urgent as the next. The printer logging them
            fell two and a half hours behind.
          </p>
        </blockquote>

        {/* The demo is authored at its original 860px wide and drawn here at 505. */}
        <div
          className="absolute origin-top-left"
          style={{ left: 160, top: 254, transform: `scale(${505 / 860})` }}
        >
          <AlertTriageDemo />
        </div>
      </div>
    </div>
  );
}
