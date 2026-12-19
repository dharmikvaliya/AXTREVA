import type { ServiceAvailability } from "./agencyCatalogue";

export interface IndustrySolution {
  slug: string;
  name: string;
  sectorGroup: string;
  status: "published" | "draft";
  headline: string;
  summary: string;
  seoTitle: string;
  metaDescription: string;
  challenges: string[];
  recommendedSolutions: {
    title: string;
    detail: string;
    availability: ServiceAvailability;
  }[];
  techStackAndChannels: string[];
  faqs: { question: string; answer: string }[];
}

export const industriesData: IndustrySolution[] = [
  {
    slug: "perfume-brands",
    name: "Perfume & Fragrance Brands",
    sectorGroup: "Retail & D2C",
    status: "published",
    headline: "Digital Storefronts, Fragrance Catalogues & Brand Systems for Perfume Businesses",
    summary:
      "Help D2C and boutique perfume brands present fragrance notes clearly, enable WhatsApp or e-commerce ordering, and automate customer follow-ups.",
    seoTitle: "Website, E-Commerce & Digital Solutions for Perfume Brands | AXTREVA",
    metaDescription:
      "Product catalogue websites, WhatsApp ordering, e-commerce integration, branding roadmap, and enquiry automation for perfume businesses.",
    challenges: [
      "Customers hesitate to buy fragrances online without clear top, heart, and base note storytelling.",
      "High dependency on Instagram DMs leads to slow replies and missed repeat orders.",
      "Generic marketplace listings dilute luxury bottle positioning and pricing power.",
    ],
    recommendedSolutions: [
      {
        title: "Fragrance Catalogue & E-Commerce Website",
        detail:
          "Filterable collections by scent family, concentration, bottle size, and detailed fragrance note breakdowns.",
        availability: "AVAILABLE",
      },
      {
        title: "WhatsApp Ordering & Enquiry Automation",
        detail:
          "One-tap product enquiry pre-filled with bottle size and quantity, plus automated order status updates via official APIs.",
        availability: "AVAILABLE",
      },
      {
        title: "Technical SEO & Product Schema",
        detail:
          "Structured product metadata so local and international buyers discover your brand organically.",
        availability: "AVAILABLE",
      },
      {
        title: "Perfume Branding, Packaging & Product Reels",
        detail:
          "Minimalist label direction, social feed kits, promotional Reels, and Meta Ads campaign planning.",
        availability: "COMING_SOON",
      },
    ],
    techStackAndChannels: [
      "Next.js Storefront",
      "WhatsApp Business API",
      "Product Schema.org",
      "Meta Ads & Reels (Roadmap)",
    ],
    faqs: [
      {
        question: "Can a perfume brand start with WhatsApp ordering before full online payments?",
        answer:
          "Yes. Many boutique fragrance brands start with a fast product catalogue website connected directly to WhatsApp ordering, then add full payment gateway checkout as order volume grows.",
      },
    ],
  },
  {
    slug: "local-retailers",
    name: "Local Retailers & Showrooms",
    sectorGroup: "Retail & Commerce",
    status: "published",
    headline: "Turn Local Footfall & WhatsApp Enquiries into an Organized Digital Storefront",
    summary:
      "Practical websites, Google Business Profile optimization, and automated enquiry workflows for clothing stores, jewellery showrooms, and specialty retailers.",
    seoTitle: "Websites, Local SEO & Automation for Local Retailers | AXTREVA",
    metaDescription:
      "Mobile-first websites, local SEO, WhatsApp ordering, and enquiry automation for local retail stores in India.",
    challenges: [
      "Local buyers search Google Maps and Instagram before visiting a physical showroom.",
      "Updating seasonal stock across WhatsApp broadcasts and spreadsheets takes hours every week.",
      "Slow or outdated websites fail to reflect the real quality of in-store products.",
    ],
    recommendedSolutions: [
      {
        title: "Mobile-First Business & Catalogue Website",
        detail:
          "Showcase categories, showroom locations, timings, and direct WhatsApp catalogue enquiries.",
        availability: "AVAILABLE",
      },
      {
        title: "Local SEO & Google Business Optimization",
        detail:
          "Clean location metadata, fast mobile loading, and structured service/product pages for regional search.",
        availability: "AVAILABLE",
      },
      {
        title: "WhatsApp Lead & Follow-Up Automation",
        detail:
          "Automatically log customer enquiries and route stock questions to the right sales contact.",
        availability: "AVAILABLE",
      },
      {
        title: "Festival Creatives & Local Meta Ads",
        detail:
          "Seasonal offer graphics, promotional Reels, and hyperlocal radius ad planning.",
        availability: "COMING_SOON",
      },
    ],
    techStackAndChannels: [
      "Next.js",
      "Local SEO",
      "WhatsApp Business Workflows",
      "Google Search Console",
    ],
    faqs: [
      {
        question: "Do I need a full e-commerce checkout if most customers visit my store?",
        answer:
          "Not necessarily. A fast digital catalogue with store directions, verified contact links, and WhatsApp product enquiry is often the highest-converting first step.",
      },
    ],
  },
  {
    slug: "startups",
    name: "Startups & SaaS Founders",
    sectorGroup: "Technology",
    status: "published",
    headline: "From Zero to Validated SaaS MVP, AI Workflows & Launch Presence",
    summary:
      "Engineering-led MVP development, multi-tenant dashboards, AI integrations, and technical SEO foundations for early-stage founders.",
    seoTitle: "SaaS MVP Development & AI Engineering for Startups | AXTREVA",
    metaDescription:
      "Launch-ready SaaS MVPs, AI agent integrations, landing pages, and technical SEO for startups.",
    challenges: [
      "Over-engineering delays launch while fragile no-code prototypes hit scaling walls.",
      "Founders need one reliable technical partner covering frontend, backend APIs, and AI.",
      "Launch websites often lack structured SEO and clear product positioning.",
    ],
    recommendedSolutions: [
      {
        title: "SaaS & MVP Engineering",
        detail:
          "Production TypeScript, Next.js, Node.js, and MongoDB/PostgreSQL foundations with auth and admin dashboards.",
        availability: "AVAILABLE",
      },
      {
        title: "AI Feature & RAG Integration",
        detail:
          "Embed practical LLM workflows, document intelligence, and tool-calling agents directly into your product.",
        availability: "AVAILABLE",
      },
      {
        title: "Launch Website & Technical SEO",
        detail:
          "Fast marketing site, Open Graph previews, and clean Schema.org entity setup from day one.",
        availability: "AVAILABLE",
      },
      {
        title: "Product Launch Reels & Brand Identity",
        detail:
          "Motion showcase videos and cohesive visual brand kits for investor and customer launches.",
        availability: "COMING_SOON",
      },
    ],
    techStackAndChannels: [
      "Next.js & React",
      "Node.js & Express",
      "LLM / RAG Pipelines",
      "Technical SEO",
    ],
    faqs: [
      {
        question: "How does AXTREVA scope a startup MVP?",
        answer:
          "We strip the roadmap down to the single core workflow users need to test value, build it with clean maintainable code, and avoid premature complexity.",
      },
    ],
  },
  {
    slug: "ecommerce-brands",
    name: "E-Commerce & D2C Brands",
    sectorGroup: "Retail & D2C",
    status: "published",
    headline: "High-Speed Storefronts, Automated Support & Conversion Architecture",
    summary:
      "Custom and Shopify storefronts engineered for fast mobile browsing, AI customer support, and structured e-commerce SEO.",
    seoTitle: "E-Commerce Website, Automation & SEO Solutions | AXTREVA",
    metaDescription:
      "Fast e-commerce websites, AI order support chatbots, WhatsApp automation, and e-commerce SEO for D2C brands.",
    challenges: [
      "Bloated storefront scripts slow down mobile checkout and raise ad bounce rates.",
      "Support teams spend hours answering repetitive shipping, sizing, and order status questions.",
      "Product pages lack clean metadata for Google and AI shopping discovery.",
    ],
    recommendedSolutions: [
      {
        title: "Custom E-Commerce or Shopify Engineering",
        detail:
          "Lightweight product discovery, fast image optimization, and friction-free checkout flows.",
        availability: "AVAILABLE",
      },
      {
        title: "AI Customer Support & Order Assistants",
        detail:
          "Grounded chatbots handling FAQs and routing complex support tickets cleanly to your team.",
        availability: "AVAILABLE",
      },
      {
        title: "E-Commerce Technical SEO",
        detail:
          "Canonical hygiene, structured category architecture, and Core Web Vitals optimization.",
        availability: "AVAILABLE",
      },
      {
        title: "Performance Ads & Product Video Creatives",
        detail:
          "Retargeting campaign structures and short-form product advertisement reels.",
        availability: "COMING_SOON",
      },
    ],
    techStackAndChannels: [
      "Next.js / Shopify",
      "AI Support Assistants",
      "Core Web Vitals",
      "n8n Order Workflows",
    ],
    faqs: [
      {
        question: "Should an e-commerce brand choose Shopify or a custom Next.js store?",
        answer:
          "Shopify is ideal for standard retail operations needing quick plugins; custom Next.js excels when you need bespoke configurators, custom SaaS logic, or maximum frontend speed.",
      },
    ],
  },
  // Planned / Draft industries (noindex until dedicated deep content is authored)
  {
    slug: "clothing-stores",
    name: "Clothing & Apparel Stores",
    sectorGroup: "Retail & D2C",
    status: "draft",
    headline: "Lookbook Websites & Social Commerce for Apparel Brands",
    summary: "Catalogues, size guides, WhatsApp ordering, and seasonal creative systems.",
    seoTitle: "Digital Solutions for Clothing Stores | AXTREVA",
    metaDescription: "Websites and automation roadmap for clothing and apparel stores.",
    challenges: ["Seasonal inventory turnover", "DM order overload"],
    recommendedSolutions: [],
    techStackAndChannels: ["Next.js", "WhatsApp Ordering"],
    faqs: [],
  },
  {
    slug: "jewellery-stores",
    name: "Jewellery Stores",
    sectorGroup: "Retail & Luxury",
    status: "draft",
    headline: "High-Trust Digital Showrooms for Jewellery Businesses",
    summary: "Collection showcases, appointment booking, and enquiry automation.",
    seoTitle: "Websites for Jewellery Stores | AXTREVA",
    metaDescription: "Digital showcase and appointment workflows for jewellery stores.",
    challenges: ["Trust building online", "Custom order enquiries"],
    recommendedSolutions: [],
    techStackAndChannels: ["Next.js", "Appointment Automation"],
    faqs: [],
  },
  {
    slug: "restaurants-cafes",
    name: "Restaurants & Cafes",
    sectorGroup: "Hospitality",
    status: "draft",
    headline: "Digital QR Menus, Table Enquiries & Local Discovery",
    summary: "Fast mobile menus, QR collateral, and local search visibility.",
    seoTitle: "Digital Solutions for Restaurants & Cafes | AXTREVA",
    metaDescription: "QR menus, websites, and local SEO for restaurants and cafes.",
    challenges: ["Outdated PDF menus", "Commission-heavy delivery apps"],
    recommendedSolutions: [],
    techStackAndChannels: ["QR Menus", "Local SEO"],
    faqs: [],
  },
  {
    slug: "hotels-resorts",
    name: "Hotels & Resorts",
    sectorGroup: "Hospitality",
    status: "draft",
    headline: "Direct Booking Websites & Guest Enquiry Automation",
    summary: "Room showcases, direct enquiry routing, and local/international SEO.",
    seoTitle: "Websites for Hotels & Resorts | AXTREVA",
    metaDescription: "Direct booking websites and automation for hotels and resorts.",
    challenges: ["OTA dependency", "Slow mobile galleries"],
    recommendedSolutions: [],
    techStackAndChannels: ["Next.js", "WhatsApp Enquiry"],
    faqs: [],
  },
  {
    slug: "real-estate",
    name: "Real Estate Businesses",
    sectorGroup: "Property",
    status: "draft",
    headline: "Property Portals & Automated Site-Visit Lead Qualification",
    summary: "Project showcase pages, brochure downloads, and CRM lead routing.",
    seoTitle: "Websites & Lead Automation for Real Estate | AXTREVA",
    metaDescription: "Property showcase websites and CRM lead automation for real estate.",
    challenges: ["Unqualified enquiries", "Slow follow-ups"],
    recommendedSolutions: [],
    techStackAndChannels: ["CRM Workflows", "Landing Pages"],
    faqs: [],
  },
  {
    slug: "doctors-clinics",
    name: "Doctors & Clinics",
    sectorGroup: "Healthcare",
    status: "draft",
    headline: "Patient-Friendly Clinic Websites & Appointment Booking Automation",
    summary: "Accessible clinic profiles, treatment FAQs, and WhatsApp/calendar reminders.",
    seoTitle: "Websites & Booking Automation for Clinics | AXTREVA",
    metaDescription: "Clinic websites and appointment workflows for doctors and healthcare practices.",
    challenges: ["Manual phone scheduling", "Missed appointments"],
    recommendedSolutions: [],
    techStackAndChannels: ["Appointment Automation", "Local SEO"],
    faqs: [],
  },
  {
    slug: "hospitals",
    name: "Hospitals & Medical Centres",
    sectorGroup: "Healthcare",
    status: "draft",
    headline: "Department Directories & Patient Support Systems",
    summary: "Structured specialist directories, accessible navigation, and enquiry routing.",
    seoTitle: "Digital Platforms for Hospitals | AXTREVA",
    metaDescription: "Accessible web platforms and enquiry routing for hospitals.",
    challenges: ["Complex department discovery", "Mobile accessibility"],
    recommendedSolutions: [],
    techStackAndChannels: ["Next.js", "Accessible UI"],
    faqs: [],
  },
  {
    slug: "educational-institutes",
    name: "Educational Institutes & Coaching Classes",
    sectorGroup: "Education",
    status: "draft",
    headline: "Course Portals, Admission Enquiries & Student Support Assistants",
    summary: "Structured course pages, syllabus downloads, and automated admission follow-ups.",
    seoTitle: "Websites & Automation for Educational Institutes | AXTREVA",
    metaDescription: "Websites and admission enquiry automation for institutes and coaching classes.",
    challenges: ["Repetitive admission FAQs", "Fragmented student portals"],
    recommendedSolutions: [],
    techStackAndChannels: ["AI FAQ Assistant", "Course Portals"],
    faqs: [],
  },
  {
    slug: "gyms-fitness-salons",
    name: "Gyms, Fitness Centres & Beauty Salons",
    sectorGroup: "Wellness",
    status: "draft",
    headline: "Membership Showcases, Booking Flows & Local Visibility",
    summary: "Service menus, trial booking forms, and WhatsApp appointment confirmations.",
    seoTitle: "Digital Solutions for Gyms & Salons | AXTREVA",
    metaDescription: "Websites and booking automation for fitness studios and salons.",
    challenges: ["No-show bookings", "Local competition"],
    recommendedSolutions: [],
    techStackAndChannels: ["Booking Workflows", "Local SEO"],
    faqs: [],
  },
  {
    slug: "photographers-architects-designers",
    name: "Photographers, Architects & Interior Designers",
    sectorGroup: "Creative Studios",
    status: "draft",
    headline: "Editorial Portfolio Websites Built for High-Resolution Visuals",
    summary: "Fast AVIF/WebP project galleries, inquiry qualifiers, and clean typography.",
    seoTitle: "Portfolio Websites for Architects & Designers | AXTREVA",
    metaDescription: "High-speed portfolio websites for photographers, interior designers, and architects.",
    challenges: ["Heavy slow image galleries", "Generic templates"],
    recommendedSolutions: [],
    techStackAndChannels: ["Next.js Image Optimization", "Custom Portfolios"],
    faqs: [],
  },
  {
    slug: "manufacturers",
    name: "Manufacturers & B2B Suppliers",
    sectorGroup: "Industrial & B2B",
    status: "draft",
    headline: "B2B Product Catalogues, RFQ Workflows & International SEO",
    summary: "Technical specification portals and automated export/buyer RFQ routing.",
    seoTitle: "B2B Websites & RFQ Automation for Manufacturers | AXTREVA",
    metaDescription: "B2B websites, spec catalogues, and international SEO for manufacturers.",
    challenges: ["Outdated PDFs", "Slow RFQ handling"],
    recommendedSolutions: [],
    techStackAndChannels: ["B2B Portals", "International SEO"],
    faqs: [],
  },
  {
    slug: "freelancers-personal-brands",
    name: "Freelancers & Personal Brands",
    sectorGroup: "Individuals",
    status: "draft",
    headline: "Authority Portfolios, Lead Capture & Content Hubs",
    summary: "Personal brand websites engineered to convert profile visits into client calls.",
    seoTitle: "Personal Brand & Portfolio Websites | AXTREVA",
    metaDescription: "Custom portfolio websites and personal brand SEO for founders and consultants.",
    challenges: ["Looking indistinguishable on social links", "No owned search presence"],
    recommendedSolutions: [],
    techStackAndChannels: ["Next.js", "Person Schema.org"],
    faqs: [],
  },
  {
    slug: "ngos-trusts",
    name: "NGOs & Charitable Trusts",
    sectorGroup: "Non-Profit",
    status: "draft",
    headline: "Transparent Impact Portals & Volunteer/Donor Workflows",
    summary: "Accessible storytelling, initiative pages, and clean enquiry systems.",
    seoTitle: "Websites for NGOs & Charitable Trusts | AXTREVA",
    metaDescription: "Accessible, transparent websites for NGOs and charitable trusts.",
    challenges: ["Limited technical staff", "Cluttered information"],
    recommendedSolutions: [],
    techStackAndChannels: ["Accessible Web", "Structured Content"],
    faqs: [],
  },
];

export function getPublishedIndustries(): IndustrySolution[] {
  return industriesData.filter((item) => item.status === "published");
}

export function getDraftIndustries(): IndustrySolution[] {
  return industriesData.filter((item) => item.status === "draft");
}

export function getIndustryBySlug(slug: string): IndustrySolution | undefined {
  return industriesData.find((item) => item.slug === slug);
}
