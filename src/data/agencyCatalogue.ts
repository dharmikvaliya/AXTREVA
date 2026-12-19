export type ServiceAvailability =
  | "AVAILABLE"
  | "LIMITED_AVAILABILITY"
  | "COMING_SOON"
  | "DRAFT";

export type AgencyCategorySlug =
  | "web-software-development"
  | "ai-automation"
  | "digital-marketing"
  | "performance-marketing"
  | "social-media-management"
  | "branding-graphic-design"
  | "video-creative-production"
  | "seo-ai-search";

export interface AgencyFaq {
  question: string;
  answer: string;
}

export interface AgencyServiceItem {
  id: string;
  name: string;
  category: AgencyCategorySlug;
  slug: string;
  detailPageSlug?: string;
  shortDescription: string;
  detailedDescription: string;
  iconName: string;
  heroImage: string;
  businessBenefits: string[];
  deliverables: string[];
  deliveryProcess: string[];
  relatedServices: string[];
  faqs: AgencyFaq[];
  seoTitle: string;
  metaDescription: string;
  targetSearchIntent: string;
  relevantProjectSlugs: string[];
  availability: ServiceAvailability;
  ctaLabel: string;
  displayOrder: number;
  featured: boolean;
}

export interface AgencyCategoryMetric {
  code: string;
  label: string;
  explanation: string;
}

export interface AgencyCategory {
  number: string;
  slug: AgencyCategorySlug;
  name: string;
  shortTitle: string;
  headline: string;
  description: string;
  iconName: string;
  availabilitySummary: string;
  isCoreAvailable: boolean;
  ctaLabel: string;
  ctaHref: string;
  seoTitle: string;
  metaDescription: string;
  highlights: string[];
  workflowSteps: { title: string; detail: string }[];
  metricsExplained?: AgencyCategoryMetric[];
  importantNotes?: string[];
  faqs: AgencyFaq[];
}

export const availabilityLabels: Record<
  ServiceAvailability,
  { label: string; badgeClass: string; description: string }
> = {
  AVAILABLE: {
    label: "Available Now",
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
    description: "Actively delivered by AXTREVA with verified engineering experience.",
  },
  LIMITED_AVAILABILITY: {
    label: "Limited Availability",
    badgeClass: "border-blue-200 bg-blue-50 text-[#2563EB]",
    description: "Available on a selective project basis depending on scope and schedule.",
  },
  COMING_SOON: {
    label: "Coming Soon",
    badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
    description: "Planned agency expansion service. Join the early enquiry list.",
  },
  DRAFT: {
    label: "In Preparation",
    badgeClass: "border-slate-200 bg-slate-100 text-slate-600",
    description: "Internal roadmap service not yet publicly launched.",
  },
};

