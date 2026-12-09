# FlowStack Guide

Independent, English-language B2B SaaS comparison site. Five long-form guides with plan-by-plan
pricing, built with Next.js 16 (App Router, static generation) and deployed on Vercel's free plan.

- Production: https://flowstackguide.vercel.app
- Pricing checked: 9 December 2026

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Node 20+ required.

## Changing affiliate links (the only thing you edit)

Every call to action on the site points at an internal `/go/<key>` URL, and `next.config.ts`
redirects those keys to the vendor URLs in:

```
src/data/affiliates.json
```

Replace a `url` value with your partner link, for example:

```json
"make": {
  "name": "Make",
  "url": "https://www.make.com/en/register?pc=YOUR_PARTNER_ID",
  "status": "affiliate",
  "cta": "Try Make free"
}
```

Commit and redeploy — all five guides, the home page and the footer update at once. No article
contains a hard-coded vendor URL for CTAs.

Current keys: `make`, `elevenlabs`, `meetgeek`, `reclaim`, `timedoctor`.

## Adding a guide

1. Create `src/content/<slug>.tsx` exporting a body component and an optional `faq` array
   (plain-string answers, used for both the page and JSON-LD).
2. Register it in `src/content/index.tsx`.
3. Add its metadata and table of contents to `src/data/articles.ts`.

The dynamic route `src/app/guides/[slug]/page.tsx` statically generates every entry in
`articles.ts`, including per-page metadata, OpenGraph tags, Article/FAQ/Breadcrumb JSON-LD and the
sitemap.

## Structure

```
src/app/            routes: home, /guides, /guides/[slug], /about, /disclosure, /privacy,
                    sitemap.ts, robots.ts
src/components/     header, footer, prose primitives (Verdict, Table, CtaBox, Faq, ...)
src/content/        one file per guide
src/data/           affiliates.json (outbound links), articles.ts (metadata, site config)
public/og/          OpenGraph cards (1200x630), regenerate with scripts/generate_og.py
```

## Deployment

```bash
npx vercel deploy --prod
```

The canonical URL is set in `src/data/articles.ts` (`SITE.url`), overridable with the
`NEXT_PUBLIC_SITE_URL` environment variable.

## Editorial rules

Prices come from the vendor's own pricing page and carry a check date. Vendor claims are
attributed. No invented reviews, ratings or customer counts. Every page carries the affiliate
disclosure required by the FTC (16 CFR Part 255).
