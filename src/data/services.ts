import type { DivisionId } from "./divisions";

export type Service = {
  slug: string;
  division: DivisionId;
  name: string;
  /** One line for lists. */
  short: string;
  /** Search result title and description. */
  metaTitle: string;
  metaDescription: string;
  headline: string;
  /** Button label, when the division's own label does not suit. */
  action?: string;
  /** Heading above the `tech` list, when the usual one does not suit. */
  toolsTitle?: string;
  problem: string;
  solution: string;
  useCases: string[];
  tech: string[];
  tasks: { title: string; body: string }[];
  fit: string;
  faqs: { q: string; a: string }[];
  related: string[];
  work?: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "virtual-assistance",
    division: "assist",
    name: "Virtual assistance",
    short: "A dependable remote assistant for the tasks that fill your day.",
    metaTitle: "Virtual Assistant Services for US Businesses",
    metaDescription:
      "Remote virtual assistants for scheduling, inboxes, research and daily business tasks. Part-time, full-time or by project.",
    headline: "Hand off the tasks that fill your day",
    problem: "Scheduling, inboxes, research and bookings are each small. Together they fill the day, and the work only you can do gets pushed to the evening.",
    solution: "A virtual assistant from our team takes on that recurring work, learns how you like things done and becomes an extension of your team. Take a few hours a week, a full-time seat or a single project.",
    useCases: ["A founder losing mornings to email", "A manager who needs meetings organized across time zones", "A one-off research or event project"],
    tech: ["Google Workspace", "Microsoft 365", "Slack", "Your project tools"],
    tasks: [
      { title: "Calendar and meetings", body: "Booking, rescheduling, reminders, agendas and follow-up notes." },
      { title: "Inbox triage", body: "Sorting what needs you, drafting replies to the rest, and chasing answers." },
      { title: "Research", body: "Suppliers, prospects, venues or prices, returned as a short list you can act on." },
      { title: "Travel and bookings", body: "Options compared against your preferences, then booked once you approve." },
    ],
    fit: "Owners and managers who spend their best hours on small tasks.",
    faqs: [
      { q: "Can I start with only a few hours?", a: "Yes. Support can be part-time, full-time or for a single project. Tell us what you want off your list and we will suggest a starting point." },
      { q: "What do you need from me to begin?", a: "A list of the tasks, access to the tools they use, and one or two examples of how you like them done." },
    ],
    related: ["administrative-support", "customer-support", "ai-automation"],
  },
  {
    slug: "project-management",
    division: "assist",
    name: "Project management",
    short: "Someone to keep the schedule, the people and the paperwork moving.",
    metaTitle: "Remote Project Management Services",
    metaDescription:
      "Remote project management for contractors and growing businesses: schedules, suppliers, documents and client updates kept on track.",
    headline: "Keep every project moving",
    action: "Get project support",
    problem: "Projects rarely stall on the big decisions. They stall on an unanswered email, a late quote or a change nobody wrote down, while the owner is busy doing the actual work.",
    solution: "We take over the coordination. One person from our team keeps the schedule, chases what is due, records what changed and tells you early when something needs your decision.",
    useCases: ["A contractor running several jobs at once", "An owner who is also the project manager", "A project with many suppliers and no single list"],
    tech: ["Your project tools", "Google Workspace", "Microsoft 365", "Shared calendars"],
    tasks: [
      { title: "Schedules and milestones", body: "One current plan showing what is next, who has it and when it is due." },
      { title: "Supplier and team coordination", body: "Quotes, orders and replies chased before they hold up the work." },
      { title: "Documents and changes", body: "Contracts, drawings, approvals and changes filed where everyone can find them." },
      { title: "Status updates", body: "A regular summary of progress, risks and the decisions we need from you." },
    ],
    fit: "Contractors, builders and small teams with more projects than time to coordinate them.",
    faqs: [
      { q: "Who have you managed projects for?", a: "We currently manage projects for Avanti Mechanical LLC, and we have managed projects for Oak City Homes and Peacemaker Land Company." },
      { q: "Do you replace a site supervisor?", a: "No. We work remotely, so we handle the planning, communication and records. Work on site, and its safety, stays with your own people." },
      { q: "Can you use the project tool we already have?", a: "Yes. We work in your tool. If you don't have one, a well-kept shared schedule is often enough to begin with." },
    ],
    related: ["administrative-support", "bid-proposal-support", "business-process-automation"],
    work: ["oak-city-homes"],
  },
  {
    slug: "administrative-support",
    division: "assist",
    name: "Administrative support",
    short: "Email, scheduling, data entry and documents, kept in order.",
    metaTitle: "Remote Administrative Support Services",
    metaDescription:
      "Remote administrative support for email, scheduling, documentation and data entry, without adding to your in-house team.",
    headline: "Keep the back office in order",
    problem: "Administration rarely fails loudly. It slips: an unfiled document, a missed follow-up, a spreadsheet nobody trusts. We keep it current so the rest of the business can rely on it.",
    solution: "We work inside the tools you already use, following your process where you have one and documenting it where you don't.",
    useCases: ["Paperwork that is always a week behind", "A process only one employee understands", "Regular data entry from forms or orders"],
    tech: ["Google Workspace", "Microsoft 365", "Shared drives", "Your business software"],
    tasks: [
      { title: "Email and scheduling", body: "Shared inboxes, appointments and reminders managed every working day." },
      { title: "Documents", body: "Drafting, formatting, filing and version control for the paperwork you rely on." },
      { title: "Data entry", body: "Forms, orders and records entered and checked against the source." },
      { title: "Process notes", body: "Written steps for recurring tasks, so they no longer live in one person's head." },
    ],
    fit: "Growing companies that need a steady back office before they need another office hire.",
    faqs: [
      { q: "Will you work in our existing software?", a: "Yes. We work in the tools you already have. If a process would be better automated, our software team can build that too." },
      { q: "How do you handle confidential documents?", a: "Confidentiality is a core part of how we work. We only need access to what a task requires, and you decide what that includes." },
    ],
    related: ["virtual-assistance", "data-management", "ai-automation"],
  },
  {
    slug: "customer-support",
    division: "assist",
    name: "Customer support",
    short: "Clear, professional replies to the people who pay you.",
    metaTitle: "Outsourced Customer Support Services",
    metaDescription:
      "Remote customer support for email, chat and order questions. Professional replies that protect your client relationships.",
    headline: "Give every customer a proper answer",
    problem: "Customers remember how they were treated when something went wrong. When replies depend on whoever has a spare minute, some of them wait too long.",
    solution: "We answer in your voice, solve what we can, and pass on what needs you with the full story attached. Repeated questions are tracked, so you can fix the cause and not only the ticket.",
    useCases: ["An online store with daily order questions", "A software product that needs front-line support", "A service business missing messages after hours"],
    tech: ["Your help desk", "Shared inboxes", "Live chat", "Your CRM"],
    tasks: [
      { title: "Email and chat", body: "Questions, orders and complaints answered in the tone you set." },
      { title: "Escalation", body: "Agreed rules for what we handle and what comes straight to you." },
      { title: "Saved replies and help pages", body: "Accurate answers written once and reused everywhere." },
      { title: "Issue tracking", body: "Common problems logged, grouped and reported back to you." },
    ],
    fit: "Businesses whose founders are still answering every message themselves.",
    faqs: [
      { q: "Can you match our tone?", a: "Yes. We start from your past replies and guidelines, and you can review drafts until you are comfortable." },
      { q: "Can an AI assistant handle some of it?", a: "It can draft or answer the routine questions, with a person checking the rest. We build those systems as well as staff them." },
    ],
    related: ["virtual-assistance", "ai-automation", "digital-support"],
    work: ["magnusai-chatbot"],
  },
  {
    slug: "data-management",
    division: "assist",
    name: "Data management",
    short: "Records that are accurate, organized and easy to find.",
    metaTitle: "Data Entry and Data Management Services",
    metaDescription:
      "Data entry, cleanup, research and database management, so your business can trust the numbers it runs on.",
    headline: "Make your records worth trusting",
    problem: "Duplicate contacts, half-filled fields and five versions of one spreadsheet cost time on every task that touches them. We clean up what you have, then keep it clean.",
    solution: "When a spreadsheet has become a system, we can also build the database or internal tool it is trying to be.",
    useCases: ["A CRM full of duplicates", "A move from spreadsheets to a new system", "Prospect or supplier lists that need checking"],
    tech: ["Excel", "Google Sheets", "Your CRM", "Databases"],
    tasks: [
      { title: "Cleanup", body: "Duplicates merged, formats made consistent, gaps found and filled." },
      { title: "Ongoing entry", body: "New records added on schedule and checked against their source." },
      { title: "Research", body: "Lists built and verified to the criteria you give us." },
      { title: "Database upkeep", body: "Structure, naming and permissions kept sensible as you grow." },
    ],
    fit: "Teams that double-check their own reports before believing them.",
    faqs: [
      { q: "Can you move our data to a new system?", a: "Yes. We map the old fields to the new ones, test on a sample, then move the rest and check the result." },
      { q: "Do you handle one-time cleanups?", a: "Yes. A cleanup can be a single project, with or without ongoing upkeep afterwards." },
    ],
    work: ["revenue-tracker", "power-network-mapping"],
    related: ["administrative-support", "custom-software-development", "ai-automation"],
  },
  {
    slug: "digital-support",
    division: "assist",
    name: "Digital support",
    short: "Help with your website, social media and online platforms.",
    metaTitle: "Digital and Social Media Support Services",
    metaDescription:
      "Hands-on help with content updates, social media, online stores and the platforms your business runs on.",
    headline: "Keep your online presence up to date",
    problem: "An outdated website or a silent social page makes a working business look closed. The upkeep is easy to postpone, because it is nobody's job.",
    solution: "We handle the regular updates across your site, social accounts and platforms. Because we also build software, a small website problem doesn't have to wait for a different company.",
    useCases: ["A website nobody has updated this year", "Social accounts without a regular schedule", "Listings that show the wrong hours or prices"],
    tech: ["WordPress", "Your store platform", "Social media schedulers", "Design tools"],
    tasks: [
      { title: "Website content", body: "Pages, posts, products and images updated and checked on phones." },
      { title: "Social media", body: "Posts scheduled, comments watched, and messages passed to the right person." },
      { title: "Online platforms", body: "Listings, stores and business profiles kept accurate." },
      { title: "Content management", body: "Files, captions and approvals organized in one place." },
    ],
    fit: "Businesses with an online presence and nobody whose job it is.",
    faqs: [
      { q: "Do you write the content too?", a: "We can draft posts and page updates from your notes for you to approve." },
      { q: "Can you work on our current website?", a: "In most cases, yes. Send us the address and tell us what it runs on, and we'll take a look." },
    ],
    related: ["web-development", "customer-support", "virtual-assistance"],
    work: ["oak-city-homes", "jutera", "bakhtiar-hossain"],
  },
  {
    slug: "bid-proposal-support",
    division: "assist",
    name: "Bid and proposal support",
    short: "Government and private-sector bids, from search to submission.",
    metaTitle: "Government Bid and Proposal Support",
    metaDescription:
      "Support for government and private-sector bidding: opportunity research, documentation, proposal preparation and submission.",
    headline: "Get the bid out complete and on time",
    problem: "Good companies lose bids over missing forms and late starts, not because of the quality of their work.",
    solution: "We assist through the whole process, from finding opportunities to preparing the submission. You bring the expertise and pricing; we keep the requirements, documents and deadlines under control.",
    useCases: ["A contractor new to government bidding", "A firm bidding only when someone has spare time", "A deadline with documents still missing"],
    tech: ["Public tender portals", "Document templates", "Requirement checklists"],
    tasks: [
      { title: "Opportunity research", body: "Public and private listings checked against what you actually do." },
      { title: "Requirement checklists", body: "Every form, attachment and deadline pulled from the solicitation." },
      { title: "Proposal preparation", body: "Drafting, formatting and gathering documents around your input." },
      { title: "Submission support", body: "A final check against the checklist before anything is sent." },
    ],
    fit: "Contractors and service firms that want to bid more often without a proposal department.",
    faqs: [
      { q: "Do you guarantee we will win?", a: "No, and nobody honestly can. We help you submit complete, well-organized bids for work that suits you." },
      { q: "Do you work on both government and private bids?", a: "Yes, both. The research, documentation and preparation steps are similar, though the rules differ." },
    ],
    related: ["administrative-support", "data-management", "ai-automation"],
  },
  {
    slug: "custom-software-development",
    division: "build",
    name: "Custom software",
    short: "Internal tools and products built around how you work.",
    metaTitle: "Custom Software Development Company",
    metaDescription:
      "Custom software development backed by 9 years of experience: internal tools, web, mobile and desktop apps built around your business.",
    headline: "Software shaped to your business",
    problem: "Off-the-shelf tools make you work their way. In time, the workarounds cost more than the subscription saves.",
    solution: "We build the thing you actually need, and only that. Our team has nine years of software development experience across video conferencing, shared mobility, fleet operations and AI.",
    useCases: ["Replacing a critical spreadsheet", "Bringing several departments into one system", "Launching a new digital product"],
    tech: ["React", "Next.js", "Node.js", "GraphQL", "Firebase"],
    tasks: [
      { title: "Internal tools", body: "Dashboards, admin panels and portals that replace fragile spreadsheets." },
      { title: "Customer products", body: "Apps your customers sign in to, pay through and rely on." },
      { title: "Integrations", body: "Payments, maps, messaging and the systems you already use, connected." },
      { title: "Taking over existing code", body: "Review, repair and continued development of software someone else began." },
    ],
    fit: "Companies whose process is an advantage worth building around.",
    faqs: [
      { q: "How much does custom software cost?", a: "It depends on scope, so we won't quote a number without knowing yours. Email us the problem you want solved and we'll reply with questions first." },
      { q: "Can we start small?", a: "Yes, and we recommend it. A small first version in real use teaches more than a long specification." },
    ],
    related: ["web-development", "mobile-app-development", "ai-automation"],
    work: ["fleet-manager", "convay-web", "otoride"],
  },
  {
    slug: "web-development",
    division: "build",
    name: "Web apps and websites",
    short: "Fast sites and full applications that run in any browser.",
    metaTitle: "Web App and Website Development",
    metaDescription:
      "Web application and website development: fast, search-friendly sites, portals and full products that run in any browser.",
    headline: "Web apps and sites people enjoy using",
    problem: "A slow or confusing site loses people before they read a word. An internal web tool with the same faults costs your team time every day.",
    solution: "We build brand sites, portals and full web products with the same care: quick to load, clear to use, and readable by search engines. You own the result, on hosting you control.",
    useCases: ["Replacing a dated company website", "Giving customers a self-service portal", "Launching a realtime or subscription product"],
    tech: ["React", "Next.js", "Node.js", "GraphQL", "WebRTC"],
    tasks: [
      { title: "Business websites", body: "Search-friendly sites that explain what you do and make it easy to get in touch." },
      { title: "Web applications", body: "Accounts, dashboards, payments and realtime features." },
      { title: "Online catalogs", body: "Products presented properly, on every screen size." },
      { title: "Rebuilds", body: "Old sites moved to modern code with their content and links preserved." },
    ],
    fit: "Businesses replacing a dated site, or turning an idea into a product.",
    faqs: [
      { q: "Will the site be SEO friendly?", a: "Yes. We build in fast pages, clean structure, proper metadata and a sitemap from the start. Rankings also depend on your content and competition, so no one can promise a position." },
      { q: "What technology do you use?", a: "Often React and Next.js, though the choice follows the project. We'll explain the reasons in plain terms." },
    ],
    related: ["logo-design", "custom-software-development", "digital-support"],
    work: ["oak-city-homes", "convay-web", "jutera", "bakhtiar-hossain"],
  },
  {
    slug: "logo-design",
    division: "build",
    name: "Logo design",
    short: "A clear, lasting mark for your business, ready for every place it appears.",
    metaTitle: "Logo Design for Small Businesses",
    metaDescription:
      "Logo design for new and growing businesses, from first sketches to final files, with a website to match if you need one.",
    headline: "A logo that works everywhere you do",
    action: "Start a logo project",
    toolsTitle: "Files you receive",
    problem: "A logo made in a hurry shows it. It blurs on a sign, disappears at the size of an app icon, and looks different on every invoice.",
    solution: "We start with your business and the places your logo has to appear, then sketch, refine and test it at real sizes. Because we also build websites, the logo and the site can be designed together.",
    useCases: ["A new company that needs its first logo", "An old logo that only exists as a small image", "A new website that needs a matching identity"],
    tech: ["SVG", "PDF", "PNG", "Full color", "One color"],
    tasks: [
      { title: "Concepts", body: "Early directions based on your business, for you to compare and comment on." },
      { title: "Refinement", body: "The direction you choose, worked through until the shape and lettering are right." },
      { title: "Color and small sizes", body: "Tested on light and dark backgrounds, and as small as an app icon." },
      { title: "Final files", body: "Files for print and screen, in full color and in one color." },
    ],
    fit: "New businesses, and established ones whose logo no longer fits.",
    faqs: [
      { q: "Whose logos have you designed?", a: "We designed the logos for Oak City Homes and Peacemaker Land Company, along with their websites." },
      { q: "Can you redraw the logo we already have?", a: "Yes. If you like your logo but only have a small or blurry copy, send us the best version you have and we'll tell you what can be done." },
      { q: "Do you check trademarks?", a: "No. We design original work, but a trademark search and registration need a lawyer or a trademark professional." },
    ],
    related: ["web-development", "digital-support", "custom-software-development"],
    work: ["oak-city-homes"],
  },
  {
    slug: "mobile-app-development",
    division: "build",
    name: "Mobile apps",
    short: "iPhone and Android apps, through store release and beyond.",
    metaTitle: "Mobile App Development for iOS and Android",
    metaDescription:
      "iOS and Android app development with React Native and Flutter, from first build to App Store and Google Play release.",
    headline: "Apps that make it to the store",
    problem: "Many apps stall before launch. Building two separate versions, passing store review and keeping up with new phones is more work than it first appears.",
    solution: "We usually build once for both platforms and manage the store release with you. Our team has shipped apps for scooter sharing, fleet management and video meetings that you can download today.",
    useCases: ["A new app for iPhone and Android", "A field app for staff on the move", "An existing app that needs rescuing"],
    tech: ["React Native", "Flutter", "SwiftUI", "Firebase", "WebRTC"],
    tasks: [
      { title: "iOS and Android from one codebase", body: "Cross-platform apps in React Native or Flutter." },
      { title: "Maps, payments and hardware", body: "Live location, QR unlocking, ride passes and connected vehicles." },
      { title: "Realtime communication", body: "Video, voice and chat built on WebRTC." },
      { title: "Store releases", body: "Listings, reviews, updates and automated builds." },
    ],
    fit: "Teams launching an app, or rescuing one that has stalled.",
    faqs: [
      { q: "Do you handle App Store and Google Play submission?", a: "Yes. We prepare the builds and listings and manage the review process with you." },
      { q: "Can you improve an app we already have?", a: "Yes. We begin by reviewing the code and the store history, then tell you what we would fix first." },
    ],
    related: ["custom-software-development", "web-development", "ai-automation"],
    work: ["otoride", "skootel", "convay-app"],
  },
  {
    slug: "desktop-software",
    division: "build",
    name: "Desktop and browser software",
    short: "Extensions and desktop programs that sit where you work.",
    metaTitle: "Desktop Software and Browser Extensions",
    metaDescription:
      "Custom browser apps, extensions and desktop software for Windows and Mac that put your tools where your team already works.",
    headline: "Tools that live where you work",
    problem: "Another website to log in to isn't always the answer. Some work happens inside a page you already have open, or with files and equipment on your own computer.",
    solution: "We build browser extensions and desktop programs that sit where the work happens, connected to the systems behind them.",
    useCases: ["Staff copying details out of web pages all day", "Work that must continue offline", "Software that talks to printers or equipment"],
    tech: ["JavaScript", "TypeScript", "Browser extension APIs", "Windows", "macOS"],
    tasks: [
      { title: "Browser extensions", body: "Capture, fill, check or summarize information on the pages you use." },
      { title: "Desktop apps", body: "Programs for Windows and Mac, including offline use." },
      { title: "File and device access", body: "Work with local folders, printers and connected equipment." },
      { title: "Sync", body: "Desktop, browser and web versions sharing the same data." },
    ],
    fit: "Teams that repeat the same steps in a browser or on a desktop all day.",
    faqs: [
      { q: "Do I need an extension or a desktop app?", a: "If the work happens on web pages, an extension usually fits. If it involves local files, devices or working offline, a desktop app does. We'll advise once we know the task." },
      { q: "Can it connect to our existing software?", a: "Usually, if that software offers an API or export. We check this before proposing anything." },
    ],
    related: ["custom-software-development", "ai-automation", "web-development"],
  },
  {
    slug: "ai-automation",
    division: "automate",
    name: "AI automation",
    short: "Routine work done by software, with people on the judgment calls.",
    metaTitle: "AI Automation Services for Business",
    metaDescription:
      "AI automation for documents, inboxes, support and reporting. Software handles the routine steps and people make the judgment calls.",
    headline: "Automate the routine. Keep the judgment.",
    problem: "Your team spends hours reading, sorting and drafting. AI is good at that, but far less good at knowing when something is odd, so a careless setup creates new problems.",
    solution: "We design automations around that difference. Software handles the routine, people make the judgment calls, and every action is logged. Because we also do operations work by hand, we can spot which steps should stay human.",
    useCases: ["A chatbot that answers from your own documents", "An agent that prepares quotes for approval", "Drafted replies for a busy support inbox"],
    tech: ["Language model APIs", "Node.js", "Webhooks", "Your existing systems"],
    tasks: [
      { title: "Document processing", body: "Details read from invoices, forms and contracts, then entered where they belong." },
      { title: "Assistants and chatbots", body: "Answers drawn from your own material, with a clear route to a person." },
      { title: "Workflow automation", body: "Tasks passed between your tools without copy and paste." },
      { title: "Full process automation", body: "End-to-end flows with checks, logs and a person to approve where it matters." },
    ],
    fit: "Businesses doing the same digital task dozens of times a week.",
    faqs: [
      { q: "Where should we start with AI?", a: "With one frequent, well-understood task that is easy to check. We can help you choose it." },
      { q: "What happens when the AI gets something wrong?", a: "We plan for it. Uncertain cases go to a person, and actions are logged so mistakes can be found and corrected." },
    ],
    related: ["data-management", "customer-support", "custom-software-development"],
    work: ["magnusai-chatbot", "convay-web", "fleet-manager"],
  },
  {
    slug: "business-process-automation",
    division: "automate",
    name: "Business process automation",
    short: "Whole workflows that run on their own and stop when a person is needed.",
    metaTitle: "Business Process Automation Services",
    metaDescription:
      "Automate invoices, leads, onboarding, reporting and other business processes, with approvals and logs built in.",
    headline: "Connect the steps between your tools",
    problem: "Your tools each work well on their own. The trouble is in between, where people download, rename, retype and remind each other all day.",
    solution: "We map the process from start to finish, connect the tools it touches, and automate the steps that follow rules. Approvals and exceptions still go to the right person.",
    useCases: ["Supplier invoices, from inbox to accounting", "New leads, from form to first reply", "Weekly reports built from several systems"],
    tech: ["Webhooks", "Node.js", "Language model APIs", "Your CRM", "Your accounting system"],
    tasks: [
      { title: "Process mapping", body: "Each step, rule and exception written down before anything is built." },
      { title: "Tool connections", body: "Forms, inboxes, CRM, accounting and storage passing data reliably." },
      { title: "Approvals and alerts", body: "The right person asked at the right moment, with the details in front of them." },
      { title: "Logs and monitoring", body: "A record of each run, and a warning when something fails." },
    ],
    fit: "Teams whose work depends on moving information between systems.",
    faqs: [
      { q: "Do we have to replace our current software?", a: "Usually not. Most tools can be connected as they are. If one can't, we tell you before you spend money on it." },
      { q: "Can we automate only part of a process?", a: "Yes. Starting with one or two steps is often the best way to begin." },
    ],
    related: ["ai-automation", "data-management", "custom-software-development"],
    work: ["fleet-manager", "magnusai-chatbot"],
  },
];

export const byDivision = (id: DivisionId) => SERVICES.filter((s) => s.division === id);
export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
