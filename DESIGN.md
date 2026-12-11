# Debbie Motors — Design Notes

**Direction:** a coachbuilder's atelier crossed with an auction catalogue. Ivory paper, ink-black type,
hairline rules, numbered sections, and one disciplined racing red. Restrained, editorial, and patient.

## 1. Tokens (defined in `app/globals.css` → Tailwind v4 `@theme`)

### Colour

| Token           | Hex       | Use                                                       |
| --------------- | --------- | --------------------------------------------------------- |
| `ivory`         | `#F4EFE6` | Page background                                           |
| `paper`         | `#EAE2D3` | Alternate section / card background                       |
| `ink`           | `#1C1A17` | Body text, headings on light backgrounds                  |
| `stone`         | `#5C554C` | Secondary text, captions                                  |
| `rule`          | `#CFC5B4` | Hairline rules on light backgrounds                       |
| `charcoal`      | `#211E1B` | Dark sections, header after scroll, footer                |
| `charcoal-rule` | `#3A3530` | Hairlines on dark backgrounds                             |
| `ivory-muted`   | `#BDB5A8` | Secondary text on charcoal                                |
| `rosso`         | `#B3141C` | CTAs, active-page marker, small accents (never body copy) |
| `rosso-deep`    | `#94111A` | CTA hover/pressed                                         |
| `brass`         | `#7A5B2E` | Catalogue labels / numerals on light backgrounds          |
| `brass-light`   | `#C8A970` | Catalogue labels on charcoal                              |

**WCAG 2.2 contrast (measured):**

