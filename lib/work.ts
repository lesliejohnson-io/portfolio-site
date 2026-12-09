import fs from "fs";
import path from "path";
import matter from "gray-matter";

import type { TradeOff } from "@/components/case-study/TradeOffs";

export type WorkItem = {
  slug: string;
  order: number;
  name: string;
  tag: string;
  role?: string;
  title: string;
  /**
   * A phrase inside `title` to set in the accent colour on the work row.
   * Matched case-insensitively; ignored if it isn't found, so a typo degrades
   * to a plain title rather than breaking the row.
   */
  titleHighlight?: string;
  who: string;
  what: string;
  /** A hard-metric result line, e.g. "84% decrease in…" — shown as a RESULT: row. */
  result?: string;
  /** A one-line descriptive card blurb, used when there's no hard metric to lead with. */
  summary?: string;
  /**
   * A short line of figures under the blurb on the work row, e.g.
   * "5 states · 3 viewing distances". For work whose shape is the point
   * rather than an outcome metric — `result` leads instead of the blurb,
   * where this sits under it. Omit it and nothing renders.
   */
  statLine?: string;
  /** Shown in the "Some of the work I’ve shipped" set on the home page. */
  featured?: boolean;
  /**
   * Overrides for the home page row. Each field falls back to the study's
   * own title, summary and visual. /work also uses `title` and `summary`
   * from here; the case study page itself is unaffected.
   */
  home?: WorkHome;
  /**
   * Keeps a study out of every list — the home set, /work, and the related
   * cards — without removing the file. Its own page still builds and its link
   * still works, so a study can be parked and brought back with one line.
   */
  hidden?: boolean;
  /**
   * The row's visual. Omit it and the row shows the "Visual pending"
   * placeholder, so rows can be filled in one at a time as assets arrive.
   */
  visual?: WorkVisual;
  /**
   * Partner / funder marks shown under the case study title. Supply white
   * artwork on a transparent background — the strip tints it per theme.
   */
  logos?: WorkLogo[];
  /**
   * Opt in to the CASE_STUDY_LAYOUT.md page template. Omit it and the study
   * keeps the original layout, so studies migrate one at a time.
   */
  layout?: "v2";
  /**
   * A short note on where the work stands, shown directly under the title.
   * Only for studies still in progress — omit it and nothing renders.
   */
  status?: string;
  /**
   * The hero's surrounding band colour, sampled from the artwork's own
   * background so the two read as one continuous field running the full width
   * of the page. Content, not theme — hence a literal value in frontmatter
   * rather than a token. Omit it and the hero keeps its bordered frame.
   */
  heroBackground?: string;
  /** Pill label above the title, e.g. "Health Research". One per study. */
  category?: string;
  /**
   * One or two sentences under the title, saying what the work was in the
   * author's own voice. Optional — omit it and nothing renders.
   */
  deck?: string;
  /** Wide hero directly under the header. Image, or .mp4/.webm for a clip. */
  hero?: string;
  heroAlt?: string;
  /** What the hero will show, used by the placeholder until the asset exists. */
  heroPending?: string;
  /**
   * False drops the accent drop-shadow under the case study hero. The glow was
   * drawn for cut-out artwork, where it follows the alpha silhouette and seats
   * the devices on the dark theme. An opaque screenshot has no silhouette to
   * follow, so it haloes a rectangle instead. Omit it and the glow stays.
   */
  heroGlow?: boolean;
  /**
   * Opt in to a 4px corner radius on the hero. Images are square-cornered by
   * default; this is for a photograph that reads better with softened edges.
   */
  heroRounded?: boolean;
  /** Up to three measured outcomes. Only real numbers; never padded. */
  stats?: WorkStat[];
  /**
   * Overrides what the strip under the hero shows, leaving the Outcomes &
   * Impact row on `stats`. For a study whose scale is the thing worth leading
   * with, where the measured outcomes still belong at the end. Omit it and
   * both rows read `stats`, as before. The strip hides captions either way,
   * so these need none, and the strip's "see how we measured this" link is
   * dropped when it is set, since these figures are not the measured ones.
   */
  stripStats?: WorkStat[];
  /**
   * Decisions where something was genuinely given up, rendered by
   * `<TradeOffs />` in the body. Kept in frontmatter, like `stats`, because
   * the MDX renderer strips JavaScript expressions from component props.
   */
  tradeOffs?: TradeOff[];
};

