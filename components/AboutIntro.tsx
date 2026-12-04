import Image from "next/image";
import Link from "next/link";

/**
 * A short about-me on the home page: a claim-led heading, three paragraphs,
 * and a "The long version" link to /about, beside a portrait. It leads into
 * the Calibrate section that follows it on the page.
 *
 * To change the portrait, replace /public/images/leslie-johnson.jpg (or
 * point `src` at a new file) and update the alt text to match.
 */
export default function AboutIntro() {
  return (
    <section aria-labelledby="about-intro-title" className="bg-bg py-16 sm:py-20">
      <div className="container-wide">
        {/*
          Text column capped at 36rem (a comfortable line length at 17px) and
          a fixed 20rem photo column, the pair centred in the container.
        */}
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,36rem)_20rem] md:justify-center md:gap-16">
          <div>
            <h2
              id="about-intro-title"
              className="font-display text-[clamp(24px,2.3vw,30px)] font-bold leading-tight tracking-[-0.02em] text-fg"
            >
              Autonomy doesn’t fail loudly.
            </h2>
            <div className="mt-5 flex flex-col gap-5 text-[17px] leading-relaxed text-fg-secondary">
              <p>
                A radiation therapy machine burned a patient over and over. The operator was in the
                next room, watching a screen that showed nothing wrong.
              </p>
              <p>
                I read about it in grad school, and every project since has been the same problem:
                what the system knows versus what the person responsible can see. Speech interfaces
                at a biomedical informatics center. A voice-first survey instrument for a rural
                health study. Dashboards and a design system for a regulated payments platform. Now
                operator consoles for autonomous systems, designed and built in code.
              </p>
              <p>
                It fails while someone is watching the wrong screen. The patterns I kept collecting
                are below, I call them Calibrate.
              </p>
            </div>
            <Link
              href="/about"
              // Same outline button as "Read the case study" in ShippedWork,
              // minus the stretched-link overlay: this one is only the button.
              className="group mt-7 inline-flex items-center gap-3 rounded-md border border-accent px-4 py-2.5 text-[15px] font-medium text-fg transition-colors hover:bg-accent hover:text-accent-fg motion-reduce:transition-none"
            >
              The long version
              <span
                aria-hidden="true"
                className="transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none"
              >
                →
              </span>
            </Link>
          </div>

          {/*
            A circle: a square frame (aspect-square) with fully rounded
            corners (rounded-full); overflow-hidden clips the photo to it.
            The photo is square too, so the whole picture fits; the circle
            only trims its corners.
          */}
          <div className="relative aspect-square w-full max-w-[20rem] overflow-hidden rounded-full">
            <Image
              src="/images/leslie-johnson.jpg"
              alt="Leslie Johnson, smiling with her arms crossed, in a black shirt in front of a glass-walled building."
              fill
              sizes="320px"
              className="object-cover object-[50%_30%] grayscale"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
