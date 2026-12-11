/**
 * Business facts. Everything here comes from the client brief or the existing
 * site. Anything unknown is an explicit [[TODO]] — never invent details.
 */

export const TODO = (what: string) => `[[TODO: ${what}]]` as const;

export const site = {
  name: "Debbie Motors",
  tagline: "Automobile Services",
  /** Assumed production origin — confirm before launch. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.debbiemotors.com",
  foundingYear: 2016,
  description:
    "Independent Ferrari, Lamborghini and exotic Italian car specialist in Beverly Hills since 2016: restoration, diagnostics, inspections and mobile service.",
  founderName: TODO("founder's full name"),
  email: "info@debbiemotors.com",
  phone: { display: "(310) 600-5603", href: "tel:+13106005603", e164: "+1-310-600-5603" },
  hours: TODO("business hours, e.g. Mon–Fri 9am–6pm, by appointment"),
  serviceRadius: "15 miles around Beverly Hills",
  workshop: {
    label: "Workshop",
    locality: "Beverly Hills",
    region: "CA",
    country: "US",
    note: "By appointment only",
    streetAddress: TODO("Beverly Hills street address, if it should be published"),
  },
  mailing: {
    label: "Mailing address",
    streetAddress: "1420 Rosecrans Ave, Unit 400",
    locality: "Gardena",
    region: "CA",
    postalCode: "90249",
    country: "US",
  },
  registrations: [
    { label: "CA Reg.", value: "#AC102897070" },
    { label: "B.A.R.", value: "#ARD289420" },
  ],
  memberships: ["iATN member since 2013"],
  social: [
    { label: "Facebook", href: "https://www.facebook.com/debbiemotors" },
    { label: "Instagram", href: "https://www.instagram.com/debbiemotors/" },
    { label: "iATN", href: TODO("iATN member profile URL") },
  ],
  paymentMethods: ["Visa", "MasterCard", "American Express"],
} as const;

export type NavItem = { href: string; label: string };

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/rates", label: "Rates & FAQ" },
  { href: "/contact", label: "Contact" },
];

/** Secondary links (footer "Specialisms" column, sitemap). */
export const specialismNav: NavItem[] = [
  { href: "/marques", label: "All marques" },
  { href: "/marques/ferrari", label: "Ferrari specialist" },
  { href: "/marques/lamborghini", label: "Lamborghini specialist" },
  { href: "/marques/bugatti", label: "Bugatti specialist" },
  { href: "/service-area", label: "Service area" },
];

export const bookingCta = { href: "/contact#inquiry", label: "Book a Consultation" } as const;

export const isTodo = (value: string) => value.startsWith("[[TODO");
