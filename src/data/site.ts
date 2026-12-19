export interface NavItem {
  label: string;
  href: string;
}

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://axtreva.vercel.app";

export const siteConfig = {
  name: "AXTREVA TECHNOLOGIES",
  shortName: "AXTREVA",
  tagline: "BUILD. BRAND. AUTOMATE. GROW.",
  positioning: "Technology, Digital Product & Growth Agency",
  mission:
    "To bring software engineering, AI automation, digital presence, and creative systems together so businesses can launch, automate operations, and grow sustainably.",
  vision:
    "To become a trusted digital partner for startups and growing businesses—combining engineering rigour with practical AI, design, and search visibility.",
  description:
    "AXTREVA brings technology, design, digital marketing and intelligent automation together to help businesses build their brand, establish their online presence and grow their operations.",
  url: rawSiteUrl.replace(/\/+$/, ""),
  region: "Gujarat, India",
  serviceArea: ["Gujarat, India", "India", "International"],
  languages: ["en"],
  isPreview: process.env.VERCEL_ENV === "preview",
  social: {
    instagram: "https://www.instagram.com/axtreva.tech/",
  },
  founder: {
    name: "Dharmik Valiya",
    email: "dharmikvaliya05@gmail.com",
    github: "https://github.com/dharmikvaliya",
    linkedin: "https://www.linkedin.com/in/dharmikvaliya",
    portfolio: "https://dharmikvaliya.vercel.app/",
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Projects", href: "/projects" },
    { label: "Insights", href: "/insights" },
    { label: "Founder", href: "/founder" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  cta: {
    label: "LET'S TALK",
    href: "/contact",
  },
};
