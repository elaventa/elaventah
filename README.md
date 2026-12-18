# Elaventah — studio website

Static, SEO-first website for **elaventah.com**, built with [Astro](https://astro.build), GSAP and Lenis.
No admin panel and no server: every page is pre-rendered to plain HTML at build time, so it is fast, secure and cheap to host.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:4321 with live reload
npm run build    # production build into dist/
npm run preview  # serve the built dist/ folder
```

## Before going live — edit `src/data/site.ts`

All content lives in one file. Replace the placeholders:

- `email`, `phone`, `whatsapp` (digits only, with country code, e.g. `9198xxxxxxxx`)
- `socials` (Instagram / LinkedIn URLs)
- `location`
- `web3formsKey` (optional): get a free key at web3forms.com to receive contact-form submissions by email. Without it the form opens WhatsApp with the message pre-filled.
- Packages, process steps, services, portfolio projects and FAQs are all in the same file.

## Deploy (pick one, all free for this size)

- **Cloudflare Pages / Netlify / Vercel**: connect the Git repo, build command `npm run build`, output folder `dist`.
- **Quick manual deploy**: run `npm run build` and drag the `dist` folder onto Netlify Drop (app.netlify.com/drop).

Then point `elaventah.com` DNS at the host and turn on HTTPS.

## After launch (SEO checklist)

1. Add the site to Google Search Console and submit `https://elaventah.com/sitemap-index.xml`.
2. Create a Google Business Profile and link it to the site.
3. Test structured data at search.google.com/test/rich-results.
4. Replace the illustrated portfolio covers with real screenshots when available (`src/components/WorkCover.astro`).

## What's inside

| Path | What it is |
| --- | --- |
| `src/data/site.ts` | All editable content |
| `src/data/schema.ts` | JSON-LD helpers (FAQ, breadcrumbs, pages) |
| `src/components/Seo.astro` | Meta tags, Open Graph, Organization schema |
| `src/components/Hero.astro` | Animated handshake hero + gold dust canvas |
| `src/scripts/motion.ts` | Smooth scroll, reveals, magnetic buttons, cursor |
| `src/pages/` | Home, services (6), packages, process, work (3 case studies), about, contact, privacy, 404 |
| `public/` | Logo mark, favicons, OG image, robots.txt, manifest |

SEO features: unique titles/descriptions per page, canonical URLs, Open Graph + Twitter cards, auto sitemap, robots.txt,
JSON-LD for Organization/ProfessionalService, OfferCatalog (packages), Service, FAQPage, HowTo (process), BreadcrumbList,
CreativeWork (case studies); semantic HTML, one H1 per page, alt text, self-hosted fonts, reduced-motion support.
