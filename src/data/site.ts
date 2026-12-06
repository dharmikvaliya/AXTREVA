export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "AXTREVA TECHNOLOGIES",
  shortName: "AXTREVA",
  tagline: "BUILD. AUTOMATE. SECURE. EVOLVE.",
  positioning: "Technology & Product Innovation Company",
  mission:
    "To transform business ideas and real-world problems into scalable digital products through software engineering, SaaS development, artificial intelligence and intelligent automation.",
  vision:
    "To become a technology company that builds useful digital products, develops intelligent systems and creates technology that helps businesses grow.",
  description:
    "AXTREVA TECHNOLOGIES is a technology and product innovation company focused on SaaS platforms, AI-powered applications, intelligent automation, and full-stack software engineering.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://axtreva.com",
  founder: {
    name: "Dharmik Valiya",
    email: "dharmikvaliya05@gmail.com",
    github: "https://github.com/dharmikvaliya",
    linkedin: "https://www.linkedin.com/in/dharmikvaliya",
    portfolio: "https://portfolio-i8pj.vercel.app/",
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
