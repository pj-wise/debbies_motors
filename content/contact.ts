/** The three contact pathways. Instructions are derived from the existing "Contact Me" copy. */

export type PathwayId = "inquiry" | "careers" | "references";

export type Pathway = {
  id: PathwayId;
  number: string;
  tab: string;
  title: string;
  intro: string;
  steps: string[];
};

export const pathways: Pathway[] = [
  {
    id: "inquiry",
    number: "01",
    tab: "General Inquiry",
    title: "Consultations & general inquiries",
    intro:
      "Tell us about the car and what it needs. You'll receive a new customer registration form, and once you're registered we'll be in touch to understand the work.",
    steps: [
      "Send this form, or email info@debbiemotors.com",
      "Complete the new customer registration form",
      "We schedule a consultation (by appointment only)",
    ],
  },
  {
    id: "careers",
    number: "02",
    tab: "Careers",
    title: "Join the team",
    intro:
      "Debbie Motors is always seeking excellent candidates. Send your CV with a brief statement of your accomplishments and experience.",
    steps: [
      "Attach your CV (PDF or Word, up to 5 MB)",
      "Add a brief statement of accomplishments and experience",
      "Have three references ready, then submit them in the References tab",
    ],
  },
  {
    id: "references",
    number: "03",
    tab: "References",
    title: "References & submissions",
    intro:
      "Applications are considered with the names of three references. Candidates, or referees on a candidate's behalf, can submit them here.",
    steps: [
      "Enter the candidate's name and email exactly as used on the application",
      "Provide three references with a way to reach each",
      "Add any supporting notes or links",
    ],
  },
];