export type WorkHome = {
  /** The pill above the title. Falls back to `tag`. */
  tag?: string;
  title?: string;
  summary?: string;
  /** One line of outcomes under the summary. Only figures the study states. */
  outcome?: string;
  /** A still to show instead of `visual`, e.g. the hero photograph. */
  image?: string;
  /**
   * Alt text for `image`. Optional when `image` is the study's `hero`: the
   * row reads `heroAlt` then, so one description serves both.
   */
  imageAlt?: string;
};

export type WorkStat = {
  value: string;
  /**
   * A unit set beside the value at the label's size, e.g. "hours" against a
   * value of "8". A unit carried inside `value` is set at display size, where
   * a word outweighs the numeral it belongs to and unbalances a row against
   * the plain figures next to it. Omit it and the value renders alone.
   */
  unit?: string;
  label: string;
  /** How the number was measured. Shown verbatim; never invented. */
  caption?: string;
};

export type WorkLogo = {
  src: string;
  /** The organisation's name. Used as the mark's alt text. */
  alt: string;
  /**
   * Optional size multiplier for this mark alone, e.g. 0.85. Supplied artwork
   * has different amounts of padding baked in, so marks that fill their canvas
   * read larger than ones that don't even at the same box size. This evens
   * them up as a content edit rather than a per-study rule in the component.
   */
  scale?: number;
};

/**
 * A looping, silent video for a work row. `sources` is ordered by preference —
 * the browser picks the first format it can play, so list webm before mp4.
 * `orientation: "portrait"` letterboxes the clip on a dark mat inside the
 * row's landscape frame instead of cropping it.
 */
/**
 * A work row's visual. A still and a clip are the same slot, discriminated by
 * `type`, so a row can start as an export and become a moving one later
 * without the row component or the frontmatter shape changing around it.
 */
export type WorkVisual =
  | {
      type: "video";
      poster: string;
      sources: string[];
      orientation?: "portrait" | "landscape";
      /** Describes what the clip shows, for the poster's alt text. */
      alt?: string;
    }
  | {
      type: "image";
      src: string;
      orientation?: "portrait" | "landscape";
      alt?: string;
    }
  /*
    A working slice of the product itself, rather than a picture of it. The
    component is named rather than imported, because frontmatter is data: the
    name is resolved against a small registry in WorkRowVisual, so an unknown
    name falls back to the pending placeholder instead of breaking the build.
  */
  | {
      type: "live";
      component: "machine-state";
    };

const WORK_DIR = path.join(process.cwd(), "content", "work");

export function getWorkItems(): WorkItem[] {
  const files = fs.readdirSync(WORK_DIR).filter((f) => f.endsWith(".mdx"));

  const items = files.map((file) => {
    const raw = fs.readFileSync(path.join(WORK_DIR, file), "utf8");
    const { data } = matter(raw);
    return data as WorkItem;
  });

  return items
    .filter((item) => !item.hidden)
    .sort((a, b) => a.order - b.order);
}

/**
 * The home page's "Selected case studies" set. Driven by `featured: true` in
 * each file's frontmatter, so changing what's featured is a content edit — no
 * hardcoded slug list in the components. Reads from getWorkItems, so a
 * `hidden` study is excluded here too even if it is still marked featured.
 */
export function getFeaturedWorkItems(): WorkItem[] {
  return getWorkItems().filter((item) => item.featured);
}