export const agencyCategories: AgencyCategory[] = [
  {
    number: "01",
    slug: "web-software-development",
    name: "Web & Software Development",
    shortTitle: "Web & Software",
    headline: "Websites, E-Commerce, SaaS & Custom Software Engineering",
    description:
      "Production-grade business websites, online stores, SaaS platforms, admin dashboards, and full-stack MERN/Next.js applications built for speed, security, and maintainability.",
    iconName: "Code2",
    availabilitySummary: "Core Engineering Capability — Available Now",
    isCoreAvailable: true,
    ctaLabel: "Start a Web or Software Project",
    ctaHref: "/contact?type=Website%20%2F%20Web%20Application",
    seoTitle: "Web & Software Development Services | AXTREVA",
    metaDescription:
      "Business websites, e-commerce platforms, SaaS MVPs, admin dashboards, and custom full-stack software built by AXTREVA Technologies.",
    highlights: [
      "Business, corporate, and personal portfolio websites",
      "E-commerce storefronts & WhatsApp ordering flows",
      "SaaS MVP engineering, authentication & billing architecture",
      "Custom CRM, ERP, and internal admin dashboards",
      "Performance optimization, redesigns & hosting assistance",
    ],
    workflowSteps: [
      {
        title: "Requirements & Architecture",
        detail:
          "Define user journeys, data models, page structure, and integration scope before writing production code.",
      },
      {
        title: "UI Engineering & Component System",
        detail:
          "Build responsive, accessible layouts with semantic HTML, clean typography, and reusable components.",
      },
      {
        title: "Backend, APIs & Security",
        detail:
          "Implement validated REST APIs, database schemas, role-based access control, and safe deployment pipelines.",
      },
      {
        title: "QA, Core Web Vitals & Launch",
        detail:
          "Verify mobile responsiveness, SEO metadata, console cleanliness, and production hosting setup.",
      },
    ],
    faqs: [
      {
        question: "What types of websites and software does AXTREVA build today?",
        answer:
          "AXTREVA actively builds business websites, corporate sites, portfolios, landing pages, e-commerce storefronts, SaaS MVPs, admin dashboards, and custom MERN/Next.js web applications.",
      },
      {
        question: "Can you redesign or speed up an existing website?",
        answer:
          "Yes. We audit existing sites for layout issues, slow loading, and technical SEO gaps, then rebuild or optimize them without disrupting your domain.",
      },
    ],
  },
  {
    number: "02",
    slug: "ai-automation",
    name: "AI & Automation",
    shortTitle: "AI & Automation",
    headline: "AI Agents, Chatbots & Intelligent Business Workflow Automation",
    description:
      "Practical LLM integrations, RAG document intelligence, AI support assistants, and automated lead/CRM/WhatsApp workflows operating within explicit permissions and human oversight.",
    iconName: "Bot",
    availabilitySummary: "Core AI Engineering Capability — Available Now",
    isCoreAvailable: true,
    ctaLabel: "Automate Your Workflow",
    ctaHref: "/contact?type=AI%20Automation",
    seoTitle: "AI Agents & Business Automation Services | AXTREVA",
    metaDescription:
      "Custom AI chatbots, RAG systems, AI agents, and business workflow automation with official APIs and human oversight.",
    highlights: [
      "AI chatbots & customer support assistants",
      "Retrieval-Augmented Generation (RAG) & document intelligence",
      "WhatsApp Business & Instagram DM official API workflows",
      "Lead capture, qualification, CRM sync & follow-up automation",
      "n8n, webhook, invoice & appointment booking workflows",
    ],
    workflowSteps: [
      {
        title: "Process Mapping & Guardrails",
        detail:
          "Identify repetitive bottlenecks and define exact permissions, approval checkpoints, and fallback rules.",
      },
      {
        title: "API & Knowledge Integration",
        detail:
          "Connect official platform APIs, business documents, CRMs, or calendars using structured validation.",
      },
      {
        title: "Testing & Reliability Checks",
        detail:
          "Validate edge cases, prompt boundaries, rate limits, and logging before enabling live workflows.",
      },
    ],
    importantNotes: [
      "All messaging automations use official platform-compliant APIs and respect customer consent and privacy rules.",
      "AI agents are engineered with configured permissions, tool boundaries, and human-in-the-loop oversight.",
    ],
    faqs: [
      {
        question: "Do AXTREVA AI automations use official WhatsApp and Instagram APIs?",
        answer:
          "Yes. We build integrations using official, platform-compliant APIs and webhooks—never unauthorized scraping or spam bots.",
      },
      {
        question: "Are AI agents fully autonomous without human oversight?",
        answer:
          "No. Real-world business AI agents are built with strict tool permissions, validation rules, and human escalation paths for sensitive actions.",
      },
    ],
  },
  {
    number: "03",
    slug: "digital-marketing",
    name: "Digital Marketing",
    shortTitle: "Digital Marketing",
    headline: "Full-Funnel Digital Strategy, Lead Generation & Conversion Growth",
    description:
      "Structured online promotion, funnel architecture, conversion optimization, email marketing, and audience research designed to connect technology with measurable customer acquisition.",
    iconName: "Megaphone",
    availabilitySummary: "Expanding Agency Service — Coming Soon",
    isCoreAvailable: false,
    ctaLabel: "Request Early Consultation",
    ctaHref: "/contact?type=Digital%20Marketing",
    seoTitle: "Digital Marketing Services (Expanding) | AXTREVA",
    metaDescription:
      "Digital marketing strategy, funnel development, conversion rate optimization, content marketing, and reporting roadmap by AXTREVA.",
    highlights: [
      "Digital marketing strategy & online business promotion",
      "Marketing funnel architecture & conversion rate optimization (CRO)",
      "Competitor analysis & target audience research",
      "Email marketing, content marketing & product launch campaigns",
      "Local business marketing & monthly performance reporting",
    ],
    workflowSteps: [
      {
        title: "Audience & Offer Audit",
        detail:
          "Understand your product positioning, customer objections, and existing digital touchpoints.",
      },
      {
        title: "Funnel & Landing Page Alignment",
        detail:
          "Pair clear messaging with fast, conversion-focused landing pages and enquiry tracking.",
      },
      {
        title: "Campaign Execution & Reporting",
        detail:
          "Track real user behaviour and enquiries through transparent monthly performance reviews.",
      },
    ],
    importantNotes: [
      "Digital Marketing retainer packages are currently in our agency expansion roadmap (Coming Soon).",
      "AXTREVA never guarantees specific sales, lead volumes, revenue, or ROI.",
    ],
    faqs: [
      {
        question: "Are full-retainer Digital Marketing services currently open?",
        answer:
          "Digital Marketing retainers are currently marked as Coming Soon as we expand beyond core software and AI engineering. You can submit an early enquiry to discuss upcoming availability.",
      },
    ],
  },
  {
    number: "04",
    slug: "performance-marketing",
    name: "Performance Marketing",
    shortTitle: "Performance Ads",
    headline: "Meta Ads, Google Ads & Paid Acquisition Architecture",
    description:
      "Structured paid advertising across Instagram, Facebook, Google, YouTube, and LinkedIn focused on clear tracking, landing page alignment, and disciplined budget management.",
    iconName: "TrendingUp",
    availabilitySummary: "Expanding Agency Service — Coming Soon",
    isCoreAvailable: false,
    ctaLabel: "Join Paid Ads Waitlist",
    ctaHref: "/contact?type=Performance%20Marketing",
    seoTitle: "Performance Marketing & Meta Ads Roadmap | AXTREVA",
    metaDescription:
      "Transparent Meta Ads, Instagram Ads, Google Ads, and WhatsApp lead generation campaign planning by AXTREVA Technologies.",
    highlights: [
      "Meta Ads (Facebook & Instagram) & WhatsApp click-to-message campaigns",
      "Google Search, YouTube & LinkedIn B2B advertising",
      "E-commerce product promotion & retargeting campaigns",
      "Ad copywriting, creative strategy & A/B testing structure",
      "Conversion tracking setup & landing page recommendations",
    ],
    workflowSteps: [
      {
        title: "Account Audit & Tracking Foundation",
        detail:
          "Verify domain, landing page speed, conversion events, and clean attribution before spending budget.",
      },
      {
        title: "Audience & Creative Structuring",
        detail:
          "Organize ad sets, creative variations, and clear offer hooks aligned to customer intent.",
      },
      {
        title: "Optimization & Monthly Analysis",
        detail:
          "Review CTR, CPC, CPL, and conversion quality to refine creatives and landing pages.",
      },
    ],
    metricsExplained: [
      {
        code: "CTR",
        label: "Click-Through Rate",
        explanation: "Percentage of impressions that result in a click on the advertisement.",
      },
      {
        code: "CPC",
        label: "Cost Per Click",
        explanation: "Average advertising spend for each click generated.",
      },
      {
        code: "CPM",
        label: "Cost Per Mille",
        explanation: "Cost per 1,000 ad impressions.",
      },
      {
        code: "CPL / CPA",
        label: "Cost Per Lead / Acquisition",
        explanation: "Ad spend divided by qualified leads or completed actions.",
      },
      {
        code: "ROAS",
        label: "Return on Ad Spend",
        explanation: "Attributed revenue compared against advertising spend.",
      },
      {
        code: "CVR",
        label: "Conversion Rate",
        explanation: "Percentage of ad clicks that complete the target enquiry or purchase.",
      },
    ],
    importantNotes: [
      "Client advertising budgets are paid directly to ad platforms and are always separate from agency management fees.",
      "AXTREVA does not claim Meta Business Partner or Google Partner badges.",
    ],
    faqs: [
      {
        question: "Is the advertising budget included in agency fees?",
        answer:
          "No. Your ad spend goes directly to Meta, Google, or LinkedIn from your own ad account, completely separate from any management fee.",
      },
    ],
  },
  {
    number: "05",
    slug: "social-media-management",
    name: "Social Media Management",
    shortTitle: "Social Media",
    headline: "Instagram Management, Content Strategy & Organic Brand Presence",
    description:
      "End-to-end Instagram and social channel systems built around authentic storytelling, consistent visual identity, Reels, carousels, and meaningful audience engagement.",
    iconName: "Share2",
    availabilitySummary: "Expanding Agency Service — Coming Soon",
    isCoreAvailable: false,
    ctaLabel: "Request Instagram Audit",
    ctaHref: "/contact?type=Instagram%20%2F%20Social%20Media",
    seoTitle: "Instagram & Social Media Management Roadmap | AXTREVA",
    metaDescription:
      "Structured 11-step Instagram profile optimization, content calendars, Reels strategy, and organic brand management by AXTREVA.",
    highlights: [
      "Instagram profile, bio, highlights & feed architecture",
      "Monthly content calendars, caption writing & keyword research",
      "Instagram Reels, Stories & carousel creative systems",
      "LinkedIn, Facebook & YouTube channel positioning",
      "Competitor research & organic engagement analytics",
    ],
    workflowSteps: [
      { title: "01. Existing Account Audit", detail: "Review bio, visuals, engagement patterns, and content gaps." },
      { title: "02. Brand & Audience Research", detail: "Define ideal buyer persona, tone of voice, and core problems." },
      { title: "03. Competitor Analysis", detail: "Benchmark positioning and content formats in your niche." },
      { title: "04. Profile Optimization", detail: "Align name, searchable keywords, bio CTA, and highlight covers." },
      { title: "05. Content Pillar Selection", detail: "Establish 3–5 repeatable educational, product, and trust pillars." },
      { title: "06. Monthly Content Calendar", detail: "Map Reels, carousels, static posts, and Stories ahead of time." },
      { title: "07. Creative Production", detail: "Design cohesive graphics and edit short-form vertical videos." },
      { title: "08. Publishing Strategy", detail: "Schedule consistently with clear hooks, alt text, and structured captions." },
      { title: "09. Community Engagement", detail: "Support genuine replies and enquiry routing without spam bots." },
      { title: "10. Performance Measurement", detail: "Track reach, saves, profile visits, and enquiry clicks." },
      { title: "11. Continuous Improvement", detail: "Refine topics and hooks based on real audience retention." },
    ],
    importantNotes: [
      "We focus strictly on organic brand growth and real enquiries—never fake followers, engagement pods, or spam automation.",
      "We never ask you to share your Instagram password via website enquiry forms.",
    ],
    faqs: [
      {
        question: "Do you offer follower packages or automated engagement bots?",
        answer:
          "Never. Fake followers and bots harm account reach and brand credibility. We focus on authentic content systems and real business enquiries.",
      },
    ],
  },
  {
    number: "06",
    slug: "branding-graphic-design",
    name: "Branding & Graphic Design",
    shortTitle: "Branding & Design",
    headline: "Visual Identity, Logo Systems, Packaging & Marketing Collateral",
    description:
      "Clean, geometric brand identities, typography systems, colour palettes, packaging, and digital/print marketing creatives designed with the same precision as our software.",
    iconName: "Palette",
    availabilitySummary: "Expanding Agency Service — Coming Soon",
    isCoreAvailable: false,
    ctaLabel: "Enquire About Branding",
    ctaHref: "/contact?type=Branding%20%26%20Graphic%20Design",
    seoTitle: "Branding, Logo Design & Graphic Design | AXTREVA",
    metaDescription:
      "Minimalist logo systems, brand guidelines, social media kits, packaging, brochures, and advertising creatives by AXTREVA.",
    highlights: [
      "Primary, secondary & monochrome SVG/PNG logo kits",
      "Brand guidelines, colour palettes & typography systems",
      "Social media post, carousel, story & thumbnail templates",
      "Packaging, labels, brochures, flyers, menus & visiting cards",
      "Pitch decks, company profiles & QR marketing collateral",
    ],
    workflowSteps: [
      {
        title: "Brand Discovery",
        detail:
          "Clarify brand personality, target market, and where the identity will live (digital, print, packaging).",
      },
      {
        title: "Concept & Vector Craft",
        detail:
          "Develop original geometric marks, balanced typography pairings, and high-contrast light/dark variants.",
      },
      {
        title: "Complete Brand Kit Delivery",
        detail:
          "Package scalable SVG/PNG exports, colour tokens, and social avatar assets ready for immediate use.",
      },
    ],
    faqs: [
      {
        question: "What file formats are included in a brand identity kit?",
        answer:
          "Deliverables are structured to include vector SVG files, transparent PNGs, monochrome dark/light variants, colour hex codes, typography specs, and social profile avatars.",
      },
    ],
  },
  {
    number: "07",
    slug: "video-creative-production",
    name: "Video & Creative Production",
    shortTitle: "Video & Motion",
    headline: "Instagram Reels, Motion Graphics & Product Launch Videos",
    description:
      "Vertical 9:16 brand reels, SaaS product showcases, logo animations, and captioned short-form videos crafted with crisp kinetic typography and clean pacing.",
    iconName: "Video",
    availabilitySummary: "Expanding Agency Service — Coming Soon",
    isCoreAvailable: false,
    ctaLabel: "Discuss Video Production",
    ctaHref: "/contact?type=Video%20%26%20Creative%20Production",
    seoTitle: "Video Editing, Reels & Motion Graphics | AXTREVA",
    metaDescription:
      "Instagram Reels, YouTube Shorts, SaaS product demos, motion graphics, and subtitle editing by AXTREVA Technologies.",
    highlights: [
      "Instagram Reels & YouTube Shorts vertical editing (1080×1920)",
      "SaaS product demonstrations & website showcase videos",
      "Kinetic typography, logo animations & motion graphics",
      "Dynamic burned-in captions & audio timing",
      "AI-assisted creative production workflows",
    ],
    workflowSteps: [
      {
        title: "Hook & Storyboard Script",
        detail:
          "Structure the first 3 seconds for retention, followed by clear problem, product, and CTA pacing.",
      },
      {
        title: "Motion Design & UI Animation",
        detail:
          "Animate product screens, typography, and brand marks inside safe viewing zones for Reels and Shorts.",
      },
      {
        title: "Voice, Captions & MP4 Export",
        detail:
          "Synchronize voiceover or sound cues, readable subtitles, and export crisp H.264 MP4 assets.",
      },
    ],
    faqs: [
      {
        question: "Can I see examples of AXTREVA's motion graphics capability?",
        answer:
          "Yes. Visit our Creative & Video Showcase page to preview our in-house AXTREVA Day 01–04 vertical launch reels.",
      },
    ],
  },
  {
    number: "08",
    slug: "seo-ai-search",
    name: "SEO & AI Search Optimization",
    shortTitle: "SEO, AEO & GEO",
    headline: "Technical SEO, Answer Engine Optimization & Generative Search Readiness",
    description:
      "Search architecture built for both traditional search engines (Google, Bing) and AI answer engines (ChatGPT Search, Perplexity, Google AI Overviews, Claude).",
    iconName: "Search",
    availabilitySummary: "Core Technical Capability — Available Now",
    isCoreAvailable: true,
    ctaLabel: "Request a Website SEO Audit",
    ctaHref: "/contact?type=SEO%20%26%20AI%20Search%20Audit",
    seoTitle: "Technical SEO, AEO & GEO Services | AXTREVA",
    metaDescription:
      "Technical SEO, Schema.org structured data, Core Web Vitals, local/international SEO, AEO, and GEO implementation by AXTREVA.",
    highlights: [
      "Technical SEO audits, canonicals, sitemaps & robots architecture",
      "Answer Engine Optimization (AEO) with answer-first FAQs",
      "Generative Engine Optimization (GEO) & entity Schema.org JSON-LD",
      "Local SEO, Google Business Profile & Search Console setup",
      "E-commerce SEO & Core Web Vitals performance tuning",
    ],
    workflowSteps: [
      {
        title: "Technical & Crawlability Audit",
        detail:
          "Inspect SSR/SSG HTML rendering, status codes, canonicals, heading hierarchy, and Core Web Vitals.",
      },
      {
        title: "Entity & Structured Data Implementation",
        detail:
          "Connect Organization, Service, Article, and BreadcrumbList Schema.org graphs matching visible content.",
      },
      {
        title: "AEO/GEO Content Structuring",
        detail:
          "Write verifiable, answer-first explanations and comparisons that users and AI search tools can cite accurately.",
      },
    ],
    importantNotes: [
      "Traditional SEO optimizes crawlability, relevance, and page experience for ranked web links; AEO and GEO structure verifiable entities and direct answers so AI search systems can cite your brand accurately.",
      "AXTREVA never guarantees #1 Google rankings or forced AI recommendations.",
    ],
    faqs: [
      {
        question: "What is the difference between SEO, AEO, and GEO?",
        answer:
          "Traditional SEO focuses on ranking web pages in search results like Google and Bing. AEO (Answer Engine Optimization) structures clear Q&A content for direct answers, while GEO (Generative Engine Optimization) strengthens factual entity clarity and structured evidence so AI search engines like ChatGPT Search, Perplexity, and Google AI Overviews can accurately reference your business.",
      },
    ],
  },
];

