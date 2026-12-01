# Project brief

## Repository audit (2026-11-15)

| Source | Finding |
|--------|---------|
| Workspace files at kickoff | Empty except `.git` (no commits, no business docs) |
| Parent folder name | `upstegy_website` — **unverified** working folder name only; not used as brand copy |
| Read-only instructions | None |
| Assets / logo / photography | None supplied |
| Blog / resources content | None — **no blog route** in v1 |

## Business (owner must complete)

| Field | Status |
|-------|--------|
| Legal / marketing name | Placeholder: `Your Business Name` in `lib/site-config.ts` |
| Industry / niche | **Unknown — owner to specify** |
| Offerings | Three placeholder services in config |
| Service area / address | Placeholders; `isLocalBusiness` is `false` until verified |
| Contact email / phone | Placeholders |
| Form delivery endpoint | Empty — demo submit only |
| Social profiles | Empty array |
| Proof points (reviews, stats, awards) | **Not invented** — placeholder list only |

## Audience & goals (assumptions)

- **Audience:** People evaluating whether to hire or buy from a service-oriented business.
- **Primary conversion:** Submit the contact form (or email).
- **Secondary:** Understand services, trust signals, and fit (About + FAQ).

## Proposed site structure

| Route | Purpose |
|-------|---------|
| `/` | Positioning, benefits, service preview, CTA |
| `/about` | Mission, values, who you serve |
| `/services` | Offerings and scope |
| `/faq` | Common questions (GEO-friendly Q&A) |
| `/contact` | Form + alternate contact |

## Primary user journey

1. Land on **Home** → scan value proposition and services teaser  
2. **Services** or **About** → build context  
3. **FAQ** → resolve objections  
4. **Contact** → conversion  

## Page hierarchy & design (implemented)

1. **Navigation** — primary links + visible Contact CTA (`Header`)
2. **Hero** — one H1, direct answer, supporting line, primary action (`Hero`)
3. **Main content** — `QuestionSection` blocks with question-style H2s
4. **Direct answers** — `answer-lead` typography immediately under each question heading
5. **Proof** — `proofBlock` with verifiable bullet list only (no invented claims)
6. **FAQ** — home preview + `/faq` via shared `FaqList` (consistent copy / JSON-LD)
7. **Footer** — secondary nav, contact, service area

Typography: **[`TYPOGRAPHY.md`](TYPOGRAPHY.md)** + [`lib/typography.ts`](lib/typography.ts) + `.type-*` utilities in `app/globals.css`. Adobe Fonts kit in [`lib/fonts.ts`](lib/fonts.ts). Cursor rule: `.cursor/rules/typography-hierarchy.mdc`. Motion: one optional `RevealSection` on the home page; Lenis respects reduced motion.

## SEO / GEO strategy

- Unique meta title (≤60 chars) and description (≤155 chars) per page via `lib/metadata.ts`
- Canonical URLs and `metadataBase` from `NEXT_PUBLIC_SITE_URL`
- `robots.ts` + `sitemap.ts` for indexable static routes
- JSON-LD: `Organization`, `WebSite` (layout); per-page `WebPage` + `BreadcrumbList`; `FAQPage` only when FAQ answers have no `[Owner:` placeholders
- Question-style headings where they clarify intent; direct answers before detail
- No fabricated ratings, hours, prices, or addresses in copy or schema

## Search topics to answer (once copy is real)

- What does [business] do?
- Who is it for?
- What services are offered?
- How do I start / contact you?
- Where do you operate?

## Owner TODO before launch

1. Replace all `[Owner: …]` strings in `lib/site-config.ts`
2. Set `NEXT_PUBLIC_SITE_URL` in `.env` (see `.env.example`)
3. Add `contact.formAction` or a Server Action / API route
4. Set `isLocalBusiness: true` and real address only if applicable; then review schema in `lib/schema/builders.ts`
5. Add logo, favicon, and real OG artwork if desired (default OG is generated)
6. Add privacy policy link in footer if you collect form data
7. Remove or rewrite developer hints on pages (e.g. references to `site-config.ts`) if you prefer a polished public face

## Assumptions documented

- Generic service-business scaffold; industry not specified
- English (`en-US`) primary locale
- No e-commerce, booking, or authenticated areas in v1