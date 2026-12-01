# Business website (Next.js)

Production-ready marketing site scaffold: Next.js App Router, TypeScript, Tailwind CSS v4, daisyUI, GSAP scroll reveals, Lenis smooth scroll, and technical SEO foundations.

## Prerequisites

- Node.js 20 or newer
- npm

## Commands

```bash
npm install
npm run dev      # http://localhost:3000 (Turbopack)
npm run build    # production build
npm run start    # serve production build
npm run lint     # ESLint
```

## Environment

Copy `.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

No trailing slash. Used for canonical URLs, sitemap, robots, and Open Graph.

## Where to edit content

| What | Location |
|------|----------|
| Business name, tagline, services, FAQ, contact | [`lib/site-config.ts`](lib/site-config.ts) |
| Wordmark, hero image, social URLs, accent nav, header CTA | [`lib/site-config.ts`](lib/site-config.ts) (`wordmark`, `heroImage`, `social`, `accentNavLink`, `headerCta`) |
| Main navigation structure & dropdowns | [`lib/navigation.ts`](lib/navigation.ts) |
| Navigation labels and routes | [`lib/navigation.ts`](lib/navigation.ts) |
| Indexable routes (sitemap) | [`lib/routes.ts`](lib/routes.ts) |
| Default metadata helper | [`lib/metadata.ts`](lib/metadata.ts) |
| JSON-LD builders | [`lib/schema/builders.ts`](lib/schema/builders.ts) |
| Per-page copy | `app/**/page.tsx` |
| Global styles & daisyUI theme | [`app/globals.css`](app/globals.css) |
| Google fonts (DM Sans / DM Serif Display) | [`lib/fonts.ts`](lib/fonts.ts) — loaded in [`app/layout.tsx`](app/layout.tsx) |
| Project goals & launch checklist | [`PROJECT_BRIEF.md`](PROJECT_BRIEF.md) |

## Fonts

- **Sans:** [DM Sans](https://fonts.google.com/specimen/DM+Sans) via `next/font` — navigation, eyebrow, body, headline (sans portions).
- **Serif emphasis:** [DM Serif Display](https://fonts.google.com/specimen/DM+Serif+Display) italic — hero words “growth” and “clarity” only.

Configured in [`lib/fonts.ts`](lib/fonts.ts) and [`app/layout.tsx`](app/layout.tsx). Hero copy lives in `siteConfig.hero` in [`lib/site-config.ts`](lib/site-config.ts).

Type scale: [`TYPOGRAPHY.md`](TYPOGRAPHY.md) and [`lib/typography.ts`](lib/typography.ts).

## Architecture notes

- **Server Components** by default; client components for header menu, Lenis, GSAP reveals, and contact form.
- **Motion:** Lenis and ScrollTrigger are disabled when `prefers-reduced-motion: reduce`.
- **Contact form:** Validates in the browser; posts to `siteConfig.contact.formAction` when set, otherwise shows a demo success message.
- **FAQ schema:** Emitted only for FAQ entries without `[Owner:` placeholders.

## Pre-launch checklist

See [PROJECT_BRIEF.md](PROJECT_BRIEF.md) — replace placeholders, set site URL, wire the form, and verify real business facts in visible content and JSON-LD.

## License

Private application — add your license if you open-source this project.