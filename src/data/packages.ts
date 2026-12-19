import type { ServiceAvailability } from "./agencyCatalogue";

export interface ServicePackage {
  id: string;
  name: string;
  idealCustomer: string;
  billingType: "One-Time Project" | "Monthly Retainer" | "One-Time + Optional Retainer";
  availability: ServiceAvailability;
  includedServices: string[];
  optionalAddOns: string[];
  deliveryFactors: string[];
  exclusions: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const servicePackages: ServicePackage[] = [
  {
    id: "pkg-business-launch",
    name: "Business Launch Package",
    idealCustomer: "New businesses and local brands establishing a credible first online footprint.",
    billingType: "One-Time Project",
    availability: "AVAILABLE",
    includedServices: [
      "Custom mobile-first business website (up to 5 core pages)",
      "WhatsApp & validated contact form integration",
      "Technical SEO fundamentals & Google Search Console readiness",
      "Domain & Vercel/cloud deployment assistance",
    ],
    optionalAddOns: [
      "AI FAQ chatbot widget",
      "Additional product catalogue pages",
      "Brand logo & social kit (Coming Soon)",
    ],
    deliveryFactors: [
      "Number of pages & custom sections",
      "Readiness of business copy and product photos",
      "Third-party booking or CRM integrations",
    ],
    exclusions: [
      "Domain registration & third-party paid SaaS subscriptions",
      "Paid advertising spend",
    ],
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?type=Business%20Launch%20Package",
  },
  {
    id: "pkg-digital-presence",
    name: "Digital Presence Package",
    idealCustomer: "Growing companies upgrading an outdated website into a search-ready lead engine.",
    billingType: "One-Time Project",
    availability: "AVAILABLE",
    includedServices: [
      "Website redesign with modern Next.js UI & accessibility",
      "Technical SEO, Schema.org entity graph & AEO/GEO structure",
      "Core Web Vitals & image optimization",
      "Analytics event tracking setup",
    ],
    optionalAddOns: [
      "Insights/blog MDX content setup",
      "Lead capture CRM webhook automation",
    ],
    deliveryFactors: [
      "Existing URL migration & redirect mapping",
      "Content volume & custom interactive mockups",
    ],
    exclusions: [
      "Ongoing monthly content writing retainers",
      "Guaranteed search ranking positions",
    ],
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?type=Digital%20Presence%20Package",
  },
  {
    id: "pkg-ecommerce-growth",
    name: "E-Commerce Growth Package",
    idealCustomer: "Retailers, perfume brands, and D2C stores selling products online or via WhatsApp.",
    billingType: "One-Time + Optional Retainer",
    availability: "AVAILABLE",
    includedServices: [
      "E-commerce storefront or Shopify setup with mobile checkout",
      "Filterable product catalogue & variant pages",
      "WhatsApp order enquiry & automated confirmation triggers",
      "E-commerce SEO & Product Schema readiness",
    ],
    optionalAddOns: [
      "AI shopping & order FAQ assistant",
      "Meta Ads & product reel creative roadmap (Coming Soon)",
    ],
    deliveryFactors: [
      "SKU count & variant complexity",
      "Payment gateway, shipping & tax configuration",
    ],
    exclusions: [
      "Product photography shoots",
      "Third-party payment gateway transaction fees",
    ],
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?type=E-Commerce%20Growth%20Package",
  },
  {
    id: "pkg-ai-automation",
    name: "AI Automation Package",
    idealCustomer: "Teams losing hours to repetitive customer replies, lead routing, and document handling.",
    billingType: "One-Time + Optional Retainer",
    availability: "AVAILABLE",
    includedServices: [
      "Workflow audit & permission boundary design",
      "AI chatbot or RAG document assistant grounded in your data",
      "n8n / official WhatsApp & CRM lead automation",
      "Human escalation & error-handling safeguards",
    ],
    optionalAddOns: [
      "Custom internal admin dashboard",
      "Invoice & appointment booking triggers",
    ],
    deliveryFactors: [
      "Number of connected tools and APIs",
      "Volume and format of knowledge-base documents",
    ],
    exclusions: [
      "Third-party LLM API token usage & n8n cloud hosting",
      "Unofficial scraping or spam messaging bots",
    ],
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?type=AI%20Automation%20Package",
  },
  {
    id: "pkg-branding",
    name: "Branding Package",
    idealCustomer: "Founders and consumer brands launching a cohesive visual identity.",
    billingType: "One-Time Project",
    availability: "COMING_SOON",
    includedServices: [
      "Primary, secondary & monochrome SVG logo suite",
      "Brand colour palette & typography pairing guidelines",
      "Social media profile avatar & highlight covers",
      "Visiting card & basic digital stationery templates",
    ],
    optionalAddOns: [
      "Product packaging & label layout",
      "Pitch deck / company profile design",
    ],
    deliveryFactors: [
      "Number of packaging SKUs or print collateral items",
      "Revision rounds required",
    ],
    exclusions: [
      "Physical printing and manufacturing costs",
      "Trademark legal registration",
    ],
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?type=Branding%20Package",
  },
  {
    id: "pkg-social-media",
    name: "Social Media Management Package",
    idealCustomer: "Businesses building an authentic Instagram presence without bots or fake followers.",
    billingType: "Monthly Retainer",
    availability: "COMING_SOON",
    includedServices: [
      "Instagram profile, bio & highlights optimization",
      "Monthly content calendar & caption copywriting",
      "Carousel, static post & short-form Reel editing",
      "Monthly organic performance summary",
    ],
    optionalAddOns: [
      "LinkedIn founder content adaptation",
      "Official Instagram DM enquiry automation",
    ],
    deliveryFactors: [
      "Monthly post & Reel volume",
      "Raw product footage availability from client",
    ],
    exclusions: [
      "Fake followers, engagement pods, or guaranteed viral reach",
      "Paid ad spend",
    ],
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?type=Social%20Media%20Package",
  },
  {
    id: "pkg-performance-marketing",
    name: "Performance Marketing Package",
    idealCustomer: "Brands with validated offers ready to test Meta Ads or Google Search campaigns.",
    billingType: "Monthly Retainer",
    availability: "COMING_SOON",
    includedServices: [
      "Ad account audit & conversion tracking checklist",
      "Campaign structure, audience research & ad copy",
      "A/B creative testing & landing page alignment",
      "Transparent monthly CTR, CPC, CPL & ROAS reporting",
    ],
    optionalAddOns: [
      "Dedicated high-speed campaign landing page",
      "Video ad creative production",
    ],
    deliveryFactors: [
      "Number of active platforms (Meta, Google, LinkedIn)",
      "Monthly creative refresh cadence",
    ],
    exclusions: [
      "Client advertising budget (paid directly to Meta/Google)",
      "Guaranteed leads, sales, or ROAS figures",
    ],
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?type=Performance%20Marketing%20Package",
  },
  {
    id: "pkg-complete-transformation",
    name: "Complete Digital Transformation Package",
    idealCustomer: "Businesses combining custom software, AI automation, and multi-channel digital growth.",
    billingType: "One-Time + Optional Retainer",
    availability: "LIMITED_AVAILABILITY",
    includedServices: [
      "Custom web platform, SaaS, or e-commerce engineering",
      "AI support/lead automation & CRM integration",
      "Technical SEO, AEO & GEO architecture",
      "Phased rollout roadmap for creative & marketing channels",
    ],
    optionalAddOns: [
      "Dedicated admin & analytics dashboards",
      "Ongoing engineering & growth advisory",
    ],
    deliveryFactors: [
      "Software architecture scope & third-party APIs",
      "Phased milestone timeline",
    ],
    exclusions: [
      "Third-party cloud, LLM API, and paid media budgets",
    ],
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?type=Complete%20Digital%20Transformation",
  },
];
