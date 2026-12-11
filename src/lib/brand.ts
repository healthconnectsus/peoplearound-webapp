/**
 * The brand palette, derived from the mark's gradient.
 *
 * The logo (public/logo.svg, v13) is a heart that runs from deep navy on the
 * left through slate teal and sage to lime on the right, beside a navy-
 * charcoal wordmark. Everything here is read off that gradient rather than
 * chosen and then justified:
 *
 *   MARK   — the six rail icons, sampled at six even points along the
 *            gradient (interpolated in OKLab so the middle stays vivid), then
 *            each darkened only as far as a 3:1 icon stroke on white needs.
 *            Top to bottom, the rail is the logo read left to right.
 *   BUTTON — one fill for every primary button. A site with six button
 *            colours has no primary action; this one has the slate teal,
 *            darkened to 4.66:1 with white text (WCAG AA). The tokens live in
 *            globals.css so the CSS and this file cannot disagree.
 *
 * All literal strings: Tailwind's scanner reads source text, so a class
 * assembled at runtime never reaches the stylesheet.
 */

/** The gradient's stops, in order, plus the wordmark's neutral. */
export const BRAND = {
  navy: "#2e4359",
  slate: "#588592",
  sage: "#7e9c66",
  lime: "#a2ae2f",
  /** The wordmark's ink — light mode, then dark. */
  ink: "#1d2733",
  inkDark: "#eef1f5",
} as const;

/** One stop per rail, the logo read top to bottom. ≥ 3:1 on white as strokes. */
export const BRAND_MARK = {
  people: "#2e4359",
  events: "#3e5d71",
  offers: "#507988",
  projects: "#699080",
  faves: "#849c57",
  community: "#909b0e",
} as const;

/**
 * The same six on a dark page. The navy end would vanish there, so each is
 * lifted only as far as 4.5:1 on the dark rail; the lime end needs nothing.
 */
export const BRAND_MARK_DARK = {
  people: "#6c839b",
  events: "#65869b",
  offers: "#5e8897",
  projects: "#699080",
  faves: "#88a15b",
  community: "#a2ae2f",
} as const;

/** The primary fill, for every key — the same button everywhere. */
const PRIMARY = "bg-pa-brand text-pa-brand-ink hover:bg-pa-brand-hover";

export const BRAND_BUTTON = {
  people: PRIMARY,
  events: PRIMARY,
  offers: PRIMARY,
  projects: PRIMARY,
  faves: PRIMARY,
  community: PRIMARY,
} as const;

/** Asking for a hand is a primary action like any other. */
export const HELP_BUTTON = PRIMARY;

export type BrandKey = keyof typeof BRAND_MARK;
