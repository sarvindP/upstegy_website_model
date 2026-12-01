/**
 * Site typography hierarchy (DM Sans + DM Serif Display via next/font).
 * CSS classes are defined in app/globals.css — keep tokens in sync.
 */

export const typographyTokens = {
  hero: {
    role: "Landing page H1 — states what the page is about",
    className: "type-hero",
    css: {
      fontWeight: 400,
      fontSize: "clamp(2rem, 1.25rem + 2.5vw, 3.25rem)",
      lineHeight: "1.08",
      letterSpacing: "-0.03em",
    },
    note: "Display scale; scales down on narrow viewports for line length.",
  },
  statement: {
    role: "Single high-impact words (visual anchor)",
    className: "type-statement",
    css: {
      fontWeight: 400,
      fontSize: "5.4375rem",
      lineHeight: "4.8125rem",
      letterSpacing: "-4.36px",
    },
    note: "Use sparingly; reduces on small screens (see globals.css).",
  },
  section: {
    role: "Section / principle H2",
    className: "type-section",
    css: {
      fontWeight: 400,
      fontSize: "2.75rem",
      lineHeight: "2.75rem",
      letterSpacing: "-1.33px",
    },
    note: "Relaxed tracking below md breakpoint for readability.",
  },
  accordion: {
    role: "Service cards, FAQ questions, sub-section H3",
    className: "type-accordion",
    css: {
      fontWeight: 400,
      fontSize: "1.8125rem",
      lineHeight: "2rem",
      letterSpacing: "-0.88px",
    },
  },
  nav: {
    role: "Primary navigation links",
    className: "type-nav",
    css: {
      fontWeight: 400,
      fontSize: "0.875rem",
      lineHeight: "1.25rem",
    },
    note: "14px regular — verify tap targets on mobile.",
  },
  body: {
    role: "Paragraphs and long copy",
    className: "type-body",
    css: {
      fontWeight: 400,
      fontSize: "clamp(1rem, 0.95rem + 0.25vw, 1.125rem)",
      lineHeight: "1.65",
    },
  },
  lead: {
    role: "Direct answer immediately under a question heading",
    className: "type-lead",
    css: {
      fontWeight: 400,
      fontSize: "clamp(1.0625rem, 1rem + 0.35vw, 1.25rem)",
      lineHeight: "1.5",
    },
  },
  label: {
    role: "Section labels, footer group titles",
    className: "type-label",
    css: {
      fontWeight: 500,
      fontSize: "0.8125rem",
      lineHeight: "1.25rem",
      letterSpacing: "0.04em",
    },
    note: "13px minimum on mobile; uppercase optional per context.",
  },
} as const;

/** @deprecated Use typographyTokens.*.className */
export const legacyClassMap = {
  "text-display": "type-hero",
  "text-heading-2": "type-section",
  "text-heading-3": "type-accordion",
  "answer-lead": "type-lead",
  "text-supporting": "type-body text-base-content/80",
} as const;