/**
 * The semantic colour tokens, named — the layer a theme is allowed to move.
 *
 * `tokens.css` is the definition and this is the *index*: the set of custom
 * properties a consumer may legitimately re-point at runtime. It exists
 * because 1.1c let a practice supply its own palette, so a payload arriving
 * from the network now decides which of these properties get written — and a
 * property name taken on trust from a response is a property name nobody
 * bounded.
 *
 * Hand-written rather than parsed, for the same reason `branding/palette.py`'s
 * defaults are: parsing `tokens.css` in the browser would mean shipping the
 * stylesheet twice and a CSS reader with it. The duplication is kept honest by
 * `tokens.test.ts`, which reads the file and fails on any difference in either
 * direction — a stale allowlist would silently drop a practice's colour for a
 * token the server had already accepted.
 *
 * Note what is *not* here. `--plumara-palette-*` is the raw material a component
 * may not spend (tokens.css says so at the top), and re-pointing it would move
 * every semantic token built on it — including the ones a contrast gate
 * measured. `--plumara-space-*`, `--plumara-font-*` and the rest are not colours,
 * and geometry is not something a tenant themes.
 */

/** Every semantic colour property is spelled with this prefix, and nothing else is. */
export const SEMANTIC_COLOR_PREFIX = "--plumara-color-";

/**
 * Every `--plumara-color-*` custom property `tokens.css` declares, in file order.
 *
 * Includes `--plumara-color-backdrop`, which the server refuses to let a tenant
 * override (it is translucent, so no contrast gate can judge it). This list is
 * "what the design system declares", not "what a tenant may send" — keeping
 * the two separate means this one can be compared to the stylesheet exactly,
 * and the narrower rule stays where it is enforced.
 */
export const SEMANTIC_COLOR_TOKENS: readonly string[] = [
  "--plumara-color-surface",
  "--plumara-color-surface-sunken",
  "--plumara-color-surface-raised",
  "--plumara-color-surface-overlay",
  "--plumara-color-backdrop",

  "--plumara-color-text",
  "--plumara-color-text-muted",
  "--plumara-color-text-inverse",

  "--plumara-color-border",
  "--plumara-color-border-strong",

  "--plumara-color-focus-ring",

  "--plumara-color-accent",
  "--plumara-color-accent-hover",
  "--plumara-color-accent-active",
  "--plumara-color-accent-text",
  "--plumara-color-accent-subtle",
  "--plumara-color-accent-subtle-text",

  "--plumara-color-control-surface",
  "--plumara-color-control-border",
  "--plumara-color-control-disabled-surface",
  "--plumara-color-control-disabled-text",

  "--plumara-color-danger-surface",
  "--plumara-color-danger-border",
  "--plumara-color-danger-text",
  "--plumara-color-danger-solid",
  "--plumara-color-danger-solid-text",
  "--plumara-color-danger-solid-hover",

  "--plumara-color-success-surface",
  "--plumara-color-success-border",
  "--plumara-color-success-text",
  "--plumara-color-success-solid",
  "--plumara-color-success-solid-text",

  "--plumara-color-warning-surface",
  "--plumara-color-warning-border",
  "--plumara-color-warning-text",
  "--plumara-color-warning-solid",
  "--plumara-color-warning-solid-text",

  "--plumara-color-info-surface",
  "--plumara-color-info-border",
  "--plumara-color-info-text",
  "--plumara-color-info-solid",
  "--plumara-color-info-solid-text",
];

/**
 * The selectors a theme override has to be written under, in this order.
 *
 * A transcription of `tokens.css`'s own three blocks, and it has to be all
 * three. Light is `:root` (0,1,0); both dark blocks are (0,2,0), so an override
 * written only under `:root` is beaten by the shipped dark values the moment a
 * reader switches themes — the branding would apply in light and vanish in
 * dark, which is precisely what the server's every-theme-or-none rule exists to
 * prevent. Writing all three, later in document order, wins at equal
 * specificity in each case.
 *
 * The `:not([data-theme="light"])` guard is copied verbatim for the same reason
 * tokens.css carries it: without it an explicit light choice loses to a
 * dark-preference OS.
 */
export interface ThemeSelector {
  /** Which half of the payload — `light` or `dark` — fills this block. */
  readonly theme: "light" | "dark";
  /** The selector, ours and never the caller's. */
  readonly selector: string;
  /** The media query to nest it in, when it has one. */
  readonly media?: string;
}

export const THEME_SELECTORS: readonly ThemeSelector[] = [
  { theme: "light", selector: ":root" },
  {
    theme: "dark",
    selector: ':root:not([data-theme="light"])',
    media: "(prefers-color-scheme: dark)",
  },
  { theme: "dark", selector: ':root[data-theme="dark"]' },
];
