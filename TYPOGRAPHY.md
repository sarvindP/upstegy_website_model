# Typography hierarchy

Font families (via [`lib/fonts.ts`](lib/fonts.ts) and `next/font`):

- **Sans:** [DM Sans](https://fonts.google.com/specimen/DM+Sans) — navigation, eyebrow, body, headline (sans portions).
- **Serif emphasis:** [DM Serif Display](https://fonts.google.com/specimen/DM+Serif+Display) italic — hero and section emphasis words only (`.font-serif-display`).

Implementation: token definitions in [`lib/typography.ts`](lib/typography.ts), CSS utilities in [`app/globals.css`](app/globals.css).

| Hierarchy | Example / role | Spec | Utility class |
|-----------|----------------|------|----------------|
| Hero headline | Main landing H1 | Display scale, **400**, tight tracking (responsive clamp) | `.type-hero` |
| Oversized statement | Single anchor word (e.g. “Bold”) | **87px** / **77px** LH / **-4.36px** tracking / **400** | `.type-statement` |
| Section / principle | Primary section H2 | **44px** / **44px** LH / **-1.33px** / **400** | `.type-section` |
| Service / accordion | FAQ, service titles H3 | **29px** / **32px** LH / **-0.88px** / **400** | `.type-accordion` |
| Navigation | Menu links | **14px** / **400** | `.type-nav` |
| Body copy | Paragraphs | **16–18px** responsive / **1.65** LH / **400** | `.type-body` |
| Direct answer | Under question H2 | Slightly larger than body / **400** | `.type-lead` |
| Small labels | Footer “Pages”, form labels | **13px** / **500** | `.type-label` |

## Usage

```tsx
<h1 className="type-hero">…</h1>
<h2 className="type-section">…</h2>
<h3 className="type-accordion">…</h3>
<p className="type-lead">Direct answer first.</p>
<p className="type-body text-base-content/80">Supporting detail.</p>
<span className="type-label uppercase">Section label</span>
```

## Responsive notes

- Statement and section sizes loosen tracking on small viewports (see `app/globals.css`).
- Prefer `.type-*` utilities over one-off font sizes for hierarchy consistency.