"use client";

import { useEffect, useRef, useState } from "react";
import type { Heading } from "@/lib/headings";

/** How far below the top of the viewport a heading counts as "reached". */
const ACTIVE_LINE = 140;

/**
 * The sticky "On this page" list in the right gutter of a case study.
 *
 * The parent positions this beside the body column; this component only
 * tracks which section is being read. A section becomes current once its
 * heading passes a line just under the site nav. At the very bottom of the
 * page the last section wins, since a short closing section may never reach
 * that line.
 *
 * Wide and full figures break out of the body column far enough to run under
 * the gutter, so the list fades out while one of them crosses it rather than
 * sitting on top of the image.
 */
export default function OnThisPage({ headings }: { headings: Heading[] }) {
  const [activeId, setActiveId] = useState(headings[0]?.id);
  const [hidden, setHidden] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    const figures = Array.from(
      document.querySelectorAll<HTMLElement>(
        'figure[data-width="wide"], figure[data-width="full"]'
      )
    );

    let frame = 0;
    const update = () => {
      frame = 0;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current = targets[0]?.id;
      for (const el of targets) {
        if (el.getBoundingClientRect().top <= ACTIVE_LINE) current = el.id;
      }
      if (atBottom && targets.length) current = targets[targets.length - 1].id;
      setActiveId(current);

      const nav = navRef.current?.getBoundingClientRect();
      if (nav) {
        setHidden(
          figures.some((fig) => {
            const r = fig.getBoundingClientRect();
            return (
              r.right > nav.left &&
              r.left < nav.right &&
              r.bottom > nav.top &&
              r.top < nav.bottom
            );
          })
        );
      }
    };

    // One measurement per frame, however fast scroll events arrive.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [headings]);

  return (
    <nav
      ref={navRef}
      aria-label="On this page"
      className={`transition-opacity duration-200 motion-reduce:transition-none ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <p className="mb-4 text-sm font-semibold text-fg-secondary">
        On this page
      </p>
      <ul className="border-l border-border">
        {headings.map((h) => {
          const active = h.id === activeId;
          return (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                aria-current={active ? "location" : undefined}
                className={`-ml-px block border-l-2 py-1.5 pl-4 text-[0.9375rem] leading-snug transition-colors hover:text-fg ${
                  active
                    ? "border-fg font-medium text-fg"
                    : "border-transparent text-fg-secondary"
                }`}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