export const agencyServices: AgencyServiceItem[] = [
  // 01. Web & Software Development
  {
    id: "svc-business-website",
    name: "Business Website Development",
    category: "web-software-development",
    slug: "business-website-development",
    detailPageSlug: "website-development",
    shortDescription:
      "Fast, mobile-first business websites engineered to convert visitors into WhatsApp or form enquiries.",
    detailedDescription:
      "Custom-coded Next.js and React business websites designed for credibility, fast load times, technical SEO, and clear customer enquiry paths.",
    iconName: "Globe",
    heroImage: "/opengraph-image",
    businessBenefits: [
      "Instant credibility with international and local buyers",
      "Clean initial HTML for Google and AI search indexing",
      "Direct WhatsApp and enquiry form conversion paths",
    ],
    deliverables: [
      "Responsive multi-page website",
      "Technical SEO & Schema.org setup",
      "Validated contact/enquiry API",
      "Deployment & SSL configuration",
    ],
    deliveryProcess: ["Discovery & copy alignment", "Design & Next.js build", "QA & launch"],
    relatedServices: ["ecommerce-development", "seo-ai-search-audit"],
    faqs: [],
    seoTitle: "Business Website Development | AXTREVA",
    metaDescription: "Professional business websites built with Next.js for speed, SEO, and lead conversion.",
    targetSearchIntent: "business website development India",
    relevantProjectSlugs: ["paymesh", "ai-document-intelligence"],
    availability: "AVAILABLE",
    ctaLabel: "Build Your Website",
    displayOrder: 1,
    featured: true,
  },
  {
    id: "svc-corporate-website",
    name: "Corporate Website Development",
    category: "web-software-development",
    slug: "corporate-website-development",
    detailPageSlug: "website-development",
    shortDescription:
      "Multi-page company websites with structured service catalogues, leadership profiles, and insights hubs.",
    detailedDescription:
      "Structured corporate web platforms featuring accessible navigation, case study pages, and maintainable content architectures.",
    iconName: "Building2",
    heroImage: "/opengraph-image",
    businessBenefits: ["Consistent brand authority", "Structured service discovery", "Accessible across devices"],
    deliverables: ["Information architecture", "Reusable UI component library", "CMS/Markdown insights setup"],
    deliveryProcess: ["Architecture planning", "Component engineering", "Accessibility & SEO audit"],
    relatedServices: ["business-website-development", "website-redesign"],
    faqs: [],
    seoTitle: "Corporate Website Development | AXTREVA",
    metaDescription: "Enterprise-grade corporate websites with clean typography and technical SEO.",
    targetSearchIntent: "corporate website development company",
    relevantProjectSlugs: ["ai-document-intelligence"],
    availability: "AVAILABLE",
    ctaLabel: "Request a Quote",
    displayOrder: 2,
    featured: false,
  },
  {
    id: "svc-ecommerce",
    name: "E-Commerce & WhatsApp Store Development",
    category: "web-software-development",
    slug: "ecommerce-website-development",
    detailPageSlug: "ecommerce-development",
    shortDescription:
      "Online product catalogues, checkout flows, and WhatsApp-assisted ordering tailored for retail brands.",
    detailedDescription:
      "Conversion-focused e-commerce platforms and product catalogues supporting filterable collections, variant selection, and direct order enquiries.",
    iconName: "ShoppingBag",
    heroImage: "/opengraph-image",
    businessBenefits: ["24/7 digital storefront", "Reduced marketplace commissions", "Mobile checkout clarity"],
    deliverables: ["Product catalogue UI", "Cart / WhatsApp order flow", "Admin product management"],
    deliveryProcess: ["Catalogue structuring", "Storefront & payment/WhatsApp integration", "Mobile QA"],
    relatedServices: ["shopify-development", "ecommerce-seo"],
    faqs: [],
    seoTitle: "E-Commerce Website Development | AXTREVA",
    metaDescription: "Custom online stores and WhatsApp ordering websites for retail and D2C brands.",
    targetSearchIntent: "ecommerce website development",
    relevantProjectSlugs: ["paymesh"],
    availability: "AVAILABLE",
    ctaLabel: "Launch Your Store",
    displayOrder: 3,
    featured: true,
  },
  {
    id: "svc-saas-mvp",
    name: "SaaS & MVP Development",
    category: "web-software-development",
    slug: "saas-mvp-development",
    detailPageSlug: "saas-development",
    shortDescription:
      "Multi-tenant SaaS architectures, authentication, admin dashboards, and rapid startup MVPs.",
    detailedDescription:
      "Full-stack SaaS engineering from database schema design and role-based access control to subscription workflows and cloud deployment.",
    iconName: "Layers",
    heroImage: "/opengraph-image",
    businessBenefits: ["Validated launch in weeks", "Clean extensible codebase", "Production security baseline"],
    deliverables: ["Core MVP application", "Auth & RBAC", "Admin dashboard", "REST APIs"],
    deliveryProcess: ["Scope prioritization", "Database & API build", "Frontend & deployment"],
    relatedServices: ["custom-web-application", "ai-agent-development"],
    faqs: [],
    seoTitle: "SaaS & MVP Development | AXTREVA",
    metaDescription: "Build scalable SaaS products and startup MVPs with AXTREVA Technologies.",
    targetSearchIntent: "saas mvp development agency",
    relevantProjectSlugs: ["ai-document-intelligence", "talentflow-ai", "sigmagpt"],
    availability: "AVAILABLE",
    ctaLabel: "Build Your SaaS",
    displayOrder: 4,
    featured: true,
  },
  {
    id: "svc-custom-web-app",
    name: "Custom Web App, CRM & Dashboard Engineering",
    category: "web-software-development",
    slug: "custom-web-application-development",
    detailPageSlug: "custom-software-development",
    shortDescription:
      "Tailored CRMs, internal portals, and full-stack MERN/Next.js applications built around your exact workflow.",
    detailedDescription:
      "Bespoke web software replacing fragmented spreadsheets with centralized dashboards, automated permissions, and clean reporting.",
    iconName: "Terminal",
    heroImage: "/opengraph-image",
    businessBenefits: ["Eliminate manual spreadsheet errors", "Unified team visibility", "Full ownership of IP"],
    deliverables: ["Custom full-stack app", "Role-based portals", "API integrations"],
    deliveryProcess: ["Workflow audit", "Schema & UI design", "Iterative engineering & testing"],
    relatedServices: ["saas-mvp-development", "business-process-automation"],
    faqs: [],
    seoTitle: "Custom Web Application & CRM Development | AXTREVA",
    metaDescription: "Custom web applications, CRMs, and admin dashboards engineered with React, Node.js, and Next.js.",
    targetSearchIntent: "custom web application development",
    relevantProjectSlugs: ["zerodha-clone", "talentflow-ai"],
    availability: "AVAILABLE",
    ctaLabel: "Discuss Custom Software",
    displayOrder: 5,
    featured: true,
  },
  {
    id: "svc-shopify-wordpress",
    name: "Shopify, WordPress & Landing Page Development",
    category: "web-software-development",
    slug: "shopify-wordpress-landing-pages",
    detailPageSlug: "website-development",
    shortDescription:
      "Campaign landing pages, Shopify storefront setups, and maintainable CMS builds.",
    detailedDescription:
      "Flexible website delivery matching your operational preference—whether custom Next.js, Shopify storefronts, or CMS-backed business sites.",
    iconName: "Layout",
    heroImage: "/opengraph-image",
    businessBenefits: ["Fast campaign readiness", "Easy content updates", "Clean mobile layout"],
    deliverables: ["Conversion landing page or store setup", "Speed & SEO basics"],
    deliveryProcess: ["Platform selection", "Theme/custom build", "Launch checklist"],
    relatedServices: ["ecommerce-website-development"],
    faqs: [],
    seoTitle: "Shopify, WordPress & Landing Page Development | AXTREVA",
    metaDescription: "Landing pages, Shopify stores, and CMS website builds tailored to your business.",
    targetSearchIntent: "shopify and landing page developer",
    relevantProjectSlugs: [],
    availability: "LIMITED_AVAILABILITY",
    ctaLabel: "Request a Quote",
    displayOrder: 6,
    featured: false,
  },
  {
    id: "svc-maintenance-redesign",
    name: "Website Redesign, Maintenance & Hosting Assistance",
    category: "web-software-development",
    slug: "website-redesign-maintenance",
    detailPageSlug: "website-development",
    shortDescription:
      "Modernize outdated sites, resolve Core Web Vitals bottlenecks, and manage domain/hosting updates.",
    detailedDescription:
      "Upgrading legacy websites into modern, secure, responsive builds with clean domain DNS, SSL, and ongoing dependency maintenance.",
    iconName: "RefreshCw",
    heroImage: "/opengraph-image",
    businessBenefits: ["Improved mobile speed", "Cleaner brand impression", "Reliable uptime & SSL"],
    deliverables: ["UX & speed overhaul", "Domain/Vercel/cloud setup", "Security hygiene"],
    deliveryProcess: ["Site audit", "Incremental redesign", "Zero-downtime cutover"],
    relatedServices: ["business-website-development", "seo-ai-search-audit"],
    faqs: [],
    seoTitle: "Website Redesign & Maintenance | AXTREVA",
    metaDescription: "Upgrade slow or outdated websites with modern UI, speed optimization, and hosting support.",
    targetSearchIntent: "website redesign and maintenance",
    relevantProjectSlugs: [],
    availability: "AVAILABLE",
    ctaLabel: "Request a Site Audit",
    displayOrder: 7,
    featured: false,
  },
  {
    id: "svc-mobile-erp",
    name: "Mobile Applications & ERP Systems",
    category: "web-software-development",
    slug: "mobile-erp-development",
    shortDescription:
      "Cross-platform mobile experiences and modular ERP workflows for growing operations.",
    detailedDescription:
      "Planned expansion into dedicated native/cross-platform mobile apps and multi-department ERP modules.",
    iconName: "Smartphone",
    heroImage: "/opengraph-image",
    businessBenefits: ["Unified mobile & web operations"],
    deliverables: ["API-first backend", "Mobile interface architecture"],
    deliveryProcess: ["Scoped roadmap", "API contract", "Phased rollout"],
    relatedServices: ["custom-web-application-development"],
    faqs: [],
    seoTitle: "Mobile & ERP Development | AXTREVA",
    metaDescription: "Mobile application and ERP software capabilities on the AXTREVA roadmap.",
    targetSearchIntent: "mobile app and erp development",
    relevantProjectSlugs: [],
    availability: "COMING_SOON",
    ctaLabel: "Enquire Early",
    displayOrder: 8,
    featured: false,
  },

  // 02. AI & Automation
  {
    id: "svc-ai-agents",
    name: "AI Agents & RAG Document Systems",
    category: "ai-automation",
    slug: "ai-agents-rag-systems",
    detailPageSlug: "ai-agent-development",
    shortDescription:
      "Goal-oriented AI agents, document intelligence, and knowledge assistants grounded in your business data.",
    detailedDescription:
      "Custom LLM and Retrieval-Augmented Generation systems that extract insights, draft responses, and execute verified tool calls with human oversight.",
    iconName: "Cpu",
    heroImage: "/opengraph-image",
    businessBenefits: ["Accurate document Q&A", "Reduced manual research time", "Controlled tool permissions"],
    deliverables: ["RAG pipeline", "Tool-calling agent backend", "Citation & guardrail UI"],
    deliveryProcess: ["Data & permission scoping", "Embedding & prompt engineering", "Evaluation & deployment"],
    relatedServices: ["ai-chatbots-support", "business-process-automation"],
    faqs: [],
    seoTitle: "AI Agent & RAG Development | AXTREVA",
    metaDescription: "Custom AI agents and RAG document intelligence systems built with safety guardrails.",
    targetSearchIntent: "ai agent development company",
    relevantProjectSlugs: ["ai-document-intelligence", "sigmagpt", "talentflow-ai"],
    availability: "AVAILABLE",
    ctaLabel: "Build an AI Agent",
    displayOrder: 10,
    featured: true,
  },
  {
    id: "svc-ai-chatbots",
    name: "AI Chatbots, Sales & Support Assistants",
    category: "ai-automation",
    slug: "ai-chatbots-support",
    detailPageSlug: "ai-chatbot-development",
    shortDescription:
      "24/7 website and messaging assistants that answer FAQs, qualify enquiries, and route complex requests to humans.",
    detailedDescription:
      "Grounded conversational assistants trained on your approved product catalogue and policies, with seamless human handover.",
    iconName: "MessageSquareCode",
    heroImage: "/opengraph-image",
    businessBenefits: ["Instant first response", "Structured lead qualification", "Clean human escalation"],
    deliverables: ["Knowledge-grounded chatbot", "Lead capture webhook", "Fallback escalation"],
    deliveryProcess: ["FAQ curation", "Assistant integration", "Safety & tone testing"],
    relatedServices: ["ai-agents-rag-systems", "whatsapp-instagram-automation"],
    faqs: [],
    seoTitle: "AI Chatbot & Support Assistant Development | AXTREVA",
    metaDescription: "Custom AI customer support and sales chatbots grounded in your business data.",
    targetSearchIntent: "ai chatbot development for business",
    relevantProjectSlugs: ["sigmagpt"],
    availability: "AVAILABLE",
    ctaLabel: "Launch an AI Assistant",
    displayOrder: 11,
    featured: true,
  },
  {
    id: "svc-whatsapp-automation",
    name: "WhatsApp Business, Instagram DM & n8n Automation",
    category: "ai-automation",
    slug: "whatsapp-instagram-automation",
    detailPageSlug: "ai-automation",
    shortDescription:
      "Official API workflows connecting enquiries, WhatsApp replies, CRM updates, bookings, and invoices.",
    detailedDescription:
      "Reliable business process automation using webhooks, n8n, official WhatsApp Business APIs, email triggers, and CRM synchronization.",
    iconName: "Workflow",
    heroImage: "/opengraph-image",
    businessBenefits: ["Zero missed leads", "Automated follow-up reminders", "Connected CRM & billing"],
    deliverables: ["n8n / API workflow pipelines", "Lead qualification & routing", "CRM & invoice triggers"],
    deliveryProcess: ["Trigger mapping", "Official API connection", "Error handling & monitoring"],
    relatedServices: ["ai-chatbots-support", "custom-web-application-development"],
    faqs: [],
    seoTitle: "WhatsApp, Instagram & n8n Workflow Automation | AXTREVA",
    metaDescription: "Official API automation for WhatsApp Business, Instagram DMs, lead capture, CRM sync, and n8n.",
    targetSearchIntent: "whatsapp business and n8n automation",
    relevantProjectSlugs: ["talentflow-ai"],
    availability: "AVAILABLE",
    ctaLabel: "Automate Workflows",
    displayOrder: 12,
    featured: true,
  },

  // 03. Digital Marketing
  {
    id: "svc-digital-strategy",
    name: "Digital Marketing Strategy & Funnel Development",
    category: "digital-marketing",
    slug: "digital-marketing-strategy",
    shortDescription:
      "Full-funnel customer acquisition planning, competitor research, and conversion rate optimization.",
    detailedDescription:
      "Coordinated digital promotion connecting landing pages, content marketing, email nurturing, and transparent analytics.",
    iconName: "Compass",
    heroImage: "/opengraph-image",
    businessBenefits: ["Clear channel priorities", "Higher landing page clarity", "Unified reporting"],
    deliverables: ["Audience & competitor brief", "Funnel blueprint", "CRO checklist"],
    deliveryProcess: ["Audit", "Funnel design", "Measurement setup"],
    relatedServices: ["meta-ads-management", "seo-ai-search-audit"],
    faqs: [],
    seoTitle: "Digital Marketing Strategy & Funnels | AXTREVA",
    metaDescription: "Digital marketing strategy, funnel development, and conversion optimization roadmap.",
    targetSearchIntent: "digital marketing strategy agency",
    relevantProjectSlugs: [],
    availability: "COMING_SOON",
    ctaLabel: "Join Early Access",
    displayOrder: 20,
    featured: true,
  },
  {
    id: "svc-email-content-marketing",
    name: "Content, Email & Local Business Marketing",
    category: "digital-marketing",
    slug: "content-email-local-marketing",
    shortDescription:
      "Structured email sequences, product launch campaigns, and local business visibility programs.",
    detailedDescription:
      "Planned agency service covering retention email workflows, launch messaging, and regional brand promotion.",
    iconName: "Mail",
    heroImage: "/opengraph-image",
    businessBenefits: ["Consistent customer follow-up", "Stronger local discovery"],
    deliverables: ["Email sequence copy", "Launch campaign calendar", "Monthly analytics summary"],
    deliveryProcess: ["Audience segmentation", "Campaign creation", "Review & iteration"],
    relatedServices: ["digital-marketing-strategy"],
    faqs: [],
    seoTitle: "Email & Content Marketing | AXTREVA",
    metaDescription: "Content marketing, email nurturing, and local promotion services (Coming Soon).",
    targetSearchIntent: "email and content marketing services",
    relevantProjectSlugs: [],
    availability: "COMING_SOON",
    ctaLabel: "Enquire Early",
    displayOrder: 21,
    featured: false,
  },

  // 04. Performance Marketing
  {
    id: "svc-meta-ads",
    name: "Meta Ads Management (Facebook & Instagram)",
    category: "performance-marketing",
    slug: "meta-ads-management",
    shortDescription:
      "Structured Instagram, Facebook, and WhatsApp click-to-message campaigns with clear budget separation.",
    detailedDescription:
      "Planned paid social management covering audience research, creative testing, pixel/CAPI readiness, and monthly CPL/ROAS reporting.",
    iconName: "Target",
    heroImage: "/opengraph-image",
    businessBenefits: ["Targeted local & D2C reach", "Direct WhatsApp lead flows", "Clear spend vs fee visibility"],
    deliverables: ["Account audit", "Campaign & ad set structure", "Ad copy & A/B plan", "Monthly report"],
    deliveryProcess: ["Tracking check", "Creative & copy setup", "Testing & optimization"],
    relatedServices: ["google-youtube-linkedin-ads", "instagram-page-management"],
    faqs: [],
    seoTitle: "Meta Ads Management (Coming Soon) | AXTREVA",
    metaDescription: "Facebook, Instagram, and WhatsApp lead generation campaign management roadmap.",
    targetSearchIntent: "meta ads management agency",
    relevantProjectSlugs: [],
    availability: "COMING_SOON",
    ctaLabel: "Join Ads Waitlist",
    displayOrder: 30,
    featured: true,
  },
  {
    id: "svc-google-ads",
    name: "Google, YouTube & LinkedIn Advertising",
    category: "performance-marketing",
    slug: "google-youtube-linkedin-ads",
    shortDescription:
      "Intent-driven Search, YouTube, B2B LinkedIn, and e-commerce retargeting campaign structures.",
    detailedDescription:
      "Planned paid search and B2B acquisition campaigns aligned with dedicated high-speed landing pages.",
    iconName: "BarChart3",
    heroImage: "/opengraph-image",
    businessBenefits: ["Capture active search intent", "Structured B2B & e-commerce targeting"],
    deliverables: ["Keyword & negative list", "Conversion tracking plan", "Landing page recommendations"],
    deliveryProcess: ["Intent research", "Campaign build", "Bid & copy refinement"],
    relatedServices: ["meta-ads-management", "seo-ai-search-audit"],
    faqs: [],
    seoTitle: "Google, YouTube & LinkedIn Ads (Coming Soon) | AXTREVA",
    metaDescription: "Search, YouTube, and LinkedIn advertising roadmap by AXTREVA Technologies.",
    targetSearchIntent: "google ads management services",
    relevantProjectSlugs: [],
    availability: "COMING_SOON",
    ctaLabel: "Join Ads Waitlist",
    displayOrder: 31,
    featured: false,
  },

  // 05. Social Media Management
  {
    id: "svc-instagram-management",
    name: "Instagram Page Management & Organic Growth",
    category: "social-media-management",
    slug: "instagram-page-management",
    shortDescription:
      "Complete 11-step Instagram optimization, content calendars, Reels strategy, and feed design.",
    detailedDescription:
      "Authentic organic Instagram management focused on profile searchability, educational carousels, Reels pacing, and real business enquiries.",
    iconName: "Instagram",
    heroImage: "/opengraph-image",
    businessBenefits: ["Cohesive grid & highlights", "Consistent monthly publishing", "No fake followers or bots"],
    deliverables: ["Account audit", "Bio & highlights kit", "Monthly calendar", "Captions & hashtags"],
    deliveryProcess: ["Audit & pillars", "Calendar & creative production", "Publishing & review"],
    relatedServices: ["reels-shorts-editing", "social-media-brand-kit"],
    faqs: [],
    seoTitle: "Instagram Page Management (Coming Soon) | AXTREVA",
    metaDescription: "Instagram profile optimization, content calendars, and organic growth strategy.",
    targetSearchIntent: "instagram page management agency",
    relevantProjectSlugs: [],
    availability: "COMING_SOON",
    ctaLabel: "Request Instagram Audit",
    displayOrder: 40,
    featured: true,
  },
  {
    id: "svc-linkedin-youtube-social",
    name: "LinkedIn, Facebook & YouTube Channel Management",
    category: "social-media-management",
    slug: "linkedin-youtube-channel-management",
    shortDescription:
      "Founder personal branding, B2B LinkedIn positioning, and YouTube channel packaging.",
    detailedDescription:
      "Planned multi-platform content adaptation for founders and companies building authority across LinkedIn, Facebook, and YouTube.",
    iconName: "Users",
    heroImage: "/opengraph-image",
    businessBenefits: ["Stronger founder authority", "Consistent cross-platform messaging"],
    deliverables: ["Channel positioning", "Content calendar", "Analytics review"],
    deliveryProcess: ["Profile audit", "Content adaptation", "Monthly reporting"],
    relatedServices: ["instagram-page-management"],
    faqs: [],
    seoTitle: "LinkedIn & YouTube Channel Management | AXTREVA",
    metaDescription: "LinkedIn, Facebook, and YouTube organic brand management roadmap.",
    targetSearchIntent: "linkedin and youtube management",
    relevantProjectSlugs: [],
    availability: "DRAFT",
    ctaLabel: "Enquire Early",
    displayOrder: 41,
    featured: false,
  },

  // 06. Branding & Graphic Design
  {
    id: "svc-logo-brand-identity",
    name: "Logo Design & Complete Brand Identity",
    category: "branding-graphic-design",
    slug: "logo-brand-identity-design",
    shortDescription:
      "Geometric logos, colour systems, typography guidelines, and scalable SVG/PNG brand kits.",
    detailedDescription:
      "Original visual identity systems built for digital products, startups, and modern consumer brands across web, print, and social.",
    iconName: "Sparkles",
    heroImage: "/brand/axtreva-social-avatar.svg",
    businessBenefits: ["Distinctive brand recognition", "Consistent colours & typography", "Print & web-ready vectors"],
    deliverables: [
      "Primary, secondary & monochrome logos",
      "Vector SVG & transparent PNG exports",
      "Brand colour & typography guidelines",
      "Social media brand kit",
    ],
    deliveryProcess: ["Positioning brief", "Geometric concepting", "Guideline & export package"],
    relatedServices: ["social-media-brand-kit", "graphic-design-collateral"],
    faqs: [],
    seoTitle: "Logo & Brand Identity Design (Coming Soon) | AXTREVA",
    metaDescription: "Minimalist logo design, brand guidelines, and social media brand kits by AXTREVA.",
    targetSearchIntent: "logo and brand identity design",
    relevantProjectSlugs: [],
    availability: "COMING_SOON",
    ctaLabel: "Enquire About Branding",
    displayOrder: 50,
    featured: true,
  },
  {
    id: "svc-graphic-collateral",
    name: "Graphic Design, Packaging & Print Collateral",
    category: "branding-graphic-design",
    slug: "graphic-design-collateral",
    shortDescription:
      "Social posts, carousels, posters, brochures, product labels, menus, and pitch decks.",
    detailedDescription:
      "Cohesive marketing graphics covering Instagram carousels, festival/promotional posters, product packaging, visiting cards, and company profiles.",
    iconName: "Image",
    heroImage: "/brand/axtreva-lockup-horizontal.svg",
    businessBenefits: ["Scroll-stopping ad & feed visuals", "Print-ready packaging & brochures"],
    deliverables: ["Carousel & post creatives", "Print-ready PDFs", "Editable brand templates"],
    deliveryProcess: ["Brief & dimensions", "Visual layout", "Print/digital export"],
    relatedServices: ["logo-brand-identity-design", "instagram-page-management"],
    faqs: [],
    seoTitle: "Graphic Design & Packaging Collateral (Coming Soon) | AXTREVA",
    metaDescription: "Social media creatives, carousels, packaging, brochures, and presentation design.",
    targetSearchIntent: "graphic design agency services",
    relevantProjectSlugs: [],
    availability: "COMING_SOON",
    ctaLabel: "Enquire Early",
    displayOrder: 51,
    featured: false,
  },

  // 07. Video & Creative Production
  {
    id: "svc-reels-motion",
    name: "Instagram Reels, Shorts & Motion Graphics",
    category: "video-creative-production",
    slug: "reels-shorts-editing",
    shortDescription:
      "9:16 vertical brand reels, kinetic typography, logo animations, and crisp burned-in captions.",
    detailedDescription:
      "High-retention vertical videos, SaaS product demos, and promotional motion graphics engineered for Instagram Reels and YouTube Shorts.",
    iconName: "Film",
    heroImage: "/opengraph-image",
    businessBenefits: ["Modern Apple-style product pacing", "Readable safe-zone captions", "Fast mobile playback"],
    deliverables: ["1080×1920 H.264 MP4", "Burned-in captions", "Poster thumbnail frame"],
    deliveryProcess: ["Script & hook", "Motion & UI animation", "Audio sync & export"],
    relatedServices: ["instagram-page-management", "graphic-design-collateral"],
    faqs: [],
    seoTitle: "Reels Editing & Motion Graphics (Coming Soon) | AXTREVA",
    metaDescription: "Instagram Reels, YouTube Shorts, product demo videos, and motion graphics.",
    targetSearchIntent: "instagram reels video editing service",
    relevantProjectSlugs: [],
    availability: "COMING_SOON",
    ctaLabel: "Discuss Video Production",
    displayOrder: 60,
    featured: true,
  },

  // 08. SEO & AI Search Optimization
  {
    id: "svc-seo-audit",
    name: "Technical SEO, AEO & GEO Optimization",
    category: "seo-ai-search",
    slug: "seo-ai-search-audit",
    detailPageSlug: "website-development",
    shortDescription:
      "Crawlability, Schema.org entity graphs, Core Web Vitals, and AI search readiness for Google, ChatGPT, and Perplexity.",
    detailedDescription:
      "End-to-end technical SEO, local/international SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) without black-hat shortcuts.",
    iconName: "SearchCheck",
    heroImage: "/opengraph-image",
    businessBenefits: [
      "Clean indexing across Google, Bing & AI search bots",
      "Verified Organization & Service Schema.org entities",
      "Faster page loads & better user conversion",
    ],
    deliverables: [
      "Technical SEO audit report",
      "Sitemap, robots.txt & canonical fixes",
      "JSON-LD structured data",
      "Search Console & local SEO setup",
    ],
    deliveryProcess: ["Crawl & vitals audit", "Metadata & schema implementation", "Verification & roadmap"],
    relatedServices: ["business-website-development", "digital-marketing-strategy"],
    faqs: [],
    seoTitle: "Technical SEO, AEO & GEO Optimization | AXTREVA",
    metaDescription: "Technical SEO, Schema.org structured data, and AI search optimization by AXTREVA.",
    targetSearchIntent: "technical seo and ai search optimization",
    relevantProjectSlugs: [],
    availability: "AVAILABLE",
    ctaLabel: "Request SEO Audit",
    displayOrder: 70,
    featured: true,
  },
];

export function getCategoryBySlug(slug: string): AgencyCategory | undefined {
  return agencyCategories.find((cat) => cat.slug === slug);
}

export function getServicesByCategory(categorySlug: AgencyCategorySlug): AgencyServiceItem[] {
  return agencyServices
    .filter((svc) => svc.category === categorySlug)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}
