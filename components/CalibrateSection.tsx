import { CALIBRATE_URL } from "@/lib/calibrate";
import CalibrateVisual from "@/components/CalibrateVisual";

/**
 * The Calibrate section: the pattern library's intro on the left (eyebrow,
 * mark and name, one paragraph, a link out, the library's numbers), and on
 * the right a still of a pattern page with the Alert Triage demo playing
 * over it. Stacks text first on smaller screens.
 *
 * `scroll-mt-20` keeps the heading clear of the sticky nav when the nav's
 * "Calibrate" link jumps here.
 */
export default function CalibrateSection() {
  return (
    <section
      id="calibrate"
      aria-labelledby="calibrate-title"
      className="scroll-mt-20 bg-surface py-20 sm:py-24"
    >
      <div className="container-wide">
        <div className="mx-auto grid max-w-[1230px] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,29rem)_minmax(0,692px)] lg:justify-between lg:gap-16">
          <div className="flex flex-col items-start">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              Pattern library · 2026
            </p>
            {/* The mark sits to the left of the name, like a logo lockup. */}
            <div className="mt-4 flex items-center gap-3">
              <CalibrateMark className="h-9 w-11 shrink-0 text-fg" />
              <h2
                id="calibrate-title"
                className="font-display text-[clamp(30px,3vw,38px)] font-bold leading-tight tracking-[-0.02em] text-fg"
              >
                Calibrate
              </h2>
            </div>
            <p className="mt-6 text-[17px] leading-snug text-fg">
              The ways human-machine interaction breaks, and the design
              structures that prevent them. Every pattern starts with a
              documented incident about what broke, who was watching, and what
              would have caught it.
            </p>
            <a
              href={CALIBRATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-3 rounded-sm text-[17px] font-medium text-accent underline-offset-4 hover:underline"
            >
              Browse the patterns
              <span className="sr-only"> (opens in a new tab)</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              >
                →
              </span>
            </a>
            <p className="mt-7 font-[family-name:var(--font-display-serif)] text-[17px] font-semibold lining-nums text-fg-secondary">
              16 patterns · 11 domains · CC BY 4.0
            </p>
          </div>

          <CalibrateVisual />
        </div>
      </div>
    </section>
  );
}

/** A disc balanced on a beam over a fulcrum: calibration, as a mark. */
function CalibrateMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 40"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <circle cx="24" cy="10" r="9" />
      <rect x="2" y="21" width="44" height="5" />
      <polygon points="24,27 30,38 18,38" />
    </svg>
  );
}
