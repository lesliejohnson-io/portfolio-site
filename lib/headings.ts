/**
 * Section headings for a case study's "On this page" nav.
 *
 * The nav is built on the server from the raw MDX, and the matching `id`s are
 * put on the rendered `h2`s by caseStudyComponents. Both sides run the heading
 * text through the same `slugify`, which is what keeps every link pointing at
 * its heading.
 */

export type Heading = { id: string; text: string };

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Every `## ` heading in the MDX body, skipping fenced code blocks. */
export function getSectionHeadings(source: string): Heading[] {
  const headings: Heading[] = [];
  let inFence = false;

  for (const line of source.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (inFence) continue;

    const match = line.match(/^## (.+?)\s*#*\s*$/);
    if (!match) continue;

    // Strip inline markdown so the nav label matches the rendered text.
    const text = match[1]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();
    headings.push({ id: slugify(text), text });
  }

  return headings;
}
