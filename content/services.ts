/**
 * Service pillars. Capabilities come from the existing site's three service
 * columns and the client brief, regrouped into five scannable pillars.
 */

export type PillarIcon = "diagnostics" | "vintage" | "restoration" | "acquisition" | "mobile";

export type Capability = { name: string; detail?: string };

export type ServicePillar = {
  id: string;
  number: string;
  title: string;
  icon: PillarIcon;
  /** One line, used on the home page index. */
  summary: string;
  /** Short paragraph on the Services page. */
  description: string;
  capabilities: Capability[];
};

export const servicePillars: ServicePillar[] = [
  {
    id: "diagnostics",
    number: "01",
    title: "Diagnostics & Electronics",
    icon: "diagnostics",
    summary: "Factory-level fault finding across every generation of on-board electronics.",
    description:
      "Methodical diagnosis using factory tools alongside the ability to read blueprints, electronic diagrams and engineering specifications, so the fault is understood before a part is replaced.",
    capabilities: [
      { name: "OBD car diagnostics" },
      { name: "CAN & FlexRay networks" },
      { name: "Factory diagnostic tools" },
      { name: "Immobilizer servicing" },
      { name: "Climate control servicing" },
      { name: "Wheel alignment" },
    ],
  },
  {
    id: "vintage",
    number: "02",
    title: "Vintage Systems",
    icon: "vintage",
    summary: "Vintage LUCAS electronics and period-correct electrical work.",
    description:
      "Older Italian cars carry electrical systems of their era. They are diagnosed and repaired on their own terms, not around them.",
    capabilities: [
      { name: "Vintage LUCAS electronics" },
      { name: "Period-correct electrical work" },
    ],
  },
  {
    id: "restoration",
    number: "03",
    title: "Restoration & Custom",
    icon: "restoration",
    summary: "Exotic Italian restorations and considered custom modifications.",
    description:
      "Restoration work on exotic Italian sports cars, and custom modifications undertaken with a personal relationship to both the owner and the car.",
    capabilities: [
      { name: "Exotic Italian restorations" },
      { name: "Custom vehicle modifications" },
      { name: "Parts locator" },
    ],
  },
  {
    id: "acquisition",
    number: "04",
    title: "Acquisition & Compliance",
    icon: "acquisition",
    summary: "Pre-purchase inspections, importation paperwork and California smog.",
    description:
      "Support before and after you buy, from an independent inspection to the paperwork that brings a car into the country and keeps it road-legal in California.",
    capabilities: [
      { name: "Pre-purchase inspection" },
      { name: "Importation paperwork" },
      { name: "US & California smog compliance" },
    ],
  },
  {
    id: "mobile",
    number: "05",
    title: "Mobile & Events",
    icon: "mobile",
    summary: "Mobile assistance and road and event support.",
    description:
      "The workshop can come to the car. Mobile service normally covers 15 miles around Beverly Hills; other locations by request.",
    capabilities: [
      { name: "Mobile assistance" },
      { name: "Complete car service" },
      { name: "Road & events support" },
    ],
  },
];
