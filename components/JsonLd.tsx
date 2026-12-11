import { businessSchema, websiteSchema } from "@/lib/jsonld";

/** Serialise one or more schema.org objects into a JSON-LD script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Sitewide: the business (AutoRepair) and the website. */
export function BusinessJsonLd() {
  return <JsonLd data={[businessSchema(), websiteSchema()]} />;
}
