import MailtoLink from "@/components/MailtoLink";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

/*
  The site footer: a dark band in both themes, in two rows on one two-column
  grid. Top: the point of view on the left, the role being looked for and
  the email button on the right. Bottom, under a hairline: copyright on the
  left; colophon and icon links in the right column. Sharing one grid is what
  lines the colophon up under the button. Everything stacks on phones.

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
        <div className="grid gap-10 md:grid-cols-2 md:gap-6">
          <div className="max-w-[28rem]">
            <h2 className="font-display text-[1.75rem] font-black leading-tight tracking-[-0.01em] text-hero-field-label">
              Attention is the bottleneck.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.9]">
              Add enough alerts and the operator stops reading them. That isn’t
              a user problem. It’s a design failure. I build systems that earn
              the right to interrupt, and that know what to say once they have
              it.
            </p>
          </div>

          <div className="md:pt-8">
            <p className="text-[15px] font-semibold leading-[1.9] text-hero-field-label">
              Looking for a senior product design role in physical AI.
              <br />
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
