export type Service = {
  slug: string;
  arm: "run" | "build";
  name: string;
  /** One line for lists. */
  short: string;
  /** Search result title and description. */
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string[];
  tasks: { title: string; body: string }[];
  fit: string;
  faqs: { q: string; a: string }[];
  related: string[];
  work?: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "virtual-assistance",
    arm: "run",
    name: "Virtual assistance",
    short: "A dependable remote assistant for the tasks that fill your day.",
    metaTitle: "Virtual Assistant Services for US Businesses",
    metaDescription:
      "Remote virtual assistants for scheduling, inboxes, research and daily business tasks. Part-time, full-time or by project.",
    headline: "Hand off the tasks that fill your day",
    intro: [
      "A virtual assistant from our team takes on the recurring work that keeps you from the work only you can do. They learn how you like things done and work as an extension of your team.",
      "You choose the shape of it: a few hours a week, a full-time seat, or a single project with a clear end.",
    ],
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
    slug: "administrative-support",
    arm: "run",
    name: "Administrative support",
    short: "Email, scheduling, data entry and documents, kept in order.",
    metaTitle: "Remote Administrative Support Services",
    metaDescription:
      "Remote administrative support for email, scheduling, documentation and data entry, without adding to your in-house team.",
    headline: "Keep the back office in order",
    intro: [
      "Administration rarely fails loudly. It slips: an unfiled document, a missed follow-up, a spreadsheet nobody trusts. We keep it current so the rest of the business can rely on it.",
      "We work inside the tools you already use, following your process where you have one and documenting it where you don't.",
    ],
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
    arm: "run",
    name: "Customer support",
    short: "Clear, professional replies to the people who pay you.",
    metaTitle: "Outsourced Customer Support Services",
    metaDescription:
      "Remote customer support for email, chat and order questions. Professional replies that protect your client relationships.",
    headline: "Give every customer a proper answer",
    intro: [
      "Customers remember how they were treated when something went wrong. We answer in your voice, solve what we can, and pass on what needs you with the full story attached.",
      "Repeated questions are also useful information. We keep track of them, so you can fix the cause and not only the ticket.",
    ],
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
    arm: "run",
    name: "Data management",
    short: "Records that are accurate, organized and easy to find.",
    metaTitle: "Data Entry and Data Management Services",
    metaDescription:
      "Data entry, cleanup, research and database management, so your business can trust the numbers it runs on.",
    headline: "Make your records worth trusting",
    intro: [
      "Duplicate contacts, half-filled fields and five versions of one spreadsheet cost time on every task that touches them. We clean up what you have, then keep it clean.",
      "When a spreadsheet has become a system, we can also build the database or internal tool it is trying to be.",
    ],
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
    related: ["administrative-support", "custom-software-development", "ai-automation"],
  },
  {
    slug: "digital-support",
    arm: "run",
    name: "Digital support",
    short: "Help with your website, social media and online platforms.",
    metaTitle: "Digital and Social Media Support Services",
    metaDescription:
      "Hands-on help with content updates, social media, online stores and the platforms your business runs on.",
    headline: "Keep your online presence up to date",
    intro: [
      "An outdated website or a silent social page makes a working business look closed. We handle the regular upkeep that is easy to postpone.",
      "Because we also build software, a small website problem doesn't have to wait for a different company.",
    ],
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
    related: ["web-app-development", "customer-support", "virtual-assistance"],
    work: ["jutera", "bakhtiar-hossain"],
  },
  {
    slug: "bid-proposal-support",
    arm: "run",
    name: "Bid and proposal support",
    short: "Government and private-sector bids, from search to submission.",
    metaTitle: "Government Bid and Proposal Support",
    metaDescription:
      "Support for government and private-sector bidding: opportunity research, documentation, proposal preparation and submission.",
    headline: "Get the bid out complete and on time",
    intro: [
      "Good companies lose bids over missing forms and late starts. We assist through the whole process, from finding opportunities to preparing the submission.",
      "You bring the expertise and the pricing. We keep the requirements, documents and deadlines under control.",
    ],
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
    arm: "build",
    name: "Custom software",
    short: "Internal tools and products built around how you work.",
    metaTitle: "Custom Software Development Company",
    metaDescription:
      "Custom software development backed by 9 years of experience: internal tools, web, mobile and desktop apps built around your business.",
    headline: "Software shaped to your business",
    intro: [
      "Off-the-shelf tools make you work their way. When that costs more than it saves, we build the thing you actually need, and only that.",
      "Our team has 9 years of experience in software development, across video conferencing, shared mobility, fleet operations and AI.",
    ],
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
    related: ["web-app-development", "mobile-app-development", "ai-automation"],
    work: ["fleet-manager", "convay-web", "otoride"],
  },
  {
    slug: "web-app-development",
    arm: "build",
    name: "Web apps and websites",
    short: "Fast sites and full applications that run in any browser.",
    metaTitle: "Web App and Website Development",
    metaDescription:
      "Web application and website development: fast, search-friendly sites, portals and full products that run in any browser.",
    headline: "Web apps and sites people enjoy using",
    intro: [
      "From a brand site to a realtime video platform, we build for the browser with the same care: quick to load, clear to use, and readable by search engines.",
      "You own the result, on hosting you control.",
    ],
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
    related: ["custom-software-development", "digital-support", "browser-desktop-apps"],
    work: ["convay-web", "jutera", "bakhtiar-hossain"],
  },
  {
    slug: "mobile-app-development",
    arm: "build",
    name: "Mobile apps",
    short: "iPhone and Android apps, through store release and beyond.",
    metaTitle: "Mobile App Development for iOS and Android",
    metaDescription:
      "iOS and Android app development with React Native and Flutter, from first build to App Store and Google Play release.",
    headline: "Apps that make it to the store",
    intro: [
      "Our team has shipped apps for scooter sharing, fleet management and video meetings on both the App Store and Google Play. You can download them and judge for yourself.",
      "We usually build once for both platforms, which keeps cost and upkeep down.",
    ],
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
    related: ["custom-software-development", "web-app-development", "ai-automation"],
    work: ["otoride", "skootel", "convay-app"],
  },
  {
    slug: "browser-desktop-apps",
    arm: "build",
    name: "Browser and desktop apps",
    short: "Extensions and desktop programs that sit where you work.",
    metaTitle: "Browser Extension and Desktop App Development",
    metaDescription:
      "Custom browser apps, extensions and desktop software for Windows and Mac that put your tools where your team already works.",
    headline: "Tools that live where you work",
    intro: [
      "Sometimes the right software isn't another website to log in to. It's a button in the browser you already have open, or a program that works with the files on your computer.",
      "We build both, connected to the systems behind them.",
    ],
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
    related: ["custom-software-development", "ai-automation", "web-app-development"],
  },
  {
    slug: "ai-automation",
    arm: "build",
    name: "AI automation",
    short: "Routine work done by software, with people on the judgment calls.",
    metaTitle: "AI Automation Services for Business",
    metaDescription:
      "AI automation for documents, inboxes, support and reporting. Software handles the routine steps and people make the judgment calls.",
    headline: "Automate the routine. Keep the judgment.",
    intro: [
      "AI is good at reading, sorting, drafting and copying between systems. It is less good at knowing when something is odd. We design automations around that difference.",
      "Since we also do operations work by hand, we can run the steps that shouldn't be automated, and spot the ones that should.",
    ],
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
];

export const RUN = SERVICES.filter((s) => s.arm === "run");
export const BUILD = SERVICES.filter((s) => s.arm === "build");
export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
