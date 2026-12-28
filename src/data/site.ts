export const SITE = {
  name: "Visionaries Virtual Aid",
  shortName: "VVA",
  url: "https://visionariesvirtualaid.com",
  email: "info@visionariesvirtualaid.com",
  /** Shown on the contact page, after the main address. */
  otherEmails: ["visionariesvirtualaid@gmail.com"],
  /** `tel` is what the phone dials; `show` is what people read. */
  phones: [
    { tel: "+61456868847", show: "+61 456 868 847", country: "Australia" },
    { tel: "+8801673552194", show: "+880 1673 552194", country: "Bangladesh" },
    { tel: "+8801703715199", show: "+880 1703 715199", country: "Bangladesh" },
  ],
  /** Secondary website, shown on the contact page. */
  otherSite: { url: "https://tarmimhoque.com.bd/", show: "tarmimhoque.com.bd" },
  message: "People. Software. AI. One partner for your next stage of growth.",
  description:
    "Virtual assistance, custom software and AI automation from one team, for businesses in the USA, UK, Australia and Europe.",
  regions: ["USA", "UK", "Australia", "Europe"],

  /** Paste a Calendly, Cal.com or similar link here. While empty, /book shows a request form. */
  bookingUrl: "",
  /** International number, digits only, e.g. "15551234567". While empty, WhatsApp is not offered. */
  whatsapp: "",
};

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Our Work" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About Us" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];
