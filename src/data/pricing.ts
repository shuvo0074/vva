import type { DivisionId } from "./divisions";

/**
 * All pricing lives here. Set `price` (for example "From $900 / month") to publish it.
 * While `price` is null the site shows "Custom quote".
 */
export type Plan = { name: string; price: string | null; terms: string; includes: string[] };

export const PRICING: Record<DivisionId, { intro: string; plans: Plan[] }> = {
  assist: {
    intro: "Monthly support with agreed hours, coverage and terms.",
    plans: [
      { name: "Part-time", price: null, terms: "Agreed weekly hours, billed monthly", includes: ["A set number of hours each week", "Coverage hours agreed in writing", "One main area of work"] },
      { name: "Full-time", price: null, terms: "40+ hours a week, billed monthly", includes: ["Dedicated full-time support", "Several areas of work", "Regular summary of work done"] },
      { name: "Project", price: null, terms: "Fixed scope with an agreed end date", includes: ["Data cleanups, research or a single bid", "Deliverables listed before work starts", "No ongoing commitment"] },
    ],
  },
  build: {
    intro: "Quoted from a written scope, so you know what you are paying for.",
    plans: [
      { name: "Custom project", price: null, terms: "Quoted per project, in stages", includes: ["Written scope and stages", "Design, development and testing", "Launch or store release"] },
      { name: "Development retainer", price: null, terms: "Monthly development time", includes: ["Ongoing features and improvements", "Priorities you can change monthly", "Direct contact with developers"] },
      { name: "Maintenance", price: null, terms: "Monthly care for live software", includes: ["Updates and bug fixes", "Checks on the live system", "App store upkeep where needed"] },
    ],
  },
  automate: {
    intro: "A priced setup, then monthly support if you want it.",
    plans: [
      { name: "Implementation", price: null, terms: "Quoted per process", includes: ["Process mapping", "Build, testing and approval steps", "Handover and training"] },
      { name: "Monthly support", price: null, terms: "Ongoing care for live automations", includes: ["Monitoring and corrections", "Changes as your process changes", "Review of the cases AI passed to people"] },
    ],
  },
};

/** Hourly rate used by the calculator, per currency. While null, visitors only see their own current cost. */
export const ASSIST_RATE: Record<"USD" | "GBP" | "AUD" | "EUR", number | null> = { USD: null, GBP: null, AUD: null, EUR: null };
