export type ProductStatus = "coming-soon" | "in-development" | "available";

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  status: ProductStatus;
  statusLabel: string;
  tagline: string;
  description: string;
  features: string[];
  pricingUrl?: string;
  websiteUrl?: string;
  accentColor: "blue" | "cyan" | "slate";
}

export const productsData: ProductItem[] = [
  {
    id: "axtreva-doc-intel",
    name: "AXTREVA DocPulse",
    category: "AI & Knowledge Systems",
    status: "in-development",
    statusLabel: "In Development",
    tagline: "Private RAG & Semantic Knowledge Workspace for Teams",
    description:
      "An upcoming SaaS workspace evolved from our document intelligence research—enabling organizations to index internal PDFs, search via HNSW vector retrieval, and run verifiable Q&A workflows.",
    features: [
      "Multi-format document ingestion & chunking",
      "Citation-grounded Q&A with source previews",
      "Workspace-level access controls & API keys",
      "Configurable cloud or local LLM backends",
    ],
    accentColor: "blue",
  },
  {
    id: "axtreva-flow-ops",
    name: "AXTREVA FlowOps",
    category: "Business Automation",
    status: "coming-soon",
    statusLabel: "Coming Soon",
    tagline: "Structured AI Workflow & Webhook Automation Engine",
    description:
      "A planned automation platform for connecting SaaS webhooks, CRM events, and schema-validated AI triage agents with full execution logs and human-in-the-loop approvals.",
    features: [
      "Visual trigger-to-agent pipeline builder",
      "Schema-enforced JSON outputs with retry policies",
      "CRM & support ticket routing connectors",
      "Execution audit trails & latency telemetry",
    ],
    accentColor: "cyan",
  },
  {
    id: "axtreva-eval-core",
    name: "AXTREVA EvalCore",
    category: "AI Engineering & QA",
    status: "coming-soon",
    statusLabel: "Coming Soon",
    tagline: "Deterministic Rubric & Evidence Verification Suite",
    description:
      "A developer-focused evaluation suite designed to test LLM outputs against deterministic rubrics, detect ungrounded claims, and track prompt regressions across releases.",
    features: [
      "Verbatim evidence-grounding checks",
      "Deterministic rubric scoring pipelines",
      "Multi-provider model comparison runs",
      "CI/CD test integration hooks",
    ],
    accentColor: "slate",
  },
];
