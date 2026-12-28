/** Add real, approved quotes here. The testimonial section stays hidden while this is empty. */
export const TESTIMONIALS: { quote: string; name: string; role: string }[] = [];

export const STEPS = [
  { title: "Discover", body: "A call about the problem, the people involved and what a good result looks like.", you: "Your goals and a rough picture of today's process", get: "An honest view of whether we can help" },
  { title: "Plan", body: "We recommend people, software, automation or a mix, and put the scope in writing.", you: "Feedback on priorities and budget", get: "A written scope, stages and a quote" },
  { title: "Deliver", body: "Work starts small and visible. You see progress early, while changes are still cheap.", you: "Quick answers and access through proper invitations", get: "Working results in stages" },
  { title: "Support", body: "We keep it running, measure what matters and adjust as your business changes.", you: "Tell us what has changed", get: "Ongoing support, maintenance or a clean handover" },
];

export const INDUSTRIES = [
  { id: "mobility", name: "Mobility and fleet", line: "Rider apps, operator tools and connected vehicles.", assist: "Rider support and vehicle records", build: "Rider and fleet apps with maps, QR unlock and payments", automate: "Alerts and task creation from vehicle data", work: ["otoride", "fleet-manager", "skootel", "benji"] },
  { id: "saas", name: "Software and SaaS", line: "Product teams that need more hands or a second product.", assist: "Customer support and help content", build: "Web, mobile and realtime communication products", automate: "Support triage and account onboarding", work: ["convay-web", "convay-app", "magnusai-chatbot"] },
  { id: "retail", name: "Retail and e-commerce", line: "Brands selling online, with everything that follows an order.", assist: "Listings, orders, returns and customer messages", build: "Catalog sites, stores and stock tools", automate: "Order updates, stock alerts and reporting", work: ["jutera"] },
  { id: "professional", name: "Professional services", line: "Firms whose time is what they sell.", assist: "Calendars, documents and client follow-up", build: "Client portals and internal systems", automate: "Intake forms, document processing and reminders", work: [] },
  { id: "contractors", name: "Contractors and suppliers", line: "Companies bidding for public and private work.", assist: "Bid research, documents and submission support", build: "Job, quote and compliance tracking", automate: "Opportunity alerts and requirement checklists", work: [] },
  { id: "creative", name: "Creative and education", line: "Artists, publishers and learning products.", assist: "Scheduling, content and community replies", build: "Portfolios, dictionaries and learning apps", automate: "Content tagging, captions and publishing", work: ["bakhtiar-hossain", "kothamala"] },
];

export const FAQS = [
  { q: "What does Visionaries Virtual Aid do?", a: "Three things, separately or together: we provide virtual assistants and operations support, build custom software and apps, and automate business processes with AI." },
  { q: "Which countries do you work with?", a: "We serve businesses in the USA, UK, Australia and Europe. Everything is delivered remotely." },
  { q: "Do I need to know which service I need?", a: "No. Describe the problem, or answer three quick questions in our project guide, and we will suggest a starting point." },
  { q: "How long have you been developing software?", a: "Our team has nine years of software development experience, across mobile, web, realtime communication and connected devices." },
  { q: "How much does it cost?", a: "Each quote depends on hours, scope or the process involved. We put the scope in writing before you commit to anything." },
  { q: "Can one project combine people, software and AI?", a: "Yes, and it often should. For example, automation can read incoming documents while an assistant handles the exceptions." },
  { q: "Will my information stay confidential?", a: "Yes. Confidentiality is part of how we work, and if you need a confidentiality agreement, tell us before you share any details." },
  { q: "Can you work with our existing software?", a: "Usually. We work inside the tools you have, and connect them where they allow it." },
];

export type Article = { slug: string; title: string; description: string; topic: string; sections: { heading: string; paragraphs: string[]; list?: string[] }[] };

export const ARTICLES: Article[] = [
  {
    slug: "assistant-software-or-automation",
    title: "Assistant, software or automation: which do you need?",
    description: "A simple way to decide whether a task needs a person, a piece of software, an AI automation or a mix.",
    topic: "Planning",
    sections: [
      { heading: "Start with the task, not the tool", paragraphs: ["Most businesses begin with a solution in mind: hire someone, build an app, add AI. It works better to describe one task in plain words first. What starts it? What information does it use? What counts as done?", "Once you can answer those, the right approach is usually clear."] },
      { heading: "When a person is the right answer", paragraphs: ["Choose a person when the work changes from day to day, depends on tone or relationships, or happens too rarely to be worth automating."], list: ["Calming an upset customer", "Arranging a complicated trip", "Preparing a bid that needs input from several people"] },
      { heading: "When software is the right answer", paragraphs: ["Choose software when several people need the same accurate information, or when customers need to do something for themselves. A shared spreadsheet that people are afraid to touch is a common sign."] },
      { heading: "When automation is the right answer", paragraphs: ["Choose automation when the same steps repeat often, follow rules, and are easy to check. Copying details from one system into another is the classic case."] },
      { heading: "Why the answer is often a mix", paragraphs: ["A good process gives each step to whoever does it best. Software reads and files the routine cases. A person handles the ones that look wrong. The mix can change as you learn where the exceptions are."] },
    ],
  },
  {
    slug: "prepare-to-hire-a-virtual-assistant",
    title: "How to prepare before you hire a virtual assistant",
    description: "Five things to do before your assistant's first day, so that you get useful work sooner.",
    topic: "Assist",
    sections: [
      { heading: "Write down a week of small tasks", paragraphs: ["For one week, note every task that did not need you personally. Include how long each one took. That list is your assistant's job description."] },
      { heading: "Choose the first three", paragraphs: ["Hand over a few frequent, low-risk tasks first. Success with those builds trust in both directions, and shows you how much explanation your work really needs."] },
      { heading: "Record yourself doing each one", paragraphs: ["A short screen recording explains more than a long document. Your assistant can turn it into written steps, and you can correct those steps instead of writing them."] },
      { heading: "Sort out access properly", paragraphs: ["Invite your assistant as a separate user with only the permissions the task needs. Where a tool has a single login, share it through a password manager. Avoid sending passwords by email or chat."] },
      { heading: "Agree how you will talk", paragraphs: ["Decide where questions go, how quickly you will answer, and when you will review the work together. A short weekly check-in prevents most problems."], list: ["What was finished", "What is stuck, and on whom", "What to hand over next"] },
    ],
  },
  {
    slug: "choose-your-first-ai-automation",
    title: "How to choose your first AI automation",
    description: "What makes a process a good first candidate for AI, and which ones to leave alone for now.",
    topic: "Automate",
    sections: [
      { heading: "Look for boring and frequent", paragraphs: ["The best first automation is rarely the most impressive one. Look for a task that happens many times a week, follows the same path, and that nobody enjoys."] },
      { heading: "Make sure you can check it", paragraphs: ["Ask how you would know if the result were wrong. An invoice total can be compared with an order. A strategy memo cannot. Begin where checking is quick."] },
      { heading: "Decide where a person steps in", paragraphs: ["Before building anything, list the cases that should stop and wait for someone."], list: ["The amount is above a limit", "Information is missing or contradictory", "The customer is unhappy", "The action cannot be undone"] },
      { heading: "Measure before you start", paragraphs: ["Count how often the task happens and how long it takes today. Without that, you will not be able to tell whether the automation helped."] },
      { heading: "What to leave for later", paragraphs: ["Avoid starting with processes that nobody can describe, that change every month, or where a mistake could cause real harm. Tidy the process first, then automate it."] },
    ],
  },
];
