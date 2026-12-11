# Debbie Motors: website

Next.js 16 (App Router, TypeScript strict, Cache Components) · Tailwind CSS v4 · React Hook Form + Zod.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run lint · npm run typecheck · npm run format:check
npm run images       # regenerate /public/images from debbie_motors_assets/
```

- **Content** lives in `/content/*.ts` (site facts, services, rates, FAQ, about, contact pathways).
- **Design tokens** live in `app/globals.css` (`@theme`). Rationale is in `DESIGN.md`.
- **Source inventory** is in `CONTENT_INVENTORY.md`.
- **Forms** post to `app/contact/actions.ts`. Delivery is stubbed: see `TODO(email)` (Resend example included).
- Set `NEXT_PUBLIC_SITE_URL` if the production domain isn't `https://www.debbiemotors.com`.

## SEO

See `SEO.md` for the marque and area targeting, the structured data, and the off-site checklist (Google Business Profile, reviews, Search Console).

## Placeholders to fill (search for `[[TODO`)

All of them are in `content/site.ts` and render as dashed badges on the site:

- Founder's full name (About page)
- Business hours (footer, Contact)
- Beverly Hills street address (Contact), if it should be published
- iATN profile URL (footer, JSON-LD `sameAs`)

Marque logos (Ferrari, Lamborghini, Bugatti) are shown at the client's request with a non-affiliation notice (`content/marques.ts`); they are low-resolution crops from the old site, so swap in proper vector files if usable.

Also: the email provider in `app/contact/actions.ts`, a vector logo (`components/Wordmark.tsx` is a typographic stand-in), and confirmation of the production domain.
