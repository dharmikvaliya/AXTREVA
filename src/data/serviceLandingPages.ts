export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceLandingPage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  eyebrow: string;
  shortExplanation: string;
  problemsSolved: string[];
  businessBenefits: string[];
  useCases: string[];
  deliverables: string[];
  process: { step: string; detail: string }[];
  techStack: string[];
  supportingProjectSlugs: string[];
  pricingFactors: string[];
  timelineFactors: string[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
}

export const serviceLandingPages: ServiceLandingPage[] = [
  {
    slug: "website-development",
    title: "Website Development",
    metaTitle: "Website Development for Businesses & Startups",
    metaDescription:
      "Fast, mobile-first business websites, landing pages, and WhatsApp-ready enquiry websites engineered by AXTREVA in Gujarat, India and worldwide.",
    serviceType: "Website Development",
    eyebrow: "Business Websites & Web Presence",
    shortExplanation:
      "AXTREVA develops fast, responsive, search-friendly business websites and product landing pages designed to turn visitors into qualified enquiries.",
    problemsSolved: [
      "Slow or outdated websites that lose mobile visitors before the page loads",
      "Relying solely on social media profiles where customers cannot easily compare services or submit structured enquiries",
      "Template websites with poor search visibility and unclear calls to action",
    ],
    businessBenefits: [
      "Credible digital presence accessible 24/7 across mobile and desktop",
      "Clear service positioning with direct WhatsApp, email, or form enquiry paths",
      "Technical SEO foundations built into page structure, metadata, and sitemaps",
    ],
    useCases: [
      "Company & B2B service websites",
      "WhatsApp-enabled product catalogue and enquiry websites for local retailers",
      "Startup product launch and waitlist websites",
      "Founder and executive portfolio websites",
    ],
    deliverables: [
      "Responsive Next.js or React web application",
      "On-page technical SEO (titles, meta descriptions, canonicals, sitemap, Schema.org)",
      "Validated contact or WhatsApp enquiry workflow",
      "Cloud deployment configuration (Vercel or custom hosting)",
    ],
    process: [
      { step: "01. Discovery & Sitemap", detail: "Define target audience, page hierarchy, and conversion goals." },
      { step: "02. UI & Content Structure", detail: "Design clean layouts with clear typography and mobile-first spacing." },
      { step: "03. Engineering & SEO", detail: "Build semantic HTML, fast routing, metadata, and form validation." },
      { step: "04. QA & Launch", detail: "Test responsive viewports, links, and deploy to production." },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Vercel"],
    supportingProjectSlugs: ["zerodha-clone", "sigmagpt"],
    pricingFactors: [
      "Number of unique page templates and custom interactive sections",
      "Need for CMS/blog integration or dynamic product catalogues",
      "Custom API integrations (CRM, WhatsApp links, email notifications)",
    ],
    timelineFactors: [
      "Readiness of brand copy, photography, and service details",
      "Number of custom integrations and revision cycles",
    ],
    faqs: [
      {
        question: "Does AXTREVA develop websites for small businesses?",
        answer:
          "Yes. AXTREVA builds clean, mobile-friendly business websites for small businesses, local retailers, and growing startups in Gujarat, across India, and internationally.",
      },
      {
        question: "Can AXTREVA create a WhatsApp ordering or enquiry website?",
        answer:
          "Yes. We can build structured product or service catalogues where customers browse items and send pre-filled order or enquiry details directly to your business WhatsApp or email.",
      },
    ],
    relatedSlugs: ["ecommerce-development", "custom-software-development", "ai-chatbot-development"],
  },
  {
    slug: "ecommerce-development",
    title: "E-Commerce Development",
    metaTitle: "E-Commerce Website & Online Store Development",
    metaDescription:
      "Custom online stores, product catalogues, checkout flows, and order management systems built by AXTREVA TECHNOLOGIES.",
    serviceType: "E-Commerce Development",
    eyebrow: "Online Stores & Digital Commerce",
    shortExplanation:
      "We build fast, manageable online stores and digital commerce platforms—from clean D2C storefronts to custom order and settlement workflows.",
    problemsSolved: [
      "Manual order taking over DMs and spreadsheets that leads to missed orders",
      "Clunky mobile checkout experiences that cause cart abandonment",
      "Rigid store templates that cannot support custom product variants or workflows",
    ],
    businessBenefits: [
      "Structured product discovery with clear categories, search, and variant selection",
      "Streamlined checkout or WhatsApp-assisted order capture",
      "Centralized order tracking and customer history",
    ],
    useCases: [
      "D2C brand storefronts (fragrance, apparel, electronics, specialty goods)",
      "Local retail stores expanding to online ordering",
      "B2B wholesale catalogue and quote-request portals",
    ],
    deliverables: [
      "Responsive storefront UI with category and product detail pages",
      "Cart, checkout, or structured order-request workflow",
      "Admin product and order management interface",
      "SEO-friendly product metadata and structured URLs",
    ],
    process: [
      { step: "01. Catalogue Mapping", detail: "Structure categories, variants, pricing rules, and shipping logic." },
      { step: "02. Storefront Design", detail: "Create fast, mobile-optimized product browsing and cart UX." },
      { step: "03. Backend & Payments", detail: "Integrate order persistence, validation, and payment or WhatsApp flows." },
      { step: "04. Testing & Go-Live", detail: "Verify checkout edge cases, mobile responsiveness, and SEO indexing." },
    ],
    techStack: ["Next.js", "React", "Node.js", "Express.js", "MongoDB", "Payment APIs"],
    supportingProjectSlugs: ["paymesh", "zerodha-clone"],
    pricingFactors: [
      "Catalogue size, product variants, and custom filtering needs",
      "Online payment gateway integration vs. WhatsApp/COD ordering",
      "Inventory sync, invoicing, or ERP/CRM integrations",
    ],
    timelineFactors: [
      "Product photography and catalogue data preparation",
      "Payment gateway verification and tax/shipping rule complexity",
    ],
    faqs: [
      {
        question: "What is the difference between a business website and an e-commerce website?",
        answer:
          "A business website presents your company, services, and enquiry forms, whereas an e-commerce website adds product catalogues, shopping carts, inventory handling, and order or payment processing.",
      },
      {
        question: "Can local retailers start with a simple online catalogue before full payment integration?",
        answer:
          "Yes. Many retailers start with a structured online catalogue connected to WhatsApp or enquiry checkout, then add full payment gateway processing as order volume grows.",
      },
    ],
    relatedSlugs: ["website-development", "custom-software-development", "ai-automation"],
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    metaTitle: "AI Automation & Business Workflow Engineering",
    metaDescription:
      "Automate repetitive business workflows, lead triage, document processing, and CRM updates with reliable AI automation from AXTREVA.",
    serviceType: "AI Automation",
    eyebrow: "Intelligent Workflow Automation",
    shortExplanation:
      "We connect your existing apps, APIs, and AI models to automate repetitive operational tasks—reducing manual data entry while keeping human oversight where it matters.",
    problemsSolved: [
      "Hours lost copying lead or customer data between forms, emails, and spreadsheets",
      "Slow response times to incoming customer enquiries and support tickets",
      "Manual extraction of information from PDFs, resumes, or invoices",
    ],
    businessBenefits: [
      "Faster, consistent handling of incoming leads and documents",
      "Structured, schema-validated outputs instead of messy unformatted text",
      "Audit logs and human-review checkpoints for sensitive actions",
    ],
    useCases: [
      "Automated lead capture, qualification, and CRM routing",
      "PDF and document data extraction into structured JSON or databases",
      "Customer support ticket classification and draft responses",
      "Automated reporting and notification pipelines",
    ],
    deliverables: [
      "Automated API and webhook integration services",
      "Schema-validated LLM extraction and routing pipelines",
      "Error handling, retry logic, and execution audit logs",
    ],
    process: [
      { step: "01. Workflow Audit", detail: "Map manual bottlenecks, inputs, and approval rules." },
      { step: "02. Pipeline Architecture", detail: "Design webhook triggers, Zod schemas, and API connectors." },
      { step: "03. Build & Guardrails", detail: "Implement automation with fallback handling and logging." },
      { step: "04. Monitor & Refine", detail: "Test edge cases and refine accuracy with real inputs." },
    ],
    techStack: ["Node.js", "Express.js", "OpenAI API", "Ollama", "Zod", "MongoDB", "REST APIs"],
    supportingProjectSlugs: ["talentflow-ai", "ai-document-intelligence-platform"],
    pricingFactors: [
      "Number of third-party tools, APIs, or webhooks to connect",
      "Document or message volume and LLM provider choice",
      "Need for custom approval dashboards or audit interfaces",
    ],
    timelineFactors: [
      "Availability of API credentials and sandbox access for existing tools",
      "Complexity of business rules and human-in-the-loop review steps",
    ],
    faqs: [
      {
        question: "How can AI automation help small businesses?",
        answer:
          "AI automation helps small businesses organize incoming enquiries, summarize or extract data from documents, draft responses to common customer questions, and sync records across tools without manual copy-pasting.",
      },
      {
        question: "How is AI automation different from traditional rule-based automation?",
        answer:
          "Traditional automation follows rigid if-this-then-that rules on structured fields, while AI automation can read unstructured emails, PDFs, or messages and convert them into structured decisions.",
      },
    ],
    relatedSlugs: ["ai-agent-development", "ai-chatbot-development", "saas-development"],
  },
  {
    slug: "ai-agent-development",
    title: "AI Agent Development",
    metaTitle: "Custom AI Agent Development Services",
    metaDescription:
      "Build structured, tool-using AI agents with deterministic validation, evidence grounding, and human oversight at AXTREVA TECHNOLOGIES.",
    serviceType: "AI Agent Development",
    eyebrow: "Multi-Agent & Tool-Using Systems",
    shortExplanation:
      "We engineer custom AI agents that combine LLM reasoning with structured schemas, retrieval systems, and scoped tool access—built for reliability rather than hype.",
    problemsSolved: [
      "Generic chatbots that hallucinate answers or cannot interact with business systems",
      "Unstructured LLM outputs that break downstream databases or workflows",
      "Lack of verifiable evidence showing why an AI system made a recommendation",
    ],
    businessBenefits: [
      "Deterministic JSON contracts enforced via strict schema validation",
      "Evidence-grounded outputs citing source documents or records",
      "Scoped permissions and human-in-the-loop approval for critical actions",
    ],
    useCases: [
      "Multi-stage candidate screening and rubric evaluation",
      "Internal research and document synthesis assistants",
      "Automated triage and routing agents connected to REST APIs",
    ],
    deliverables: [
      "Sequential or multi-step agent orchestration backend",
      "Tool-calling interfaces with scoped permissions",
      "Schema validation (Zod) and evidence-grounding layer",
    ],
    process: [
      { step: "01. Task & Boundary Definition", detail: "Define agent goals, allowed tools, and human oversight rules." },
      { step: "02. Schema & Retrieval Design", detail: "Create strict output contracts and RAG context pipelines." },
      { step: "03. Orchestration Build", detail: "Implement agent steps, fallback handling, and logging." },
      { step: "04. Evaluation", detail: "Test against edge cases and adversarial inputs before deployment." },
    ],
    techStack: ["Node.js", "TypeScript", "OpenAI API", "Ollama", "Zod", "HNSW Vector Search", "MongoDB"],
    supportingProjectSlugs: ["talentflow-ai", "ai-document-intelligence-platform"],
    pricingFactors: [
      "Number of agent steps, tools, and external API integrations",
      "Evaluation dataset size and accuracy verification requirements",
      "Hosting model (cloud LLM APIs vs. self-hosted local models)",
    ],
    timelineFactors: [
      "Clarity of evaluation rubrics and tool permissions",
      "Integration readiness of target internal databases",
    ],
    faqs: [
      {
        question: "Can AXTREVA develop custom AI agents?",
        answer:
          "Yes. AXTREVA designs and builds custom AI agents using sequential orchestration, strict Zod schema validation, and retrieval pipelines—operating within configured permissions and human oversight.",
      },
      {
        question: "Are AI agents fully autonomous without human review?",
        answer:
          "In production business systems, we design agents to operate within defined tool permissions and include human-review checkpoints for high-impact decisions.",
      },
    ],
    relatedSlugs: ["ai-automation", "ai-chatbot-development", "custom-software-development"],
  },
  {
    slug: "ai-chatbot-development",
    title: "AI Chatbot Development",
    metaTitle: "AI Chatbot & RAG Assistant Development",
    metaDescription:
      "Knowledge-grounded AI chatbots and document Q&A assistants using RAG and vector search, engineered by AXTREVA TECHNOLOGIES.",
    serviceType: "AI Chatbot Development",
    eyebrow: "RAG & Conversational Assistants",
    shortExplanation:
      "We build knowledge-grounded AI chatbots that answer customer or internal team questions using your actual documents, FAQs, and product data via Retrieval-Augmented Generation (RAG).",
    problemsSolved: [
      "Customers waiting hours for answers to repetitive product or policy questions",
      "Teams struggling to search across scattered PDFs, manuals, and notes",
      "Generic AI chat widgets giving inaccurate or off-brand answers",
    ],
    businessBenefits: [
      "Answers grounded in your uploaded documents and verified knowledge base",
      "Persistent multi-thread conversation history and clean Markdown formatting",
      "Option for cloud LLM APIs or local/private LLM deployments",
    ],
    useCases: [
      "Website customer support and lead-capture assistants",
      "Internal PDF and knowledge-base Q&A portals",
      "Product onboarding and documentation assistants",
    ],
    deliverables: [
      "Document ingestion and vector embedding pipeline",
      "Conversational web UI with thread management",
      "Backend API proxy keeping LLM credentials secure server-side",
    ],
    process: [
      { step: "01. Knowledge Audit", detail: "Collect FAQs, PDFs, and define escalation rules." },
      { step: "02. Chunking & Indexing", detail: "Generate embeddings and configure vector retrieval." },
      { step: "03. Chat Interface & API", detail: "Build responsive chat UI and secure backend routes." },
      { step: "04. Grounding Tests", detail: "Verify responses stay faithful to source material." },
    ],
    techStack: ["React", "Next.js", "Node.js", "MongoDB", "OpenAI API", "Ollama", "HNSW Vector Search"],
    supportingProjectSlugs: ["ai-document-intelligence-platform", "sigmagpt"],
    pricingFactors: [
      "Document volume and update frequency of the knowledge base",
      "Custom UI embedding vs. standalone workspace application",
      "Authentication, user history, and CRM handoff features",
    ],
    timelineFactors: [
      "Quality and format of source documentation",
      "Required integrations with live inventory or ticketing APIs",
    ],
    faqs: [
      {
        question: "How do RAG chatbots reduce inaccurate AI answers?",
        answer:
          "Retrieval-Augmented Generation (RAG) searches your indexed documents first and passes only relevant passages to the language model, grounding answers in your actual business data.",
      },
    ],
    relatedSlugs: ["ai-agent-development", "ai-automation", "website-development"],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    metaTitle: "Custom Software Development Services",
    metaDescription:
      "Tailored full-stack web applications, internal dashboards, and backend APIs engineered by AXTREVA TECHNOLOGIES.",
    serviceType: "Custom Software Development",
    eyebrow: "Tailored Digital Systems",
    shortExplanation:
      "When off-the-shelf tools force your business into awkward workarounds, we engineer custom web applications, APIs, and internal dashboards built around your exact workflow.",
    problemsSolved: [
      "Disconnected spreadsheets and manual processes slowing down operations",
      "Paying for bloated software suites when you only need specific workflows",
      "Lack of unified dashboards for tracking orders, users, or operations",
    ],
    businessBenefits: [
      "Software shaped around your actual business rules and permissions",
      "Clean, modular codebase you own and can extend over time",
      "Secure authentication, role-based access, and structured databases",
    ],
    useCases: [
      "Internal operations and admin portals",
      "Client-facing dashboards and reporting tools",
      "Custom REST APIs and multi-system middleware",
    ],
    deliverables: [
      "Full-stack application source code and documentation",
      "Database schema and RESTful API layer",
      "Authentication, validation, and cloud deployment setup",
    ],
    process: [
      { step: "01. Requirements & Data Model", detail: "Document user roles, entities, and core workflows." },
      { step: "02. System Architecture", detail: "Design API endpoints, auth boundaries, and UI components." },
      { step: "03. Iterative Build", detail: "Develop frontend and backend modules with automated checks." },
      { step: "04. Deployment & Handover", detail: "Deploy to production and verify performance and security." },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "MongoDB", "SQL"],
    supportingProjectSlugs: ["paymesh", "zerodha-clone"],
    pricingFactors: [
      "Number of user roles, permissions, and workflow screens",
      "Complexity of data relationships and third-party API integrations",
      "Reporting, analytics, and automated testing requirements",
    ],
    timelineFactors: [
      "Scope clarity and availability for milestone reviews",
      "External API dependencies or data migration needs",
    ],
    faqs: [
      {
        question: "How does AXTREVA approach custom software development?",
        answer:
          "We start by framing the business problem and data model, then build modular frontend and backend systems with clear API contracts, server-side validation, and thorough browser and build verification.",
      },
    ],
    relatedSlugs: ["saas-development", "mern-stack-development", "mvp-development"],
  },
  {
    slug: "saas-development",
    title: "SaaS Development",
    metaTitle: "SaaS Product Development & Architecture",
    metaDescription:
      "End-to-end SaaS development—multi-tenant architecture, dashboards, authentication, billing-ready APIs, and cloud deployment by AXTREVA.",
    serviceType: "SaaS Development",
    eyebrow: "Scalable Software Products",
    shortExplanation:
      "We help founders and businesses turn product concepts into structured, multi-tenant SaaS platforms with clean user experiences and scalable backend architecture.",
    problemsSolved: [
      "Early prototypes that cannot support multiple customer accounts or roles cleanly",
      "Slow or inconsistent dashboards that hurt user retention",
      "Unclear technical roadmaps delaying product launch",
    ],
    businessBenefits: [
      "Multi-tenant data isolation and role-based access control",
      "Subscription and billing-ready API architecture",
      "Maintainable codebase prepared for iterative feature releases",
    ],
    useCases: [
      "B2B workflow and analytics SaaS platforms",
      "AI-powered vertical SaaS tools",
      "Internal tools being productized for external customers",
    ],
    deliverables: [
      "Multi-tenant SaaS web application and admin dashboard",
      "JWT/session authentication and RBAC middleware",
      "RESTful APIs and cloud deployment setup",
    ],
    process: [
      { step: "01. Product Framing", detail: "Define core user jobs, tenant model, and v1 scope." },
      { step: "02. Architecture & UI", detail: "Design database schemas, API contracts, and workspace UI." },
      { step: "03. Core Engineering", detail: "Build auth, dashboards, core workflows, and integrations." },
      { step: "04. Launch & Iterate", detail: "Deploy, verify stability, and plan post-launch iterations." },
    ],
    techStack: ["Next.js", "React", "Node.js", "Express.js", "MongoDB", "TypeScript", "Zod"],
    supportingProjectSlugs: ["talentflow-ai", "ai-document-intelligence-platform"],
    pricingFactors: [
      "Scope of v1 features, dashboards, and AI/automation modules",
      "Multi-tenant permissions and billing integration complexity",
      "Ongoing iteration vs. fixed-scope initial release",
    ],
    timelineFactors: [
      "Feature prioritization between v1 launch and v2 roadmap",
      "Third-party payment or external API approvals",
    ],
    faqs: [
      {
        question: "Can AXTREVA help turn an internal business tool into a SaaS product?",
        answer:
          "Yes. We can architect multi-tenant user accounts, role permissions, onboarding flows, and subscription-ready APIs around your core workflow.",
      },
    ],
    relatedSlugs: ["mvp-development", "custom-software-development", "ai-agent-development"],
  },
  {
    slug: "mvp-development",
    title: "MVP Development",
    metaTitle: "Startup MVP Development Services",
    metaDescription:
      "Launch a focused, production-clean Minimum Viable Product (MVP) for your startup or AI concept with AXTREVA TECHNOLOGIES.",
    serviceType: "MVP Development",
    eyebrow: "Rapid Product Launch",
    shortExplanation:
      "We help startup founders validate ideas quickly by engineering a focused, usable MVP—avoiding over-engineering while keeping the codebase clean enough to scale.",
    problemsSolved: [
      "Spending months building features users have not validated yet",
      "Throwaway no-code prototypes that must be rewritten from scratch later",
      "Struggling to translate a product vision into a concrete v1 scope",
    ],
    businessBenefits: [
      "Focused v1 scope centered on your core value proposition",
      "Real, maintainable full-stack codebase ready for future growth",
      "Fast iteration cycles based on early user feedback",
    ],
    useCases: [
      "Pre-launch startup web applications and AI MVPs",
      "Pilot portals for testing B2B demand",
      "Interactive proof-of-concept SaaS products",
    ],
    deliverables: [
      "Working full-stack MVP deployed to cloud hosting",
      "Core user authentication and primary workflow UI",
      "Clean Git repository and technical handover notes",
    ],
    process: [
      { step: "01. Scope Triage", detail: "Separate must-have v1 workflows from v2 nice-to-haves." },
      { step: "02. Rapid Prototyping", detail: "Build responsive UI and core data flows." },
      { step: "03. Integration & QA", detail: "Connect APIs/AI models and test critical paths." },
      { step: "04. Deploy", detail: "Ship live URL for user testing and feedback." },
    ],
    techStack: ["Next.js", "React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    supportingProjectSlugs: ["sigmagpt", "talentflow-ai"],
    pricingFactors: [
      "Number of core screens and backend integrations in v1",
      "Inclusion of AI/LLM or payment workflows",
    ],
    timelineFactors: [
      "Speed of scope decisions and feedback turnaround",
      "Complexity of external APIs or data sources",
    ],
    faqs: [
      {
        question: "Why build a custom MVP instead of a quick mock prototype?",
        answer:
          "A clean, focused full-stack MVP lets real users test your actual product workflow and gives you a codebase you can keep evolving rather than discarding.",
      },
    ],
    relatedSlugs: ["saas-development", "mern-stack-development", "website-development"],
  },
  {
    slug: "mern-stack-development",
    title: "MERN Stack Development",
    metaTitle: "MERN Stack Development (MongoDB, Express, React, Node.js)",
    metaDescription:
      "Full-stack MERN web applications, REST APIs, and scalable React/Node.js systems built by AXTREVA TECHNOLOGIES.",
    serviceType: "MERN Stack Development",
    eyebrow: "Full-Stack JavaScript & TypeScript",
    shortExplanation:
      "We build modern, responsive web applications using MongoDB, Express.js, React (and Next.js), and Node.js—combining unified JavaScript/TypeScript architecture with clean REST APIs.",
    problemsSolved: [
      "Fragmented frontend and backend codebases that slow down feature delivery",
      "Unstructured API endpoints without proper validation or auth middleware",
      "Performance bottlenecks in client-heavy React applications",
    ],
    businessBenefits: [
      "Unified full-stack architecture with shared data models",
      "Fast, interactive React interfaces paired with scalable Node.js APIs",
      "Flexible MongoDB document modeling for evolving product schemas",
    ],
    useCases: [
      "Interactive SaaS dashboards and analytics portals",
      "Full-stack trading, fintech, or marketplace platforms",
      "AI-integrated MERN applications with vector search",
    ],
    deliverables: [
      "Modular React / Next.js frontend and Express.js backend",
      "MongoDB / Mongoose schemas and JWT authentication",
      "REST API documentation and deployment setup",
    ],
    process: [
      { step: "01. Schema & API Design", detail: "Model MongoDB collections and REST endpoints." },
      { step: "02. Backend Engineering", detail: "Implement Express routes, auth, and validation." },
      { step: "03. Frontend UI", detail: "Build responsive React/Next.js views and state management." },
      { step: "04. Testing & Deploy", detail: "Verify end-to-end flows and deploy to Vercel/Render." },
    ],
    techStack: ["MongoDB", "Express.js", "React", "Node.js", "Next.js", "JWT Auth", "REST APIs"],
    supportingProjectSlugs: ["zerodha-clone", "sigmagpt", "ai-document-intelligence-platform"],
    pricingFactors: [
      "Application complexity, number of API endpoints, and auth requirements",
      "Real-time updates, charts, or AI/vector search integrations",
    ],
    timelineFactors: [
      "Clarity of UI requirements and API integrations",
      "Testing and data seeding scope",
    ],
    faqs: [
      {
        question: "Why choose the MERN stack for a web application?",
        answer:
          "The MERN stack uses JavaScript/TypeScript across both frontend and backend, enabling fast development, flexible MongoDB data modeling, and straightforward cloud deployment.",
      },
    ],
    relatedSlugs: ["custom-software-development", "saas-development", "mvp-development"],
  },
];
