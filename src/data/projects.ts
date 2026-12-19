export interface ProjectItem {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  attribution: string;
  problemStatement: string;
  solution: string;
  architecture: string[];
  technologies: string[];
  features: string[];
  challenges: string[];
  developmentApproach?: string;
  verifiedResults?: string[];
  limitations?: string[];
  relatedServiceSlugs?: string[];
  githubUrl?: string;
  liveUrl?: string;
  secondaryLiveUrl?: string;
  secondaryLiveLabel?: string;
  mockupVariant: "rag" | "agents" | "trading" | "chat" | "payments" | "game";
  featured: boolean;
}

export const projectsData: ProjectItem[] = [
  {
    slug: "ai-document-intelligence-platform",
    name: "AI Document Intelligence Platform",
    category: "AI & RAG Systems",
    tagline:
      "Semantic PDF indexing, HNSW vector search, and local-LLM Retrieval-Augmented Generation.",
    summary:
      "A full-stack AI document analysis platform enabling PDF uploads, manual knowledge-base ingestion, vector embeddings via Ollama, HNSW approximate nearest-neighbor retrieval, PCA semantic-space visualization, and RAG-powered Q&A.",
    attribution: "Founder Engineering Project — Built by Dharmik Valiya",
    problemStatement:
      "Standard keyword search fails to retrieve contextually relevant passages across dense PDF documents, while cloud-only LLM pipelines can create privacy and latency concerns for internal knowledge bases.",
    solution:
      "Engineered a complete RAG pipeline using Node.js, Express.js, MongoDB, and Ollama (`nomic-embed-text` for embeddings and Llama 3 for generation) paired with HNSW vector indexing and interactive PCA visualization.",
    architecture: [
      "Document Ingestion Layer: PDF parsing and manual text chunking endpoints.",
      "Embedding & Vector Store: Ollama `nomic-embed-text` vector generation stored alongside metadata in MongoDB.",
      "Retrieval Engine: HNSW (Hierarchical Navigable Small World) index for fast approximate nearest-neighbor search.",
      "Synthesis & Visualization: Llama 3 RAG response generation and PCA dimensionality reduction for semantic-space plotting.",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Ollama",
      "HNSW Vector Search",
      "RAG",
      "JavaScript",
      "REST API",
    ],
    features: [
      "PDF upload and automatic text extraction",
      "Manual knowledge base entry management",
      "Vector embeddings generated with Ollama nomic-embed-text",
      "Fast approximate nearest-neighbor retrieval with HNSW",
      "Interactive PCA semantic-space visualization",
      "Context-grounded Q&A powered by Llama 3",
    ],
    challenges: [
      "Balancing chunk sizes so retrieved passages retain enough context without diluting vector similarity.",
      "Synchronizing vector index state with MongoDB document additions and deletions.",
      "Projecting high-dimensional embeddings into 2D/3D PCA coordinates for responsive browser visualization.",
    ],
    githubUrl: "https://github.com/dharmikvaliya/ai-document-intelligence-platform",
    liveUrl: "https://ai-document-intelligence-platform-topaz.vercel.app",
    mockupVariant: "rag",
    featured: true,
  },
  {
    slug: "talentflow-ai",
    name: "TalentFlow AI",
    category: "Multi-Agent AI",
    tagline:
      "Autonomous multi-agent recruitment intelligence with evidence-grounded scoring and gaming detection.",
    summary:
      "An agentic AI recruitment platform built for technical candidate evaluation, featuring sequential multi-agent orchestration, deterministic rubric scoring, verbatim evidence grounding, resume-gaming detection, and Zod-validated LLM outputs.",
    attribution: "Founder Engineering Project (Cypher Matrix Assignment) — Built by Dharmik Valiya",
    problemStatement:
      "Conventional ATS keyword filters and ungrounded LLM resume summaries are easily gamed through keyword stuffing and often fail to cite verifiable evidence from a candidate's actual experience.",
    solution:
      "Designed a sequential multi-agent orchestrator using React 18 (Vite), Node.js, Express, MongoDB Atlas, OpenAI (`gpt-4.1-mini`), and strict Zod schemas to enforce deterministic rubric scoring and verbatim evidence citations.",
    architecture: [
      "Frontend Client: React 18 (Vite) dashboard for job requisitions, candidate pipelines, and explainable scorecards.",
      "Orchestration API: Node.js + Express backend coordinating sequential extraction, verification, and scoring agents.",
      "Schema & Guardrail Layer: Zod validation ensuring structured JSON outputs and deterministic rubric calculations.",
      "Persistence: MongoDB Atlas / Mongoose storing candidate profiles, evaluations, and audit trails.",
    ],
    technologies: [
      "React 18",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "OpenAI API",
      "Zod",
      "Multi-Agent Systems",
      "Vite",
    ],
    features: [
      "Evidence-based resume analysis with verbatim grounding",
      "Resume-gaming and keyword-stuffing detection",
      "Deterministic rubric scoring and candidate ranking",
      "Multi-provider LLM integration architecture",
      "Pipeline tracking and explainable evaluation reports",
    ],
    challenges: [
      "Preventing LLM hallucination by requiring exact evidence spans from parsed resume text.",
      "Maintaining deterministic score consistency across repeated evaluations using strict Zod output contracts.",
      "Handling cloud cold starts and LLM rate limits gracefully in production deployments.",
    ],
    githubUrl: "https://github.com/dharmikvaliya/TalentFlow-AI-CypherMatrix",
    liveUrl: "https://talentflow-ai-cyphermatrix.vercel.app",
    secondaryLiveUrl: "https://talentflow-ai-alpha.vercel.app",
    secondaryLiveLabel: "v1 Demo",
    mockupVariant: "agents",
    featured: true,
  },
  {
    slug: "zerodha-clone",
    name: "Zerodha Clone",
    category: "Full-Stack Fintech UI",
    tagline:
      "Full-stack MERN trading platform with JWT auth, watchlists, order execution, and portfolio analytics.",
    summary:
      "A full-stack stock trading platform inspired by Zerodha, implementing user authentication, live market price simulation, watchlists, buy/sell order flows, holdings calculation, position monitoring, and portfolio analytics.",
    attribution: "Founder Engineering Project — Built by Dharmik Valiya",
    problemStatement:
      "Building a realistic trading interface requires coordinating authenticated user state, dynamic price updates, order-to-holding state transitions, and real-time profit/loss calculations across separate landing and dashboard apps.",
    solution:
      "Built a decoupled MERN stack architecture with cookie-based JWT sessions, protected API routes, live market simulation, and interactive portfolio analytics visualizations.",
    architecture: [
      "Public & Dashboard Frontends: React.js applications deployed independently on Vercel.",
      "API & Auth Layer: Express.js REST API with JWT verification middleware and secure cookie sessions.",
      "Data Layer: MongoDB Atlas storing user accounts, watchlists, holdings, orders, and positions.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "JWT Auth",
      "REST APIs",
    ],
    features: [
      "User registration, login, and protected routes with JWT",
      "Dynamic watchlist with stock search and live market simulation",
      "Buy and sell order placement with user-specific order history",
      "Real-time P&L, average buy price, and holdings analytics",
      "Open position tracking and portfolio summary graphs",
    ],
    challenges: [
      "Keeping average buy price and P&L calculations accurate across incremental buy and sell orders.",
      "Managing cross-origin cookie authentication between Vercel frontends and Render backend.",
    ],
    githubUrl: "https://github.com/dharmikvaliya/zerodha-clone",
    liveUrl: "https://zerodha-clone-one-eta.vercel.app",
    secondaryLiveUrl: "https://zerodha-clone-dashboard-eight.vercel.app",
    secondaryLiveLabel: "Trading Dashboard",
    mockupVariant: "trading",
    featured: true,
  },
  {
    slug: "sigmagpt",
    name: "SigmaGPT",
    category: "AI Chat Platform",
    tagline:
      "MERN-stack multi-thread AI chat application with persistent conversation history and Markdown rendering.",
    summary:
      "A full-stack AI chat interface powered by the OpenAI API and MERN stack, enabling users to create, switch, and delete persistent conversation threads with structured Markdown response rendering.",
    attribution: "Founder Engineering Project — Built by Dharmik Valiya",
    problemStatement:
      "Stateless AI chat demos lose context on refresh and lack multi-thread organization for ongoing engineering or research conversations.",
    solution:
      "Implemented a React + Vite frontend with Context API state management connected to an Express.js and MongoDB backend that persists thread history and proxies OpenAI requests securely.",
    architecture: [
      "Frontend: React (Vite) with Context API (`MyContext`), `Sidebar`, and `ChatWindow` components.",
      "Backend: Express.js server with dedicated routes, Mongoose models, and OpenAI utility wrappers.",
      "Storage: MongoDB persisting conversation threads and message history.",
    ],
    technologies: [
      "React",
      "Vite",
      "Context API",
      "Node.js",
      "Express.js",
      "MongoDB",
      "OpenAI API",
    ],
    features: [
      "Multi-thread conversation creation, switching, and deletion",
      "Persistent chat history stored in MongoDB",
      "Markdown-formatted AI responses for structured readability",
      "Server-side OpenAI API key isolation",
    ],
    challenges: [
      "Synchronizing optimistic UI updates with persisted MongoDB thread identifiers.",
      "Securing API credentials exclusively on the Express backend while serving a decoupled Vercel frontend.",
    ],
    githubUrl: "https://github.com/dharmikvaliya/SigmaGPT",
    liveUrl: "https://sigma-gpt-pi.vercel.app",
    mockupVariant: "chat",
    featured: true,
  },
  {
    slug: "paymesh",
    name: "PayMesh",
    category: "Backend & Fintech Infrastructure",
    tagline:
      "Multi-provider payment gateway and merchant settlement architecture with failover routing and idempotency.",
    summary:
      "A payment infrastructure engineering project focused on multi-provider payment routing, automated failover, merchant settlement workflows, reconciliation, and idempotent transaction handling.",
    attribution: "Founder Engineering Project — Built by Dharmik Valiya",
    problemStatement:
      "Single-provider payment integrations expose merchants to downtime and duplicate-charge risks during network retries or gateway outages.",
    solution:
      "Architected a Node.js, Express.js, and MongoDB payment orchestration layer centered on idempotency keys, automated failover routing across providers, and reconciliation tracking.",
    architecture: [
      "Gateway Orchestration Layer: Express.js API handling payment intents with idempotency enforcement.",
      "Routing & Failover Engine: Provider health-aware routing with fallback execution paths.",
      "Settlement & Ledger Store: MongoDB models for transaction states and merchant reconciliation.",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Payment APIs",
      "Idempotency",
      "REST APIs",
    ],
    features: [
      "Multi-provider payment gateway abstraction",
      "Automated failover routing architecture",
      "Idempotency key enforcement for safe retries",
      "Merchant settlement and reconciliation workflows",
    ],
    challenges: [
      "Designing state transitions that remain consistent under concurrent webhook callbacks and retries.",
      "Ensuring idempotent request handling without blocking legitimate sequential transactions.",
    ],
    githubUrl: "https://github.com/dharmikvaliya/paymesh",
    mockupVariant: "payments",
    featured: true,
  },
  {
    slug: "simon-says-game",
    name: "Simon Says Game",
    category: "Interactive Web UI",
    tagline:
      "Interactive browser memory game built with vanilla JavaScript, dynamic sequences, and level progression.",
    summary:
      "A responsive interactive memory game built with HTML, CSS, and vanilla JavaScript, featuring randomized sequence generation, visual button flashes, user input validation, and progressive difficulty levels.",
    attribution: "Founder Engineering Project — Built by Dharmik Valiya",
    problemStatement:
      "Creating responsive browser game loops in vanilla JavaScript requires clean state synchronization between timed visual animations and asynchronous user click events.",
    solution:
      "Implemented a lightweight event-driven game state machine in vanilla JavaScript with CSS transitions and level-tracking feedback.",
    architecture: [
      "State Machine: Vanilla JavaScript managing game start, sequence generation, and user-turn validation.",
      "Presentation Layer: Semantic HTML and CSS keyframe/flash feedback.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "DOM APIs"],
    features: [
      "Dynamic sequence generation per level",
      "Visual flash animations and immediate click feedback",
      "Level progression and high-score tracking",
      "Zero-dependency browser execution",
    ],
    challenges: [
      "Preventing race conditions when players click rapidly during sequence playback.",
    ],
    mockupVariant: "game",
    featured: false,
  },
];
