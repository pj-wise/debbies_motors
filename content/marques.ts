/**
 * Marques serviced. These are the three badges the client displayed on the original site;
 * the logos are shown at the client's request, always with the non-affiliation notice.
 *
 * Landing-page copy is composed only from established facts (services, rates,
 * service radius, founder history). It names no customer cars or specific models, and
 * claims no factory accreditation.
 */

export type MarqueId = "ferrari" | "lamborghini" | "bugatti";

export type MarqueFaq = { question: string; answer: string };

export type Marque = {
  id: MarqueId;
  name: string;
  href: string;
  /** <title> (the layout template appends " · Debbie Motors"). */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  /** Editorial paragraphs. */
  body: string[];
  /** Services that matter most for this marque, keyed to service pillar ids. */
  focus: { pillar: string; title: string; text: string }[];
  faqs: MarqueFaq[];
  /** Search phrases the page is written for (documentation only, see SEO.md). */
  keywords: string[];
};

const independent =
  "No. Debbie Motors is an independent specialist and is not affiliated with, authorised by or endorsed by the manufacturer.";

const rates =
  "Consultation is from $355/hour, by appointment only. Mechanical and technical assistance is from $395/hour for registered customers. Estimates are charged as consultation services.";

const mobile =
  "Yes. Mobile assistance normally covers 15 miles around Beverly Hills, including Bel Air, Holmby Hills, West Hollywood, Brentwood, Santa Monica and the Hollywood Hills. Other locations are available on request.";

