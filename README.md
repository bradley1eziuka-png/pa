# Painting P.A. website

Pittsburgh residential and commercial painting site (TanStack Start + Tailwind).

```bash
npm install
npm run dev        # preview
npm run build      # production build (generates robots.txt / sitemap first)
npm run typecheck && npm run lint
npm run check      # lists launch blockers
```

Config: `src/config/site.config.json` (schema: `src/config/schema.ts`). Copy: `src/config/defaults.ts`,
`src/lib/services-data.ts`. Photos: `src/lib/media.ts`, `docs/media-notes.md`.

## Before launch

1. Estimate form: submits to Formspree (`FORMSPREE_ENDPOINT` in `src/lib/form-submit.ts`). Confirm the Formspree form is verified and notifications go to the owner.
2. Buy a domain, set `seo.siteUrl`. Until then the site is `noindex` and robots.txt disallows all.
3. Confirm photo attribution, the Facebook URL, a ZIP/address display decision, and a valid Google Business Profile URL.
4. Add a privacy policy / terms (none exist yet).
