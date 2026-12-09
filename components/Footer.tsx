import MailtoLink from "@/components/MailtoLink";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

/*
  The site footer: a dark band in both themes. Top block on one two-column
  grid: the headline, point of view and email button stacked on the left, and
  a build note (the colophon) on the right. The headline sits in its own grid
  row, so the build note starts on the same line as the paragraph however the
  headline wraps. Bottom, under a hairline: copyright left, icon links right.
  Everything stacks on phones, with the build note last.

  The button uses the dark band's own accent (--hero-field-cta) rather than
  a teal: the site moved off teal in October 2026 because it was hard to
  tell from grey with colour blindness, and white on a teal that dark would
  not reach AA.
*/
export default function Footer() {
  const year = new Date().getFullYear();
  const icon =
    "flex items-center justify-center rounded-full p-2 text-hero-field-subline transition-colors hover:text-hero-field-label focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-field-label";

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
              they do. I’m looking for a senior product design role in
              physical AI, in Pittsburgh or remote. If you’ve got something
              worth the interruption, take it.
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
          <p className="mt-10 max-w-[60ch] text-sm leading-[1.9] text-hero-field-metric md:mt-4">
            This site started as Figma layouts and got built in Claude Code,
            with the Figma MCP server passing the design context straight into
            the editor. Next.js and React, Three.js for the hero, Tailwind for
            the system. Type is Archivo and Source Sans 3. I designed it and I
            shipped it.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-hero-field-subline/50 pt-3 text-sm">
          <p>&copy; {year} Leslie Johnson</p>
          <div className="-mx-2 flex items-center gap-1">
            <a
              href="https://github.com/lesliejohnson-io"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className={icon}
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/lesliejohnson-ux"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className={icon}
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-4 border-t border-hero-field-subline/50 pt-3 text-sm md:grid-cols-2 md:items-center md:gap-6">
          <p>&copy; {year} Leslie Johnson</p>
          <div className="flex items-center justify-between gap-4">
            <p className="text-hero-field-label">
              Built with Next.js, React, Three.js and Tailwind
            </p>
            <div className="-mx-2 flex items-center gap-1">
              <a
                href="https://github.com/lesliejohnson-io"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (opens in a new tab)"
                className={icon}
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/lesliejohnson-ux"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                className={icon}
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
