/**
 * Schema.org structured data builders. Everything here is derived from the
 * typed content files, so the markup can never drift from what the page shows.
 */
import { areasServed, serviceCentre, serviceRadiusMiles } from "@/content/areas";
import { faq } from "@/content/faq";
import { marques, type Marque } from "@/content/marques";
import { rates } from "@/content/rates";
import { servicePillars } from "@/content/services";
import { isTodo, site } from "@/content/site";

export const businessId = `${site.url}/#business`;
const websiteId = `${site.url}/#website`;
const abs = (path: string) => new URL(path, site.url).toString();

export type Crumb = { name: string; path: string };

export function businessSchema() {
  const sameAs = site.social.map((s) => s.href).filter((h) => !isTodo(h));
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": businessId,
    name: site.name,
    alternateName: `${site.name} Automobile Services`,
    description: site.description,
    slogan: "Specialist care for exotic Italian automobiles.",
    url: site.url,
    image: abs("/opengraph-image"),
    logo: abs("/images/logo-512.png"),
    email: site.email,
    telephone: site.phone.e164,
    foundingDate: String(site.foundingYear),
    // Beverly Hills workshop. Street address intentionally omitted until provided.
    address: {
      "@type": "PostalAddress",
      addressLocality: site.workshop.locality,
      addressRegion: site.workshop.region,
      addressCountry: site.workshop.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: serviceCentre.lat,
      longitude: serviceCentre.lng,
    },
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: serviceCentre.lat,
          longitude: serviceCentre.lng,
        },
        geoRadius: String(Math.round(serviceRadiusMiles * 1609.34)),
      },
      { "@type": "City", name: "Beverly Hills" },
      { "@type": "City", name: "Los Angeles" },
      ...areasServed.map((a) => ({ "@type": "Place", name: `${a.name}, CA` })),
    ],
    knowsAbout: [
      ...marques.map((m) => m.name),
      "Exotic Italian sports car restoration",
      "Classic car electrical systems",
      "Vintage LUCAS electronics",
      "CAN and FlexRay network diagnostics",
      "Pre-purchase inspection",
      "Vehicle importation",
      "California smog compliance",
    ],
    paymentAccepted: site.paymentMethods.join(", "),
    currenciesAccepted: "USD",
    priceRange: "From $355 per hour",
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: servicePillars.map((p) => ({
        "@type": "OfferCatalog",
        name: p.title,
        itemListElement: p.capabilities.map((c) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: c.name },
        })),
      })),
    },
    makesOffer: rates.map((r) => ({
      "@type": "Offer",
      name: r.title,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        minPrice: r.amount,
        priceCurrency: "USD",
        unitCode: "HUR",
      },
      description: r.conditions.join(", "),
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: site.name,
    inLanguage: "en-US",
    publisher: { "@id": businessId },
  };
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export const siteFaqSchema = () =>
  faqSchema(faq.map((f) => ({ question: f.question, answer: f.answer.join(" ") })));

/** A marque landing page: the specialist service it describes, plus its FAQ. */
export function marqueServiceSchema(m: Marque) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(m.href)}#service`,
    name: `${m.name} service and diagnostics`,
    serviceType: `Independent ${m.name} specialist`,
    description: m.metaDescription,
    url: abs(m.href),
    provider: { "@id": businessId },
    areaServed: [
      { "@type": "City", name: "Beverly Hills" },
      { "@type": "City", name: "Los Angeles" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${m.name} services`,
      itemListElement: m.focus.map((f) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: f.title, description: f.text },
      })),
    },
  };
}
