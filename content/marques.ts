/**
 * Marques shown on the original site's header (as badges). The logos are the
 * manufacturers' trademarks; they are shown at the client's request to indicate
 * the makes serviced, together with a non-affiliation notice.
 */
export const marques = [
  { id: "ferrari", name: "Ferrari" },
  { id: "lamborghini", name: "Lamborghini" },
  { id: "bugatti", name: "Bugatti" },
] as const;

export const marqueDisclaimer =
  "Debbie Motors is an independent specialist and is not affiliated with, authorised by or endorsed by Ferrari, Lamborghini or Bugatti. Marque names and logos are trademarks of their respective owners and are used only to identify the vehicles serviced.";
