# SEO

How the site targets two kinds of search: **the marques** (Ferrari, Lamborghini, Bugatti) and **the area** (Beverly Hills and West Los Angeles). It also lists what can only be done off-site.

## Pages and the searches they are written for

| URL                                         | Primary intent                                                                                                                 |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `/`                                         | Ferrari / exotic car specialist Beverly Hills                                                                                  |
| `/marques`                                  | Ferrari, Lamborghini & Bugatti specialist (hub)                                                                                |
| `/marques/ferrari`                          | Ferrari specialist / independent Ferrari mechanic Beverly Hills & LA, classic Ferrari service, Ferrari pre-purchase inspection |
| `/marques/lamborghini`                      | Lamborghini specialist / diagnostics Beverly Hills & LA                                                                        |
| `/marques/bugatti`                          | Bugatti service, consultation, pre-purchase inspection                                                                         |
| `/service-area`                             | Exotic car service in Bel Air, Holmby Hills, West Hollywood, Brentwood, Santa Monica… (15-mile radius)                         |
| `/services`, `/rates`, `/about`, `/contact` | Service, price, trust and booking intents                                                                                      |

Keyword lists per marque live in `content/marques.ts` (`keywords`, documentation only, never rendered or stuffed into meta tags).

## On-page

- Unique `<title>` (≤ ~65 chars) and meta description (≤ ~165) per page, canonical URLs, Open Graph and Twitter cards with a generated image per page.
- One H1 per page; numbered H2 sections; visible breadcrumbs on all interior pages.
- Internal linking: home lead links to the Ferrari and Lamborghini pages; the "Marques serviced" band links to each marque; the footer has a Specialisms column; marque pages cross-link to each other, `/services` anchors and `/service-area`.
- Location signals: `geo.*`/`ICBM` meta, neighbourhoods named on `/service-area` with computed distances (`lib/geo.ts`).

## Structured data (JSON-LD, from `lib/jsonld.ts`)

- Every page: `AutoRepair` (name, phone, email, Beverly Hills locality, geo, `areaServed` as GeoCircle + cities + 19 neighbourhoods, `knowsAbout` marques, offer catalogue, hourly prices, payment methods, `sameAs` Facebook/Instagram) and `WebSite`.
- Interior pages: `BreadcrumbList`.
- `/marques/*`: `Service` (provider → business) and `FAQPage`.
- `/rates`, `/service-area`: `FAQPage`.

Note that Google now shows FAQ rich results only for a narrow set of sites, so `FAQPage` is mainly for other engines and AI answers; the visible FAQ content is what really ranks.

## Technical

Static prerendering, Lighthouse SEO 100, `sitemap.xml` (with priorities and lastModified; bump `CONTENT_UPDATED` in `app/sitemap.ts` on material edits), `robots.txt`, web manifest, apple-touch icon, 512px logo for the knowledge panel.

## Off-site: the biggest lever for local search (owner action)

1. **Google Business Profile.** Claim/verify it. Primary category _Auto repair shop_; add _Car repair and maintenance service_ etc. As a service-area business with an appointment-only workshop, hide the street address and set the service areas listed on `/service-area`. Use exactly the same name, phone and website as the site. Add the services, photos, and post occasionally.
2. **Reviews.** Ask real customers to review on Google. Do not add review markup or testimonials to the site until there are real ones to show (never fabricated).
3. **Consistent citations (NAP).** Apple Business Connect, Bing Places, Yelp, BBB, iATN profile, Facebook and Instagram "about" fields: same name, phone, URL.
4. **Search Console and Bing Webmaster Tools.** Verify the domain, submit `/sitemap.xml`, request indexing of the marque pages. Check the Performance report after 4–8 weeks for which queries surface.
5. **Links.** Local clubs and events (Ferrari Club of America Pacific Region, concours events), parts suppliers, and press: genuine mentions linking to the relevant marque page.
6. **Content over time.** Real project write-ups (with owner permission) on each marque page would be the strongest addition; the site does not invent any.

## Placeholders that affect SEO

- Street address (needed only if the workshop should appear as a storefront; otherwise keep it hidden).
- Business hours: once known, add `openingHoursSpecification` to `businessSchema()` in `lib/jsonld.ts` and set the same hours on the Google Business Profile.
- iATN profile URL (adds to `sameAs`).
