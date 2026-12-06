export type ServiceAvailability = "available" | "evolving";

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  availability: ServiceAvailability;
  availabilityLabel: string;
  summary: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  iconName: "layers" | "cpu" | "workflow" | "code" | "shield" | "barChart";
}

export const servicesData: ServiceItem[] = [
  {
    id: "saas-development",
    code: "01",
    title: "SaaS & Product Development",
    shortTitle: "SaaS Development",
    availability: "available",
    availabilityLabel: "Core Offering",
    summary:
      "End-to-end engineering for multi-tenant SaaS platforms, MVPs, subscription systems, and operational dashboards.",
    description:
      "We design and build production-ready SaaS products from initial architecture to cloud deployment, focusing on clean data models, responsive interfaces, and maintainable codebases.",
    capabilities: [
      "MVP development",
      "SaaS architecture",
      "Subscription-based platforms",
      "Admin dashboards",
      "API development",
      "Cloud deployment",
    ],
    deliverables: [
      "Technical architecture specification",
      "Full-stack web application",
      "Role-based access and billing-ready APIs",
    ],
    iconName: "layers",
  },
  {
    id: "ai-agents",
    code: "02",
    title: "AI & Intelligent Agents",
    shortTitle: "AI & AI Agents",
    availability: "available",
    availabilityLabel: "Core Offering",
    summary:
      "Practical LLM integrations, Retrieval-Augmented Generation (RAG) pipelines, and structured multi-agent systems.",
    description:
      "We integrate large language models into real business workflows with deterministic validation, vector search indexing, and verifiable evidence grounding rather than brittle prompt wrappers.",
    capabilities: [
      "LLM integrations",
      "RAG systems",
      "AI agents",
      "Intelligent document processing",
      "AI-powered applications",
    ],
    deliverables: [
      "Document ingestion & embedding pipelines",
      "Vector search & retrieval APIs",
      "Structured schema-validated agent workflows",
    ],
    iconName: "cpu",
  },
  {
    id: "ai-automation",
    code: "03",
    title: "Business Automation",
    shortTitle: "AI Automation",
    availability: "available",
    availabilityLabel: "Core Offering",
    summary:
      "Automated operational workflows connecting APIs, CRMs, support queues, and document pipelines.",
    description:
      "We eliminate repetitive manual coordination by engineering reliable backend automations, webhook integrations, and AI-assisted triage systems tailored to existing business tools.",
    capabilities: [
      "Business workflow automation",
      "API integrations",
      "CRM automation",
      "Customer support workflows",
      "Document automation",
    ],
    deliverables: [
      "Automated API & webhook bridges",
      "Custom routing and triage pipelines",
      "Audit logging and failure-handling flows",
    ],
    iconName: "workflow",
  },
  {
    id: "software-engineering",
    code: "04",
    title: "Custom Software Engineering",
    shortTitle: "Software Engineering",
    availability: "available",
    availabilityLabel: "Core Offering",
    summary:
      "Full-stack web applications, RESTful backend systems, and resilient database architectures.",
    description:
      "We engineer custom software built for clarity, performance, and long-term maintainability across modern React, Next.js, Node.js, Express, and MongoDB or SQL stacks.",
    capabilities: [
      "Full-stack applications",
      "Backend engineering",
      "Frontend development",
      "Database design",
      "Enterprise applications",
    ],
    deliverables: [
      "Modular frontend & backend repositories",
      "Normalized or document-modeled databases",
      "Automated testing and CI-ready builds",
    ],
    iconName: "code",
  },
  {
    id: "cybersecurity",
    code: "05",
    title: "Cybersecurity",
    shortTitle: "Cybersecurity",
    availability: "evolving",
    availabilityLabel: "Foundational & Expanding",
    summary:
      "Security-conscious application architecture, authentication hardening, and data protection practices.",
    description:
      "Security is built into our engineering workflow through strict input validation, JWT/session hardening, and least-privilege APIs. Dedicated standalone security assessment services are part of our expanding capability roadmap.",
    capabilities: [
      "Secure application development",
      "Authentication and authorization",
      "Application security assessments (Roadmap)",
      "Data protection",
    ],
    deliverables: [
      "Hardened auth & RBAC middleware",
      "Schema-validated API boundaries",
      "Environment & secret hygiene practices",
    ],
    iconName: "shield",
  },
  {
    id: "data-ml",
    code: "06",
    title: "Data Analytics & Machine Learning",
    shortTitle: "Data & Machine Learning",
    availability: "evolving",
    availabilityLabel: "R&D & Expanding",
    summary:
      "Applied data processing, vector analytics, and intelligent reporting foundations.",
    description:
      "We currently apply embeddings, semantic clustering, and structured analytics inside AI and SaaS applications, while expanding into dedicated predictive modelling and ML-driven reporting products.",
    capabilities: [
      "Data analytics",
      "Predictive modelling (Roadmap)",
      "Machine learning applications",
      "Data processing",
      "Intelligent reporting",
    ],
    deliverables: [
      "Structured data ingestion pipelines",
      "Interactive analytics dashboards",
      "Semantic search & embedding projections",
    ],
    iconName: "barChart",
  },
];
