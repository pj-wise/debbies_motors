/**
 * FAQ, from the existing site. Answers are kept in substance, with light
 * grammar fixes only. The original "Prices" entry is presented as the rate
 * cards instead.
 */

export type FaqItem = { id: string; question: string; answer: string[] };

export const faq: FaqItem[] = [
  {
    id: "how-to-start",
    question: "How do we begin working together?",
    answer: [
      "Send an email and you will receive a new customer registration form. Once you are registered, I will contact you to get a sense of the work you are requesting.",
    ],
  },
  {
    id: "payment",
    question: "Which payment methods are accepted?",
    answer: [
      "All major credit cards are accepted, including Visa, MasterCard and American Express.",
    ],
  },
  {
    id: "speak-to-mechanic",
    question: "If I call, will I speak directly with my mechanic?",
    answer: [
      "Probably not. I try to focus only on the work. Calls are usually forwarded to a person who will take your message and schedule the best time to call you back. A 24/7 voicemail is also available.",
    ],
  },
  {
    id: "location",
    question: "Can you work in any location?",
    answer: [
      "I normally work within 15 miles of Beverly Hills. Please get in touch about other locations.",
    ],
  },
  {
    id: "estimates",
    question: "Do you charge for estimates?",
    answer: ["Yes. Estimates are charged as consultation services."],
  },
];
