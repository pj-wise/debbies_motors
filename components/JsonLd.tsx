import { servicePillars } from "@/content/services";
import { rates } from "@/content/rates";
import { isTodo, site } from "@/content/site";

/** AutoRepair (a LocalBusiness subtype) structured data for the whole site. */
export function BusinessJsonLd() {
  const sameAs = site.social.map((s) => s.href).filter((h) => !isTodo(h));
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/icon.svg`,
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
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: { "@type": "GeoCoordinates", latitude: 34.0736, longitude: -118.4004 },
      geoRadius: "24140",
    },
    paymentAccepted: site.paymentMethods.join(", "),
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

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