export const marques: Marque[] = [
  {
    id: "ferrari",
    name: "Ferrari",
    href: "/marques/ferrari",
    metaTitle: "Ferrari Specialist in Beverly Hills, CA",
    metaDescription:
      "Independent Ferrari specialist in Beverly Hills: classic and modern Ferrari diagnostics, restoration, pre-purchase inspections and mobile service. By appointment.",
    eyebrow: "Marque · Ferrari",
    h1: "Independent Ferrari specialist in Beverly Hills.",
    lead: "Diagnosis, restoration and pre-purchase inspection for classic and modern Ferraris across Beverly Hills and West Los Angeles. By appointment, with a personal relationship to both the owner and the car.",
    body: [
      "Debbie Motors was founded in Beverly Hills in 2016 by a mechanic who has worked on restoration projects for Italian super sport cars in the United States since 2010, and who grew up in a family of craftsmen, mechanics and blacksmiths.",
      "From older Ferraris with vintage electrical systems to later cars with complex on-board networks, the approach is the same. Read the blueprints, electronic diagrams and engineering specifications, and understand the fault before a part is replaced.",
    ],
    focus: [
      {
        pillar: "acquisition",
        title: "Ferrari pre-purchase inspection",
        text: "An independent inspection before you buy, with importation paperwork and US and California smog compliance if the car is coming from abroad.",
      },
      {
        pillar: "diagnostics",
        title: "Diagnostics & electronics",
        text: "Factory diagnostic tools, OBD and CAN network diagnosis, and immobilizer and climate control servicing.",
      },
      {
        pillar: "restoration",
        title: "Restoration & custom work",
        text: "Restoration of exotic Italian sports cars and considered modifications, plus a parts locator for hard-to-find components.",
      },
      {
        pillar: "mobile",
        title: "Mobile & event support",
        text: "Mobile assistance and road and event support within 15 miles of Beverly Hills.",
      },
    ],
    faqs: [
      {
        question: "Do you carry out pre-purchase inspections on Ferraris?",
        answer:
          "Yes. Pre-purchase inspection is a core service. If the car is being imported, importation paperwork and US and California smog compliance can be handled as well.",
      },
      {
        question: "Do you work on classic Ferraris as well as modern ones?",
        answer:
          "Yes. The workshop covers vintage electrical systems through to modern factory diagnostics, CAN networks, immobilizers and climate control.",
      },
      { question: "Can you service my Ferrari at my home in Los Angeles?", answer: mobile },
      { question: "How much does Ferrari service cost?", answer: rates },
      { question: "Are you affiliated with Ferrari?", answer: independent },
    ],
    keywords: [
      "Ferrari specialist Beverly Hills",
      "independent Ferrari mechanic Los Angeles",
      "classic Ferrari service Beverly Hills",
      "Ferrari pre-purchase inspection Los Angeles",
    ],
  },
  {
    id: "lamborghini",
    name: "Lamborghini",
    href: "/marques/lamborghini",
    metaTitle: "Lamborghini Specialist in Beverly Hills, CA",
    metaDescription:
      "Independent Lamborghini specialist in Beverly Hills: advanced diagnostics, electronics, pre-purchase inspections, custom work and mobile service across West LA. By appointment.",
    eyebrow: "Marque · Lamborghini",
    h1: "Independent Lamborghini specialist in Beverly Hills.",
    lead: "Methodical diagnostics, electronics and pre-purchase inspection for Lamborghini owners in Beverly Hills and West Los Angeles. By appointment only.",
    body: [
      "An exotic Italian car deserves a diagnosis, not a guess. Debbie Motors combines factory diagnostic tools with the ability to read electronic diagrams and engineering specifications, so faults are understood at the component level.",
      "Founded in Beverly Hills in 2016, the workshop takes on exotic automobile projects with a personal relationship to the customer and the car, from immobilizer and climate control faults to custom modifications.",
    ],
    focus: [
      {
        pillar: "diagnostics",
        title: "Lamborghini diagnostics",
        text: "OBD, CAN and FlexRay network diagnosis with factory diagnostic tools; immobilizer and climate control servicing.",
      },
      {
        pillar: "acquisition",
        title: "Pre-purchase inspection",
        text: "An independent inspection before you commit, plus importation paperwork and California smog compliance.",
      },
      {
        pillar: "restoration",
        title: "Custom modifications",
        text: "Considered custom vehicle modifications and restoration work, with a parts locator for rare components.",
      },
      {
        pillar: "mobile",
        title: "Mobile service",
        text: "Mobile assistance, complete car service and road and event support within 15 miles of Beverly Hills.",
      },
    ],
    faqs: [
      {
        question: "Can you diagnose electrical faults on a Lamborghini?",
        answer:
          "Yes. Diagnostics and electronics are a core pillar, covering OBD, CAN and FlexRay networks, factory diagnostic tools, immobilizers and climate control.",
      },
      {
        question: "Do you inspect Lamborghinis before purchase?",
        answer:
          "Yes. Pre-purchase inspection is offered, along with importation paperwork and US and California smog compliance.",
      },
      { question: "Do you offer mobile Lamborghini service in Los Angeles?", answer: mobile },
      { question: "What are your rates?", answer: rates },
      { question: "Are you affiliated with Lamborghini?", answer: independent },
    ],
    keywords: [
      "Lamborghini specialist Beverly Hills",
      "independent Lamborghini mechanic Los Angeles",
      "Lamborghini diagnostics Los Angeles",
      "Lamborghini pre-purchase inspection",
    ],
  },
  {
    id: "bugatti",
    name: "Bugatti",
    href: "/marques/bugatti",
    metaTitle: "Bugatti Service & Diagnostics, Beverly Hills",
    metaDescription:
      "Independent Bugatti consultation, diagnostics, pre-purchase inspection and road and event support in Beverly Hills and Los Angeles. Discreet, by appointment only.",
    eyebrow: "Marque · Bugatti",
    h1: "Bugatti consultation and diagnostics in Beverly Hills.",
    lead: "Discreet, appointment-only consultation, diagnostics and road and event support for Bugatti owners in Beverly Hills and Los Angeles.",
    body: [
      "At this level, the first step is a conversation. Consultations run by appointment, from $355/hour, and set out the work before anything is touched.",
      "Debbie Motors brings factory diagnostic tools, electronic network diagnosis and wide experience from the motor sport world, with mobile and event support within 15 miles of Beverly Hills.",
    ],
    focus: [
      {
        pillar: "diagnostics",
        title: "Diagnostics & electronics",
        text: "Factory diagnostic tools and OBD, CAN and FlexRay network diagnosis.",
      },
      {
        pillar: "acquisition",
        title: "Acquisition support",
        text: "Pre-purchase inspection, importation paperwork and US and California smog compliance.",
      },
      {
        pillar: "mobile",
        title: "Road & event support",
        text: "Mobile assistance and support for road and event days within 15 miles of Beverly Hills.",
      },
    ],
    faqs: [
      {
        question: "How do we begin working together on a Bugatti?",
        answer:
          "Send an email and you will receive a new customer registration form. Once you are registered, a consultation is scheduled to understand the work.",
      },
      {
        question: "Do you provide support at events?",
        answer:
          "Yes. Road and event support is offered, normally within 15 miles of Beverly Hills; other locations on request.",
      },
      { question: "What are your rates?", answer: rates },
      { question: "Are you affiliated with Bugatti?", answer: independent },
    ],
    keywords: [
      "Bugatti specialist Beverly Hills",
      "Bugatti service Los Angeles",
      "Bugatti pre-purchase inspection",
      "exotic car consultation Beverly Hills",
    ],
  },
];

export const getMarque = (id: MarqueId) => marques.find((m) => m.id === id)!;

export const marqueDisclaimer =
  "Debbie Motors is an independent specialist and is not affiliated with, authorised by or endorsed by Ferrari, Lamborghini or Bugatti. Marque names and logos are trademarks of their respective owners and are used only to identify the vehicles serviced.";
