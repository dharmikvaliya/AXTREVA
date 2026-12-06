export const insightCategories = [
  "SaaS",
  "AI & Machine Learning",
  "AI Agents",
  "Automation",
  "Software Engineering",
  "Cybersecurity",
  "Technology Trends",
] as const;

export type InsightCategory = (typeof insightCategories)[number];

export interface InsightArticle {
  slug: string;
  title: string;
  category: InsightCategory;
  excerpt: string;
  publishedAt?: string;
  readingTime?: string;
  status: "upcoming" | "published";
  sections: {
    heading: string;
    body: string;
  }[];
}

// Expandable content system: currently curated editorial outlines/briefs are marked as upcoming
// so no fabricated statistics or fake publication claims are presented.
export const insightsData: InsightArticle[] = [];

export const upcomingEditorialTopics: {
  slug: string;
  category: InsightCategory;
  title: string;
  summary: string;
}[] = [
  {
    slug: "evidence-grounded-ai-agents",
    category: "AI Agents",
    title: "Designing Evidence-Grounded Multi-Agent Pipelines with Deterministic Schemas",
    summary:
      "Architectural notes on pairing LLM reasoning with Zod validation and verbatim source grounding.",
  },
  {
    slug: "local-vs-cloud-rag-architectures",
    category: "AI & Machine Learning",
    title: "Comparing HNSW Vector Retrieval with Local Embeddings vs. Cloud APIs",
    summary:
      "Trade-offs in latency, privacy, and chunking strategy when engineering document intelligence systems.",
  },
  {
    slug: "idempotent-saas-integrations",
    category: "SaaS",
    title: "Idempotency and Failover Patterns in Modern SaaS Backend APIs",
    summary:
      "Practical patterns for preventing duplicate operations and handling third-party webhook retries.",
  },
];
