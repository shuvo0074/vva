import { UPWORK_URL } from "./clients";

export const CATEGORIES = ["Web Applications", "Mobile Applications", "Desktop Software", "SaaS", "AI & Automation", "Business Support", "Engineering & Design"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  categories: Category[];
  challenge: string;
  solution: string;
  /** Only facts anyone can verify. */
  outcome: string;
  features: string[];
  tech: string[];
  /** Portrait picture for lists and the 3D scene, when the first image is not portrait. */
  cover?: string;
  images: { src: string; w: number; h: number; alt: string }[];
  links: { label: string; url: string }[];
};

const upwork = { label: "See it on Upwork", url: UPWORK_URL };
const play = (id: string) => ({ label: "Google Play", url: `https://play.google.com/store/apps/details?id=${id}` });

/** Software anyone can open and try. */
export const WORK: Project[] = [
  {
    slug: "otoride",
    name: "OTORide",
    kind: "Shared mobility app",
    summary: "A rider app for shared e-scooters, e-bikes and mopeds.",
    categories: ["Mobile Applications", "AI & Automation"],
    challenge: "Someone standing beside a scooter wants to be riding within moments. The app has to find a vehicle, unlock it, take payment and answer questions while the rider is on the street.",
    solution: "One rider app covers the whole trip: a live map, QR unlocking, passes and payments, group rides and reservations, with AI-powered support built in.",
    outcome: "Released on the App Store and Google Play.",
    features: ["QR code unlocking", "Group rides and reservations", "Ride passes and payments", "AI-powered support"],
    tech: ["Flutter", "Google Maps", "Payments"],
    images: [1, 2, 3].map((n) => ({ src: `/work/otoride-${n}.jpg`, w: 900, h: 1600, alt: `OTORide rider app, screen ${n}` })),
    links: [play("com.otoride.go"), { label: "App Store", url: "https://apps.apple.com/us/app/otoride-mobility-os/id6761101839" }],
  },
  {
    slug: "convay-web",
    name: "Convay",
    kind: "Video meeting platform",
    summary: "An enterprise AI meeting platform with video conferencing in the browser.",
    categories: ["Web Applications", "SaaS", "AI & Automation"],
    challenge: "Organizations need secure meetings that work straight from a browser, with sound, video and messages staying in step for everyone.",
    solution: "A browser-based meeting platform using WebRTC for live video and Matrix for realtime messaging, with AI tools built around the meeting.",
    outcome: "Live at convay.com.",
    features: ["Video conferencing over WebRTC", "Realtime messaging on Matrix", "AI meeting tools"],
    tech: ["React", "WebRTC", "Matrix"],
    images: [{ src: "/work/convay-web.jpg", w: 768, h: 1342, alt: "Convay website introducing its AI meeting platform" }],
    links: [{ label: "Visit Convay", url: "https://convay.com/" }],
  },
  {
    slug: "fleet-manager",
    name: "Fleet Manager 2.0",
    kind: "Fleet operations app",
    summary: "An operator app for monitoring and controlling a vehicle fleet in real time.",
    categories: ["Mobile Applications", "SaaS", "AI & Automation"],
    challenge: "Operators look after many vehicles spread across a city. They need to know what is happening now, and act on more than one vehicle at a time.",
    solution: "A mobile control room: live vehicle status, commands sent to hardware in bulk, field tasks, and AI-driven insights that point to what needs attention.",
    outcome: "Released on the App Store and Google Play.",
    features: ["Live vehicle monitoring", "Bulk hardware commands", "Task management", "AI-driven fleet insights"],
    tech: ["Flutter", "IoT", "Fleet operations"],
    images: [1, 2, 3].map((n) => ({ src: `/work/fleet-manager-${n}.jpg`, w: 900, h: 1600, alt: `Fleet Manager 2.0, screen ${n}` })),
    links: [play("com.otoride.operatorapp"), { label: "App Store", url: "https://apps.apple.com/us/app/fleet-manager-2-0/id1588617371" }],
  },
  {
    slug: "oak-city-homes",
    name: "Oak City Homes",
    kind: "Contractor website and logo",
    summary: "The website and logo for a design-build contractor in Raleigh, North Carolina, with project management alongside.",
    categories: ["Web Applications", "Business Support"],
    challenge: "Homeowners planning an addition, a renovation or a new home want to see finished work, understand the process and get a sense of cost before they call.",
    solution: "Our team designed the logo, built the website and managed projects for the company. The site brings its services, finished projects, pricing and process together, with a free call one tap away.",
    outcome: "Live at builtbyoakcity.com.",
    features: ["Logo", "Website with service and location pages", "Project gallery and pricing pages", "Project management"],
    tech: ["Astro"],
    images: [
      { src: "/work/oak-city-homes-phone.jpg", w: 780, h: 1688, alt: "Oak City Homes home page on a phone" },
      { src: "/work/oak-city-homes-2.jpg", w: 780, h: 1688, alt: "Oak City Homes project gallery on a phone" },
      { src: "/work/oak-city-homes-3.jpg", w: 780, h: 1688, alt: "Oak City Homes home additions page on a phone" },
    ],
    links: [{ label: "Visit Oak City Homes", url: "https://www.builtbyoakcity.com/" }],
  },
  {
    slug: "convay-app",
    name: "Convay Mobile",
    kind: "Video meeting app",
    summary: "The Convay meeting platform on iPhone and Android.",
    categories: ["Mobile Applications", "SaaS"],
    challenge: "Meetings don't only happen at desks. Convay needed the same secure experience on phones, across two platforms.",
    solution: "A single React Native app for iOS and Android, with realtime video and collaboration over WebRTC.",
    outcome: "Released on the App Store and Google Play.",
    features: ["Secure video meetings", "Realtime collaboration", "One app across iOS and Android"],
    tech: ["React Native", "WebRTC"],
    images: [{ src: "/work/convay-app.jpg", w: 900, h: 1649, alt: "Convay mobile app sign-in screen" }],
    links: [play("org.synesisit.convay"), { label: "App Store", url: "https://apps.apple.com/us/app/convay/id6444846555" }],
  },
  {
    slug: "skootel",
    name: "Skootel",
    kind: "Scooter sharing app",
    summary: "An electric scooter sharing app with live maps and local payments.",
    categories: ["Mobile Applications"],
    challenge: "A scooter service needs live availability, simple pricing and payment methods that local riders actually use.",
    solution: "A sharing app with a realtime map, ride passes, group rides and local payment flows.",
    outcome: "Released on the App Store and Google Play.",
    features: ["Realtime scooter map", "Ride passes", "Group rides", "Local payment flows"],
    tech: ["React Native", "Redux", "Google Maps"],
    images: [{ src: "/work/skootel.jpg", w: 900, h: 1600, alt: "Skootel app showing a scooter ready to ride on the map" }],
    links: [play("com.otoride.skootel"), { label: "App Store", url: "https://apps.apple.com/us/app/skootel-scooter-sharing/id6615074657" }],
  },
  {
    slug: "jutera",
    name: "JUTERA",
    kind: "Brand and catalog site",
    summary: "A brand and catalog website for handcrafted jute lifestyle products.",
    categories: ["Web Applications"],
    challenge: "Handcrafted products need a site that conveys the material and the makers, not only a grid of items.",
    solution: "A phone-friendly brand site that combines the story of the products with a clear catalog.",
    outcome: "Live at juterabd.com.",
    features: ["Product catalog", "Brand storytelling", "Designed for phones first"],
    tech: ["React", "Vite"],
    images: [{ src: "/work/jutera.jpg", w: 390, h: 844, alt: "JUTERA website on a phone" }],
    links: [{ label: "Visit JUTERA", url: "https://juterabd.com/" }],
  },
  {
    slug: "benji",
    name: "Benji",
    kind: "Scooter sharing app",
    summary: "An urban e-ride app for finding, reserving and unlocking scooters.",
    categories: ["Mobile Applications"],
    challenge: "Riders need to find and hold a scooter before they walk to it, then unlock it without fuss.",
    solution: "A map-led app covering discovery, reservation and unlocking.",
    outcome: "Released on the App Store and Google Play.",
    features: ["Map-based discovery", "Reservations", "Unlock flow"],
    tech: ["React Native", "Redux", "Google Maps"],
    images: [{ src: "/work/benji.jpg", w: 720, h: 1556, alt: "Benji app showing a scooter reservation" }],
    links: [play("com.otoride.benjiapp"), { label: "App Store", url: "https://apps.apple.com/in/app/benji-urban-e-rides/id6468982815" }],
  },
  {
    slug: "magnusai-chatbot",
    name: "MagnusAI Chatbot",
    kind: "Developer package",
    summary: "A reusable chatbot component that developers can add to React Native apps.",
    categories: ["Mobile Applications", "AI & Automation"],
    challenge: "Adding a chatbot to an existing mobile app usually means building the chat interface from scratch.",
    solution: "A ready-made React Native component that developers can install and place in their own app.",
    outcome: "Published on npm.",
    features: ["Published on npm", "Built to drop into existing apps"],
    tech: ["React Native", "npm"],
    images: [{ src: "/work/magnusai-chatbot.jpg", w: 800, h: 1736, alt: "MagnusAI chatbot running in a mobile app" }],
    links: [{ label: "View on npm", url: "https://www.npmjs.com/package/magnusai-chatbot-react-native" }],
  },
  {
    slug: "bakhtiar-hossain",
    name: "Bakhtiar Hossain",
    kind: "Artist portfolio",
    summary: "A portfolio site for an artist and musician.",
    categories: ["Web Applications"],
    challenge: "An artist who works in music, painting, photography and books needed one place that suits all of them.",
    solution: "A portfolio site that gives each body of work its own space within a single identity.",
    outcome: "Live at bakhtiarhossain.com.",
    features: ["Music, paintings and photography", "Books and endorsements"],
    tech: ["React", "Vite"],
    images: [{ src: "/work/bakhtiar-hossain.jpg", w: 390, h: 844, alt: "Bakhtiar Hossain website on a phone" }],
    links: [{ label: "Visit the site", url: "https://bakhtiarhossain.com/" }],
  },
  {
    slug: "kothamala",
    name: "Kothamala",
    kind: "Talking dictionary",
    summary: "A Bangla dictionary that reads each word aloud.",
    categories: ["Mobile Applications"],
    challenge: "A written dictionary can't tell you how a Bangla word sounds.",
    solution: "A searchable dictionary with text-to-speech, so each word can be heard as well as read.",
    outcome: "Live and free to use online.",
    features: ["Word search", "Text-to-speech pronunciation"],
    tech: ["React Native", "Text-to-speech"],
    images: [{ src: "/work/kothamala.jpg", w: 768, h: 1248, alt: "Kothamala dictionary showing a Bangla word" }],
    links: [{ label: "Open Kothamala", url: "https://kotha-mala.netlify.app/" }],
  },
];

