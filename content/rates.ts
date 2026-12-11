/** Rates, verbatim from the existing site's FAQ "Prices" entry and the brief. */

export type Rate = {
  id: string;
  label: string;
  title: string;
  amount: number;
  unit: string;
  qualifier: "From";
  conditions: string[];
  includes: string;
};

export const rates: Rate[] = [
  {
    id: "consultation",
    label: "Rate 01",
    title: "Consultation",
    amount: 355,
    unit: "hour",
    qualifier: "From",
    conditions: ["By appointment only"],
    includes: "Estimates are charged as consultation services.",
  },
  {
    id: "mechanical",
    label: "Rate 02",
    title: "Mechanical & Technical Assistance",
    amount: 395,
    unit: "hour",
    qualifier: "From",
    conditions: ["Registered customers", "By appointment only"],
    includes: "New customers register first. Ask for a registration form.",
  },
];

/** Spec-sheet terms shown under the rate cards. */
export const rateTerms: { term: string; value: string }[] = [
  { term: "Estimates", value: "Charged as consultation services" },
  { term: "New customers", value: "Registration form required before mechanical work" },
  { term: "Payment", value: "All major credit cards: Visa, MasterCard, American Express" },
  {
    term: "Service area",
    value: "Normally 15 miles around Beverly Hills; other locations on request",
  },
];

export const formatRate = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