| Pair                                  | Ratio         | Result                                                                                                |
| ------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------- |
| ink on ivory                          | 15.2 : 1      | AAA                                                                                                   |
| stone on ivory / paper                | 6.4 / 5.7 : 1 | AA                                                                                                    |
| rosso on ivory / paper                | 6.0 / 5.4 : 1 | AA (small text OK)                                                                                    |
| ivory on rosso (button)               | 6.0 : 1       | AA                                                                                                    |
| ivory on rosso-deep (hover)           | 7.8 : 1       | AAA                                                                                                   |
| brass on ivory                        | ≈ 5.0 : 1     | AA (darkened from #8A6A3B, which failed at 4.36)                                                      |
| ivory on charcoal                     | 14.5 : 1      | AAA                                                                                                   |
| brass-light / ivory-muted on charcoal | 7.4 / 8.2 : 1 | AAA                                                                                                   |
| rosso on charcoal                     | 2.4 : 1       | **fails → red is never used as text on dark**; only as a button fill with ivory text                  |
| hero text over image                  | ≥ 12 : 1      | Text sits on a ≥ 88 % charcoal scrim on desktop; on mobile it sits on solid charcoal, below the photo |

### Typography (loaded with `next/font/google`, self-hosted at build)

- **Display:** Cormorant Garamond 500/600 (+ italic): high-contrast, engraved, catalogue-like.
- **Body/UI:** Manrope (variable): clean, slightly technical.
- **Labels:** Manrope 600, uppercase, `0.18em` tracking, 0.75rem: the "01 / Diagnostics" catalogue voice.
- Figures in rates use `tabular-nums`.

| Step      | Size (fluid)                | Line-height | Use                  |
| --------- | --------------------------- | ----------- | -------------------- |
| `display` | clamp(2.75rem → 5.5rem)     | 1.0         | Home hero            |
| `h1`      | clamp(2.5rem → 4.25rem)     | 1.05        | Page titles          |
| `h2`      | clamp(2rem → 3rem)          | 1.1         | Section titles       |
| `h3`      | clamp(1.5rem → 1.875rem)    | 1.2         | Pillar / card titles |
| `lead`    | clamp(1.125rem → 1.3125rem) | 1.6         | Intro paragraphs     |
| `base`    | 1rem                        | 1.7         | Body                 |
| `sm`      | 0.875rem                    | 1.6         | Captions, meta       |
| `label`   | 0.75rem                     | 1.4         | Small-caps labels    |

### Spacing and layout

- 4px base (Tailwind default). Section rhythm is `py-20 md:py-28 lg:py-32` (`--spacing-section`).
- Content container is `max-w-[76rem]` with `px-5 sm:px-8 lg:px-12` gutters. Prose measure is `max-w-[62ch]`.
- Hairlines are 1px `rule`. Section heads sit on a top hairline with the number at left (`01`) and the label at right.
- Radius: 0 to 2px. Square corners keep the catalogue feel.
- Texture: a 2–3 % SVG fractal-noise "paper grain" on `body`, a single inline data URI.

### Motion

- **Hero load sequence:** the headline reveals line by line behind a mask, the lead text and CTAs fade up in a stagger, the eyebrow rule draws in red, and the photo settles from a 1.12× scale over 3s.
- **Scroll-driven (CSS `animation-timeline`, no JS):** section rules draw left-to-right, the founder photo wipes up from the bottom, the "2016" outline numeral and engine sketches drift, the hero photo moves in parallax, rate figures roll like an odometer, timeline markers pop in, a capability strip slides with scroll (never auto-plays), and the footer wordmark rises into view.
- **Hover:** buttons fill from the left, link underlines sweep in, and service rows draw a red rule while the icon box fills charcoal.
- **Page transitions:** React `<ViewTransition>` gives a soft fade-and-rise between pages, with the header anchored.
- All of it is gated on `prefers-reduced-motion: no-preference`, and the scroll effects render statically in browsers without scroll timelines.

### Motion (base)

- A gentle fade-and-rise (`12px`, 700 ms) on `.reveal` elements, done with **CSS scroll-driven animations**
  (`animation-timeline: view()`). It needs no JavaScript and only runs inside
  `@media (prefers-reduced-motion: no-preference)` and `@supports`.
- FAQ accordions use `<details>` with `::details-content` + `interpolate-size` height transitions,
  falling back to an instant open where unsupported.
- The header condenses (shorter height, charcoal fill) after 24 px of scroll.

## 2. Components

`Header` (client) · `MobileMenu` (native `<dialog>`, full-screen) · `Footer` · `Container` · `Section`
· `SectionHeading` (numbered label + title) · `PageIntro` · `ButtonLink` · `ServicePillar`
· `PillarIndex` · `RateCard` · `FAQAccordion` · `ContactTabs` (client, ARIA tabs) · `InquiryForm`
· `CareersForm` · `ReferencesForm` (client, React Hook Form + Zod) · `Wordmark` · `JsonLd`.

## 3. Wireframes

```
HOME
┌──────────────────────────────────────────────────────────────┐
│ [Wordmark]   Home Services About Rates&FAQ Contact  [Book ▸] │ sticky, condenses
├──────────────────────────────────────────────────────────────┤
│▓▓ charcoal ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░ engine photo ░░░░░░░│
│ EST. 2016 · BEVERLY HILLS, CA                                │
│ Specialist care for                                          │ desktop: scrim → photo
│ exotic Italian automobiles.                                  │ mobile: photo band on top,
│ short positioning line                                       │         text on solid charcoal
│ [Book a consultation]  [View services →]                     │
├──────────────────────────────────────────────────────────────┤
│ 01 ───────────────────────────────────── THE WORKSHOP        │
│ Heritage teaser: photo (left) │ pull quote + 2 lines + link  │
├──────────────────────────────────────────────────────────────┤
│ 02 ───────────────────────────────────── SERVICES            │
│ 5 pillars as a numbered index list: icon · title · 1 line → │
├──────────────────────────────────────────────────────────────┤
│ 03 ─── RATES  (charcoal band)                                │
│ [Consultation $355/h]  [Mechanical $395/h]   spec-sheet cards│
├──────────────────────────────────────────────────────────────┤
│ Contact CTA: "Begin with a consultation" + phone + email     │
├──────────────────────────────────────────────────────────────┤
│ Footer: wordmark · addresses · nav · CA REG / B.A.R. numbers │
└──────────────────────────────────────────────────────────────┘

SERVICES:  page intro → sticky pillar index (desktop sidebar / mobile chip row)
           → 5 pillar sections (icon, number, title, description, capability list in 2 cols)
           → CTA
ABOUT:     page intro → editorial 12-col spread (photo 5 cols, story 7 cols, drop cap)
           → timeline strip (Family workshop · 2010 US · 2016 Beverly Hills) → CTA
RATES:     page intro → two spec-sheet rate cards + conditions table → FAQ accordion
CONTACT:   page intro → tabs [General inquiry | Careers | References]
           (each: instructions aside + its own form) → two location cards (Service area / Mailing)
404:       charcoal, engine sketch inverted, "Part not found" + links home and to contact
```

## 4. Mobile rules

- Base styles are mobile-first, checked at 360 / 768 / 1024 / 1440.
- Every tap target is at least 44×44 (`min-h-11`). Nav links in the full-screen menu are 56 px tall.
- Long lists collapse: on mobile each pillar's capability list stays visible but in a single column, the
  Services page index becomes a horizontal chip scroller, FAQ is an accordion, and contact pathways are tabs.