/** Work from our Upwork portfolio. Descriptions follow what the portfolio says. */
export const STUDIO: Project[] = [
  {
    slug: "architectural-rendering",
    name: "Architectural Rendering",
    kind: "Floor plans and 3D views",
    summary: "Floor plans with interior and exterior 3D renderings of homes and buildings.",
    categories: ["Engineering & Design"],
    challenge: "A floor plan is hard to picture as a finished place, especially for people who don't read drawings every day.",
    solution: "The plans are drawn, then modeled and rendered in 3D so the building can be seen inside and out.",
    outcome: "Shown in our Upwork portfolio.",
    features: ["Floor plans", "Exterior renderings", "Interior renderings"],
    tech: ["3D modeling", "Rendering"],
    cover: "/work/architecture-cover.jpg",
    images: [
      { src: "/work/architecture-1.jpg", w: 576, h: 1024, alt: "Rendering of a five-story apartment building with planted balconies" },
      { src: "/work/architecture-2.jpg", w: 1024, h: 576, alt: "Rendering of a glass-walled house with a timber deck and garden" },
      { src: "/work/architecture-3.jpg", w: 1024, h: 527, alt: "Rendering of a dining area with teal chairs around an oval table" },
      { src: "/work/architecture-4.jpg", w: 1024, h: 524, alt: "Rendering of a living room with a media wall and tall windows" },
    ],
    links: [upwork],
  },
  {
    slug: "power-network-mapping",
    name: "Power Network Mapping",
    kind: "GIS and drone imagery",
    summary: "Roads, buildings and water mapped from satellite and drone images for electricity distribution in Bangladesh.",
    categories: ["Engineering & Design"],
    challenge: "Managing electricity distribution across the Mymensingh and Chittagong divisions depends on knowing what is on the ground, and exactly where.",
    solution: "Features were extracted from satellite and drone images in ArcGIS Pro, then georeferenced, classified by land use and checked for accuracy.",
    outcome: "VVA's owner did this work as a GIS Specialist at the Center for Environmental and Geographic Information Services (CEGIS).",
    features: ["Road, structure and water body mapping", "Georeferencing", "Land use classification", "Quality checks"],
    tech: ["ArcGIS Pro", "ArcMap", "Remote sensing"],
    cover: "/work/gis-cover.jpg",
    images: [
      { src: "/work/gis-2.jpg", w: 1024, h: 438, alt: "Drone image in ArcGIS Pro with buildings, roads and ponds outlined by type" },
      { src: "/work/gis-1.jpg", w: 1024, h: 438, alt: "Mapped town area with every structure classified by color" },
      { src: "/work/gis-3.jpg", w: 1024, h: 439, alt: "Selected road with its attribute table" },
      { src: "/work/gis-4.jpg", w: 1024, h: 438, alt: "Mapped structures with their attribute table" },
    ],
    links: [upwork],
  },
  {
    slug: "residential-visualization",
    name: "Residential Visualization",
    kind: "Photorealistic 3D",
    summary: "Photorealistic renderings and animation of homes for an architectural firm in Bangladesh.",
    categories: ["Engineering & Design"],
    challenge: "An architectural firm needed its residential projects to look real before they were built.",
    solution: "VVA's owner worked on contract as the firm's primary 3D visualizer, handling modeling, lighting and texturing.",
    outcome: "A video compilation is in our Upwork portfolio.",
    features: ["Photorealistic still renderings", "Animated walkthroughs", "Lighting and texturing"],
    tech: ["3D modeling", "3D lighting", "3D texturing"],
    cover: "/work/interiors-cover.jpg",
    images: [{ src: "/work/interiors-1.jpg", w: 1000, h: 750, alt: "Rendering of a dark bedroom with a slatted timber wall and warm lighting" }],
    links: [upwork],
  },
  {
    slug: "revenue-tracker",
    name: "Revenue Tracker",
    kind: "Excel workbook",
    summary: "An Excel workbook that shows project revenue, costs and overall business health.",
    categories: ["Business Support"],
    challenge: "The business needed to see how much each project brought in and how the company was doing overall.",
    solution: "An Excel workbook that collects project costs and revenue, then turns them into charts.",
    outcome: "Completed in October 2021.",
    features: ["Project cost and revenue records", "Weekly cost tracking", "Business health charts"],
    tech: ["Microsoft Excel"],
    cover: "/work/tracker-cover.jpg",
    images: [{ src: "/work/tracker-1.jpg", w: 930, h: 145, alt: "Workbook charts for weekly cost, cost analysis and project health" }],
    links: [upwork],
  },
  {
    slug: "plc-batch-process",
    name: "PLC Batch Process",
    kind: "Industrial control demo",
    summary: "A demonstration project: a Schneider PLC that fills, heats, mixes and drains a tank in sequence.",
    categories: ["Engineering & Design"],
    challenge: "A batch process has to run its steps in order, hold the right level and temperature, and stop safely when something goes wrong.",
    solution: "A Schneider PLC program runs the whole sequence with alarms and safety steps built in. It works with or without its SCADA control panel.",
    outcome: "Built as a demonstration, not for a client.",
    features: ["Level and temperature control", "Alarms and safety steps", "HMI and SCADA control panel"],
    tech: ["Schneider PLC", "EcoStruxure Control Expert", "SCADA"],
    cover: "/work/plc-cover.jpg",
    images: [
      { src: "/work/plc-1.jpg", w: 1024, h: 456, alt: "PLC project in EcoStruxure Control Expert with its tuning values" },
      { src: "/work/plc-2.jpg", w: 831, h: 1024, alt: "Analog input and output variables in the PLC program" },
    ],
    links: [upwork],
  },
  {
    slug: "generator-control-panel",
    name: "Generator Control Panel",
    kind: "Electrical design",
    summary: "Panel layout and control scheme for a 1,500 kW gas generator.",
    categories: ["Engineering & Design"],
    challenge: "A 1,500 kW MWM gas generator needed a control panel, starting from the automation engineer's list of PLC inputs and outputs.",
    solution: "VVA's owner, the service engineer on the project, worked out the panel configuration and drafted the control scheme.",
    outcome: "Completed in September 2020.",
    features: ["Control scheme", "Panel configuration", "Isometric view of the panel"],
    tech: ["EPLAN", "AutoCAD"],
    cover: "/work/generator-cover.jpg",
    images: [{ src: "/work/generator-1.jpg", w: 400, h: 309, alt: "Wiring diagram for the generator's engine cooling pump" }],
    links: [upwork],
  },
];

export const ALL_WORK: Project[] = [...WORK, ...STUDIO];
export const getProject = (slug: string) => ALL_WORK.find((p) => p.slug === slug);
export const coverOf = (p: Project) => p.cover ?? p.images[0].src;

/** The pictures that circle the logo on the home page: apps and sites with studio work in between. */
export type HeroItem = { key: string; name: string; kind: string; href: string; texture: string };
const small = (src: string) => src.replace("/work/", "/ribbon/");
const heroItem = (p: Project): HeroItem => ({ key: p.slug, name: p.name, kind: p.kind, href: `/work/${p.slug}`, texture: small(coverOf(p)) });
/** The ring turns so that the last ones here come to the front first. */
const guests: HeroItem[] = ["architectural-rendering", "generator-control-panel", "revenue-tracker", "plc-batch-process", "residential-visualization", "power-network-mapping"].flatMap((slug) => STUDIO.filter((p) => p.slug === slug)).map(heroItem);
/** Spread the other work evenly between the apps, all the way around. */
export const HERO: HeroItem[] = WORK.map(heroItem);
guests.forEach((g, i) => HERO.splice(Math.round((i * (WORK.length + guests.length)) / guests.length), 0, g));
