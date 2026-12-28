/** Named clients, supplied by the business. Add a fact only when it is confirmed. */
export type Client = { name: string; note: string; /** What our team did, as confirmed by the business. */ work: string; url?: string; /** File in public/clients. Without one, the name is set in type. */ logo?: string };
export const CLIENTS: Client[] = [
  { name: "Avanti Mechanical LLC", note: "Current client", work: "Project management", logo: "/clients/avanti-mechanical.webp" },
  { name: "Oak City Homes", note: "Design-build contractor in Raleigh, North Carolina", work: "Website, logo and project management", url: "https://www.builtbyoakcity.com/", logo: "/clients/oak-city-homes.webp" },
  { name: "Peacemaker Land Company", note: "Land company in Arden, North Carolina", work: "Website, logo and project management", url: "https://www.facebook.com/peacemakerland/", logo: "/clients/peacemaker-land.webp" },
];

export const UPWORK_URL = "https://www.upwork.com/freelancers/~01f403b4747aefc2aa";

/**
 * Contracts from the Upwork profile. Upwork does not publish client names, so none are given.
 * Quotes are taken word for word from public reviews; "…" marks where words were left out.
 */
export type Job = { title: string; when: string; note: string; quote?: string };
export const JOBS: Job[] = [
  { title: "Construction virtual assistant", when: "2023", note: "More than 240 hours over five months", quote: "He was always willing to accommodate my schedule and hit deadlines when needed. His work was high quality and he’s great at problem solving." },
  { title: "Vacant land search with a GIS website", when: "Since 2023", note: "More than 530 hours of map-based property research" },
  { title: "Car tax, title and fee calculator by state", when: "2023", note: "A custom spreadsheet calculator", quote: "The freelancer did a wonderful job on our calculator. Will hire again!" },
  { title: "Assistant for a home design company", when: "2022 to 2023", note: "Virtual assistance for a company in California", quote: "… always available and willing to accommodate our work schedule. Thank you!" },
  { title: "Excel and Google Sheets support", when: "2023", note: "Organizing and building spreadsheets", quote: "Amazing work …" },
  { title: "Research assistant", when: "2023", note: "Virtual assistance and research", quote: "Freelancer has been responsive and easy to work with." },
  { title: "San Diego County ADU research", when: "2022", note: "Research on accessory dwelling units in the county" },
  { title: "Local business market research", when: "2023", note: "Local business information compiled for market research" },
];
