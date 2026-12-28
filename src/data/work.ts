export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  features: string[];
  tech: string[];
  images: { src: string; w: number; h: number; alt: string }[];
  links: { label: string; url: string }[];
};

const play = (id: string) => ({ label: "Google Play", url: `https://play.google.com/store/apps/details?id=${id}` });

export const WORK: Project[] = [
  {
    slug: "otoride",
    name: "OTORide",
    kind: "Shared mobility app",
    summary: "A rider app for shared e-scooters, e-bikes and mopeds.",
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
    features: ["Live vehicle monitoring", "Bulk hardware commands", "Task management", "AI-driven fleet insights"],
    tech: ["Flutter", "IoT", "Fleet operations"],
    images: [1, 2, 3].map((n) => ({ src: `/work/fleet-manager-${n}.jpg`, w: 900, h: 1600, alt: `Fleet Manager 2.0, screen ${n}` })),
    links: [play("com.otoride.operatorapp"), { label: "App Store", url: "https://apps.apple.com/us/app/fleet-manager-2-0/id1588617371" }],
  },
  {
    slug: "convay-app",
    name: "Convay Mobile",
    kind: "Video meeting app",
    summary: "The Convay meeting platform on iPhone and Android.",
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
    features: ["Word search", "Text-to-speech pronunciation"],
    tech: ["React Native", "Text-to-speech"],
    images: [{ src: "/work/kothamala.jpg", w: 768, h: 1248, alt: "Kothamala dictionary showing a Bangla word" }],
    links: [{ label: "Open Kothamala", url: "https://kotha-mala.netlify.app/" }],
  },
];

export const getProject = (slug: string) => WORK.find((p) => p.slug === slug);
/** Smaller copies used as 3D textures. */
export const ribbonImage = (p: Project) => p.images[0].src.replace("/work/", "/ribbon/");
