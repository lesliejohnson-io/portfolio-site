import MailtoLink from "@/components/MailtoLink";

/*
  The site footer: a dark band in both themes. Top block on one two-column
  grid: the headline, point of view and email button stacked on the left, and
  a build note (the colophon) on the right. The headline sits in its own grid
  row, so the build note starts on the same line as the paragraph however the
  headline wraps. Everything stacks on phones, with the build note last.

  The button uses the dark band's own accent (--hero-field-cta) rather than
  a teal: the site moved off teal in October 2026 because it was hard to
  tell from grey with colour blindness, and white on a teal that dark would
  not reach AA.
*/
export default function Footer() {
  return (
    <footer className="bg-footer-bg text-hero-field-subline">
      <div className="container-wide pb-12 pt-16">
        <div className="grid gap-x-6 md:grid-cols-2">
          <h2 className="font-display text-[1.75rem] font-black leading-tight tracking-[-0.01em] text-hero-field-label md:col-span-2">
            Attention is the bottleneck.
          </h2>

          <div className="mt-4">
            {/* 65ch keeps the paragraph at a reading measure on wide screens. */}
            <p className="max-w-[65ch] text-[15px] leading-[1.9]">
              Add enough alerts and the operator stops reading them. That isn’t
              a user problem, it’s a design failure. I build systems that
              interrupt only when it matters, and say something useful when
              they do.
            </p>
            <p className="mt-4 max-w-[65ch] text-[15px] leading-[1.9]">
              Looking for a senior product design role in physical AI, in
              Pittsburgh or remote.
            </p>
            <MailtoLink
              location="footer"
              className="mt-5 inline-flex items-center gap-3 rounded-md bg-hero-field-cta px-5 py-3 text-[15px] font-semibold text-hero-field-cta-fg transition-colors hover:bg-hero-field-label focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-field-label motion-reduce:transition-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Interrupt me
              <span aria-hidden="true">→</span>
            </MailtoLink>
          </div>

          {/*
            The build note, one step below the paragraph and in the band's
            secondary text colour, so it reads as a colophon rather than a
            second argument.
          */}
          <p className="mt-10 max-w-[60ch] text-sm leading-[1.9] text-hero-field-metric md:ml-auto md:mt-4 md:text-right">
            This site started as Figma designs and was built in conversation
            with Claude Code, with the Figma MCP server passing the design
            context into the editor. Next.js and React, Three.js for the hero, Tailwind
            for the system. Type is Archivo and Source Sans 3.
          </p>
        </div>
      </div>
    </footer>
  );
}
