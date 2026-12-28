export type DivisionId = "assist" | "build" | "automate";

export type Division = {
  id: DivisionId;
  name: string;
  subtitle: string;
  action: string;
  headline: string;
  line: string;
  metaTitle: string;
  metaDescription: string;
  problem: string;
  solution: string;
  offers: { name: string; body: string; href?: string }[];
  useCases: string[];
  tools: string[];
  work: string[];
  faqs: { q: string; a: string }[];
};

const s = (slug: string) => `/services/${slug}`;

export const DIVISIONS: Division[] = [
  {
    id: "assist",
    name: "Assist",
    subtitle: "Virtual assistance and operations",
    action: "Hire a virtual assistant",
    headline: "Skilled people for the work that never stops",
    line: "Remote professionals who run your inbox, customers, data and operations.",
    metaTitle: "Virtual Assistant and Business Operations Services",
    metaDescription: "Virtual assistants for admin, project management, customer support, data, marketing and bids. For the USA, UK, Australia and Europe.",
    problem: "Every growing business reaches a point where the small tasks crowd out the important ones. Hiring in-house for each of them is slow, and leaving them undone costs more.",
    solution: "We place remote people inside your daily operations. They learn your tools and your standards, and work as an extension of your team, part-time, full-time or by project.",
    offers: [
      { name: "Executive and administrative assistance", body: "Calendars, inboxes, travel, documents and follow-ups.", href: s("virtual-assistance") },
      { name: "Project management", body: "Schedules, suppliers and updates kept moving to the finish.", href: s("project-management") },
      { name: "Customer support", body: "Email, chat and order questions answered in your voice.", href: s("customer-support") },
      { name: "Data management and research", body: "Records cleaned, updated and checked at the source.", href: s("data-management") },
      { name: "Digital marketing and social media", body: "Content, scheduling and community replies kept on track.", href: s("digital-support") },
      { name: "Sales and lead generation", body: "Prospect lists, outreach support and a CRM that stays current." },
      { name: "Business operations", body: "Recurring processes documented, run and reported.", href: s("administrative-support") },
      { name: "Bid and proposal support", body: "Government and private bids, from search to submission.", href: s("bid-proposal-support") },
      { name: "E-commerce assistance", body: "Listings, orders, returns and marketplace questions." },
    ],
    useCases: ["A founder who still answers every customer email", "An online store with a growing returns queue", "A contractor that wants to bid more often", "A sales team whose CRM is months out of date"],
    tools: ["Google Workspace", "Microsoft 365", "Your CRM", "Your help desk", "Your store platform"],
    work: [],
    faqs: [
      { q: "Can I start with a few hours a week?", a: "Yes. Support can be part-time, full-time or for a single project, and you can change it as your needs change." },
      { q: "Which time zones do you cover?", a: "We work with businesses in the USA, UK, Australia and Europe. Tell us the hours you need covered and we will confirm what we can offer before you commit." },
      { q: "How do you handle account access?", a: "Never send passwords through our forms or by email. When work begins, use your tools' own user invitations or a password manager, and give access only to what the task needs." },
    ],
  },
  {
    id: "build",
    name: "Build",
    subtitle: "Custom software and apps",
    action: "Build custom software",
    headline: "Software built around how you work",
    line: "Web, mobile, desktop and enterprise software, backed by nine years of experience.",
    metaTitle: "Custom Software and App Development",
    metaDescription: "Websites, logos, web apps, iOS and Android apps, desktop software, SaaS, CRM and ERP systems, APIs and maintenance. Nine years of experience.",
    problem: "Off-the-shelf tools make you work their way. Teams fill the gaps with spreadsheets, copy and paste, and subscriptions that almost fit.",
    solution: "We design and build the product or system your business actually needs, release it in useful stages, and stay to maintain it. The team has nine years of software development experience.",
    offers: [
      { name: "Website development", body: "Fast, search-friendly sites that are easy to update.", href: s("web-development") },
      { name: "Logo design", body: "A mark that stays clear on a phone, a sign or an invoice.", href: s("logo-design") },
      { name: "Web and browser applications", body: "Portals, dashboards, extensions and realtime products.", href: s("web-development") },
      { name: "Android and iOS applications", body: "Cross-platform apps, taken through store release.", href: s("mobile-app-development") },
      { name: "Desktop applications", body: "Windows and Mac software, including offline use.", href: s("desktop-software") },
      { name: "Custom enterprise software", body: "Systems shaped to your roles, rules and approvals.", href: s("custom-software-development") },
      { name: "SaaS platforms", body: "Accounts, billing, permissions and room to grow." },
      { name: "CRM and ERP systems", body: "Customers, stock, finance and operations in one place." },
      { name: "Backend systems and APIs", body: "Dependable services behind your apps and partners." },
      { name: "Third-party integrations", body: "Payments, maps, messaging and the tools you already use." },
      { name: "Maintenance and testing", body: "Updates, fixes, monitoring and quality checks." },
    ],
    useCases: ["A spreadsheet that has quietly become a critical system", "A product idea that needs a first real version", "An app that has stalled with its previous developer", "Several tools that should share the same data"],
    tools: ["React", "Next.js", "Node.js", "React Native", "Flutter", "SwiftUI", "GraphQL", "Firebase", "WebRTC"],
    work: ["otoride", "convay-web", "fleet-manager"],
    faqs: [
      { q: "How much does custom software cost?", a: "It depends on scope, so we quote each project individually. Tell us the problem you want solved and we will ask the questions needed to price it properly." },
      { q: "Can you take over an existing project?", a: "Yes. We review the code first, tell you honestly what condition it is in, and agree what to fix before adding anything new." },
      { q: "Will you maintain it after launch?", a: "Yes. Maintenance packages and monthly development retainers are both available." },
    ],
  },
  {
    id: "automate",
    name: "Automate",
    subtitle: "AI and process automation",
    action: "Automate my business",
    headline: "Let software do the repetitive part",
    line: "AI agents, chatbots and workflows that handle routine steps and ask when unsure.",
    metaTitle: "AI Agents, Chatbots and Business Automation",
    metaDescription: "AI agents, chatbots, workflow, CRM, sales, support and document automation, with people kept in control of the decisions that matter.",
    problem: "Skilled people spend hours reading, sorting and retyping information between systems. It is slow, dull, and a reliable source of mistakes.",
    solution: "We map the process, automate the predictable steps, and put a person at each point where judgment matters. Every action is logged, so you can see what happened and why.",
    offers: [
      { name: "AI agent development", body: "Agents that carry out multi-step tasks within set limits.", href: s("ai-automation") },
      { name: "AI chatbots", body: "Answers drawn from your own content, on your site or app.", href: s("ai-automation") },
      { name: "Intelligent virtual assistants", body: "Assistants that look things up, draft and schedule." },
      { name: "Business workflow automation", body: "Work passed between tools without copy and paste.", href: s("business-process-automation") },
      { name: "CRM automation", body: "Records created, enriched and followed up on time." },
      { name: "Sales and marketing automation", body: "Leads routed, nurtured and reported." },
      { name: "Customer support automation", body: "Routine questions answered, hard ones handed to a person." },
      { name: "Document and data processing", body: "Details read from files and entered where they belong.", href: s("business-process-automation") },
      { name: "Custom AI integrations", body: "AI features added to the software you already run." },
    ],
    useCases: ["Invoices typed by hand into an accounting system", "Leads that wait a day for a first reply", "The same ten support questions, every day", "Weekly reports assembled from five different tools"],
    tools: ["Language model APIs", "Node.js", "Webhooks", "Your CRM", "Your accounting system"],
    work: ["magnusai-chatbot", "fleet-manager", "convay-web"],
    faqs: [
      { q: "Where should we start?", a: "With one frequent, well-understood task whose result is easy to check. It pays back sooner and shows you what to automate next." },
      { q: "What happens when the AI is wrong?", a: "We plan for it. Uncertain cases go to a person, actions are logged, and anything important waits for approval." },
      { q: "Is our data used to train AI models?", a: "That depends on the provider and its settings, so we agree on both with you before any data is connected." },
    ],
  },
];

export const getDivision = (id: string) => DIVISIONS.find((d) => d.id === id);
