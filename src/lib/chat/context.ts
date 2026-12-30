import { PortfolioContext } from './types';

const portfolio: PortfolioContext = {
  name: "Shivang Dwivedi",
  headline: "CTO & Founding Engineer @ Beat22",
  location: "Chandigarh, India",

  about: `I'm an engineering builder and technical owner who turns ambiguous product and infrastructure problems into production-grade systems, owning architecture, implementation, deployment and scale. I have built and operated distributed platforms processing 1M+ production events a month across fintech, AI coding-agent tooling and music technology.

I'm strong across agentic workflows, retrieval systems, intelligent search and distributed cloud infrastructure, with an emphasis on reliability, security and measurable outcomes.

I'm currently CTO and Founding Engineer at Beat22, a music beats marketplace for producers and artists in India. I joined as a founding engineer in July 2025 and became CTO in January 2026. I lead a 10-person Engineering & MarTech team and work directly with producers, music engineers and sound engineers, who are the users of the product. At Beat22 I built the performance ads and ranking system, the stem ingestion and encrypted HLS streaming infrastructure, the play-analytics pipeline, Magic Search, the AI music detection engine and Beat22 Studios.

My total full-time experience is roughly 1.5 to 2 years, all at early-stage startups. I studied Electronics and Communication at Panjab University in Chandigarh (2021 to 2025), do competitive programming in C++ (roughly 300 to 400 LeetCode problems), and keep system-design notes in an Obsidian vault.

I think in distributed systems but care about the end user experience. I optimize for reliability over hype, clarity over complexity, and ownership over delegation.`,

  skills: {
    "Languages": ["Python", "TypeScript", "Node.js", "Go", "C++"],
    "AI & Agentic Systems": ["Multi-agent orchestration", "MCP", "Context engineering", "RAG and vector search", "LLM evaluation and observability (Langfuse, OpenTelemetry GenAI semantic conventions)", "LangGraph", "LangChain", "Agno", "LiteLLM", "AWS Bedrock", "LLM cost governance and routing", "Citation-provenance RAG with versioned knowledge registries", "Deterministic guardrails and QA gates", "Human-in-the-loop design", "Audio DSP quality checks"],
    "ML Systems and Pipelines": ["XGBoost", "Feature engineering", "Recommendation systems (two-tower retrieval, LightGBM ranking)", "Classification pipelines", "Model evaluation and bias mitigation", "CNN-Transformer on Mel-spectrograms", "CLAP audio embeddings", "MiniLM text embeddings", "Reranker models"],
    "Backend": ["Go", "Python", "TypeScript", "C++", "Node.js", "Express", "FastAPI", "GraphQL", "gRPC", "Event-driven architecture", "WebSockets/SSE", "Kafka", "RabbitMQ"],
    "DevOps and Infrastructure": ["AWS (ECS, EKS, SAM, S3, ECR, EC2, Elasticsearch)", "Docker", "Kubernetes", "Firecracker microVMs", "Terraform", "GitHub Actions", "Jenkins", "Nginx", "Helm", "Prometheus", "Grafana", "OpenTelemetry", "CloudFormation"],
    "Data": ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Qdrant (vector database)"],
    "Frontend": ["Angular (Beat22 stack)"],
    "Automation": ["n8n (used for go-to-market automation)"],
  },

  experience: [
    {
      role: "CTO",
      company: "Beat22",
      period: "Jan 2026 - Present",
      description: "CTO of Beat22, a music beats marketplace for producers and artists in India. Leads a 10-person Engineering & MarTech team and coordinates technology and engineering across discovery, catalog, KYC, streaming, analytics and platform security.",
      achievements: [
        "Grew platform GMV 2.5x by aligning the roadmap across discovery, catalog, KYC, streaming, analytics and platform security",
        "Created and scaled Magic Search, an AI-powered music discovery system (CLAP audio embeddings, MiniLM text embeddings, intent-aware retrieval) that recovered 35%+ of navigational and proper-noun searches missed by conventional semantic retrieval, at about 150ms median latency",
        "Delivered a two-tier AI content-integrity engine screening 10K+ tracks: DSP features with XGBoost for spectral, temporal and harmonic signals, plus a CNN-Transformer on Mel-spectrograms for deeper verification, validated on 2,000+ labeled tracks",
        "Built Beat22 Studios, a production multi-agent AI audio studio (mixing, mastering, vocal cleaning) with deterministic QA gates, LLM cost governance and a versioned, citation-provenance RAG knowledge system",
        "Works directly with producers, music engineers and sound engineers as the users of the product",
        "Uses n8n for go-to-market (GTM) automation",
      ],
      tools: ["LangGraph", "LangChain", "Agno", "LiteLLM", "AWS Bedrock", "XGBoost", "CLAP", "n8n"],
    },
    {
      role: "Founding Engineer",
      company: "Beat22",
      period: "Jul 2025 - Dec 2025",
      description: "Worked with the founding team on the platform's core systems: performance advertising, media infrastructure and play analytics.",
      achievements: [
        "Delivered a performance advertising and sponsored-discovery stack processing 100K+ ad and behavioral events daily, powering 200-300 seller campaigns a day through targeting, ranking and funnel analytics. It has since scaled to roughly 1K-2K campaigns a day, with over ₹50 lakh in ad credits sold",
        "Built and scaled stem ingestion and encrypted HLS media infrastructure to about 300 daily uploaders and 50K+ beat uploads at over 99.9% processing success, serving 10K+ daily plays through secure adaptive streaming",
        "Built a play-analytics pipeline that tracks user plays in real time and feeds a model that gives users insights about their listening. Resolved a production deadlock incident in it by decoupling recording from analysis",
      ],
      tools: ["Node.js", "AWS ECS Fargate", "MongoDB", "S3", "HLS", "FastAPI"],
    },
    {
      role: "Cloud Infrastructure & DevOps Intern",
      company: "IndiaP2P (lending platform)",
      period: "Jan 2025 - June 2025",
      description: "Cloud infrastructure and DevOps at a lending platform.",
      achievements: [
        "Re-architected the lending infrastructure into a nested serverless AWS setup, bypassing the 500-resource CloudFormation limit and enabling 10+ independently deployable services",
        "Automated and optimized Jenkins CI/CD and observability with OpenTelemetry and Grafana, cutting build and validation time about 70% (about 30s to under 10s) and CloudWatch costs about 40%",
        "Built serverless applications with AWS SAM, integrating MongoDB with advanced aggregation pipelines, and set a Jest-driven testing strategy",
      ],
      tools: ["AWS SAM", "CloudFormation", "Jenkins", "OpenTelemetry", "Grafana", "Loki", "Jest", "MongoDB"],
    },
    {
      role: "Web Developer Intern",
      company: "Onfinance (Fintech)",
      period: "March 2023 - Nov 2023",
      description: "Focused on frontend engineering at a fintech product company: scalable user interfaces, SEO and web performance.",
      achievements: [
        "Built and deployed dynamic websites and applications with high user engagement",
        "Implemented SEO strategies to enhance web content across platforms",
        "Optimized site performance and user experience through testing and updates",
      ],
      tools: ["React", "JavaScript", "SEO", "Performance Optimization"],
    },
  ],

  education: [
    {
      degree: "Bachelor of Engineering in Electronics and Communication",
      institution: "Chandigarh College of Engineering & Technology (Degree Wing), Panjab University, Chandigarh",
      period: "2021 - 2025",
      description: "Focused on core engineering fundamentals while self-directing deep into software engineering, distributed systems and cloud infrastructure. Competitive programming in C++ (roughly 300-400 LeetCode problems) and system-design notes kept in an Obsidian vault.",
      highlights: ["Data Structures & Algorithms", "Operating Systems", "OOPs", "DBMS", "Machine Learning", "Competitive Programming (C++)"],
    },
  ],

  projects: [
    {
      title: "Beat22 Studios",
      tagline: "A multi-agent AI audio studio where agents decide and a deterministic engine is accountable.",
      description: "My most impressive build: a production multi-agent AI audio studio for mixing, mastering and vocal cleaning. LLM agents own creative and judgment decisions; a deterministic signal-processing engine owns correctness, and no agent output reaches the user unchecked. Stack: Agno (agent framework), a LiteLLM gateway in front of AWS Bedrock, a deterministic DSP engine and a versioned knowledge registry for RAG. Each agent returns a structured outcome (decision, plain-English explanation, notes it overrode, degraded flag). If an LLM call fails, times out or is low-confidence, the system falls back to house-default settings, and the customer's settings and manual overrides always win. A routing layer treats inference cost as a first-class metric: 15% of easy calls are shadow-sampled for a second opinion, non-trivial decisions can escalate for a second opinion, and a hard monthly budget ceiling is enforced at the gateway with a live budget state and a counter for any call the cost accountant could not price. The RAG registry is versioned and append-only, every served fact traces to its exact snapshot, recall is scope-filtered before ranking, and a test asserts citations quote their snapshot. Every AI-touched output passes named rule-based QA gates (loudness, true-peak ceiling, codec safety after simulated AAC/MP3 re-encode, silence gaps, DC offset, stereo correlation), and each mixing decision carries a provenance trail tagged measured, style_convention or user_prompt. Confidence-gated human-in-the-loop flags low-confidence classifications in the UI. Sessions are stateful and resumable with up to 140 concurrent input stems, content-addressed caching, semaphore-bounded parallel ingestion and separate job queues per workload. Verified by a regression suite of 1,200+ tests.",
      tech: ["Agno", "LiteLLM", "AWS Bedrock", "RAG", "Deterministic DSP", "Python"],
      year: "2026",
    },
    {
      title: "Magic Search",
      tagline: "AI music discovery that handles both 'sounds like X' and 'the track named X'.",
      description: "AI-powered music discovery, built and shipped as CTO. Conventional semantic search handled conceptual queries well but failed on navigational and proper-noun searches, when a user knew exactly which track or artist they wanted. The solution is hybrid retrieval combining CLAP audio embeddings and MiniLM text embeddings, with intent-aware routing that separates exploratory queries from precise ones. LangGraph orchestrates it, with a LangChain-based sub-agent that gathers and prepares context for the main LLM-orchestrated pipeline. Users can search by a reference track, not just text tags; audio-based search was not common in the music industry, and producers, music engineers and sound engineers now use it. Result: 35%+ of navigational and proper-noun searches recovered at about 150ms median latency, contributing to the platform's 2.5x GMV growth.",
      tech: ["CLAP", "MiniLM", "LangGraph", "LangChain", "Intent routing"],
      year: "2026",
    },
    {
      title: "Ads & Ranking System",
      tagline: "Performance advertising and sponsored discovery, built from scratch and owned end to end.",
      description: "Performance advertising and sponsored-discovery backend, built from scratch as Founding Engineer. Scope: event ingestion, a reranker model, campaign delivery, targeting, funnel analytics and seller-facing reporting. Ranking is personalized from user behavior, mainly past plays, with a reranker model re-scoring candidates per user. Cloud-native on AWS with a queue handling the event flow. Scale: 100K+ ad and behavioral events a day; campaigns grew from 200-300 a day to roughly 1K-2K a day; over ₹50 lakh in ad credits sold. These ad figures are newer than his resume, which still lists 200-300 campaigns a day.",
      tech: ["AWS", "Queues", "Reranker model", "Event ingestion", "Funnel analytics"],
      year: "2025",
    },
    {
      title: "AI Music Detection Engine",
      tagline: "A two-tier system that screens uploads for AI-generated music.",
      description: "Two-tier content-integrity system screening uploaded tracks for AI-generated content. Tier 1: DSP features with XGBoost on spectral, temporal and harmonic signals. Tier 2: a CNN-Transformer on Mel-spectrograms for deeper verification. Screens 10K+ tracks; validated on 2,000+ labeled tracks. The first XGBoost-based model overfit to its training data; switching to a transformer with self-attention on Mel-spectrograms captured long-range temporal and harmonic patterns that handcrafted features miss. Related: a copyright-compliance and AI music detection pipeline in the upload flow, and the Sonic Feature Engine ('ears for LLMs'), an audio-perception-layer project.",
      tech: ["XGBoost", "CNN-Transformer", "Mel-spectrograms", "DSP"],
      year: "2026",
    },
    {
      title: "Stem Ingestion & Encrypted HLS Streaming",
      tagline: "Secure media infrastructure from upload to adaptive playback.",
      description: "Stem ingestion plus encrypted HLS media infrastructure, so audio streams without exposing source files. About 300 daily uploaders, 50K+ beat uploads, over 99.9% processing success, and 10K+ daily plays served through secure adaptive streaming.",
      tech: ["HLS", "AWS", "Node.js", "S3", "Encryption"],
      year: "2025",
    },
    {
      title: "Nimbus - Distributed AI Coding-Agent Cloud",
      tagline: "Sandboxed AI coding agents on Firecracker microVMs, with persistent memory and full tracing.",
      description: "A personal project. A multi-agent coding platform that provisions Firecracker microVMs with GitHub App-scoped repo access. Sandboxes boot in about 125ms; load-tested to 50+ concurrent microVMs on a single multi-core host. A persistent memory engine (Qdrant vector retrieval, hierarchical summarization and a structured fact graph) was validated on synthetic 1M+ token sessions at under 200ms p95 recall, cutting prompt-token usage about 45% against a naive full-history baseline. Observability with Langfuse and OpenTelemetry GenAI semantic conventions gives 100% reasoning and tool-call tracing; a self-authored regression suite catches about 80% of injected regressions; infra-layer fault-injection testing cut mean time to detect from about 5 minutes to under 90 seconds and sustained about 98% job completion across 1,000+ synthetic jobs in multi-hour soak tests. Uses LangGraph and LangChain for orchestration.",
      tech: ["Python", "Go", "Kubernetes", "Firecracker", "Langfuse", "Qdrant", "OpenTelemetry", "Kafka"],
      year: "2025",
    },
    {
      title: "Conversational Portfolio",
      tagline: "This very experience you're interacting with right now.",
      description: "A portfolio reimagined as a dialogue. Instead of scrolling through static sections, visitors explore the story through conversation powered by a personal AI assistant with strict context boundaries. Built with Next.js, Framer Motion, and OpenAI API.",
      tech: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS", "OpenAI API"],
      year: "2026",
    },
  ],

  achievements: [
    "Grew Beat22's platform GMV 2.5x as CTO by aligning the roadmap across discovery, catalog, KYC, streaming, analytics and platform security",
    "Leads a 10-person Engineering & MarTech team",
    "Magic Search recovered 35%+ of navigational and proper-noun searches at about 150ms median latency",
    "AI content-integrity engine screened 10K+ tracks, validated on 2,000+ labeled tracks",
    "Ads system processes 100K+ events a day and has grown from 200-300 to roughly 1K-2K campaigns a day, with over ₹50 lakh in ad credits sold",
    "Media infrastructure at about 300 daily uploaders, 50K+ beat uploads, over 99.9% processing success and 10K+ daily plays",
    "Beat22 Studios: 140 concurrent stems per session, 1,200+ regression tests",
    "Nimbus: 125ms microVM boot, 50+ concurrent microVMs, under 200ms p95 memory recall, about 45% fewer prompt tokens",
    "IndiaP2P: 10+ independently deployable services, build time cut about 70%, CloudWatch costs cut about 40%",
    "Built and operated platforms processing 1M+ production events a month",
    "Other work: built a Frappe/ERPNext Sales Warehouse App for Vidira-Innovations, self-hosted on a Hostinger KVM VPS",
  ],

  interests: [
    "Agentic Systems",
    "Search & Retrieval",
    "Audio & Music Technology",
    "Distributed Systems",
    "Cloud-Native Architecture",
    "Observability & Reliability",
    "AI Infrastructure",
    "System Design",
    "Competitive Programming",
  ],

  workStyle: "I own problems end to end - from architecture to deployment to monitoring. I work best in high-autonomy environments where I can prototype fast, instrument everything, and iterate with production data. I value async communication, deep focus blocks, and teams that trust engineers to make decisions.",

  personality: "Obsessively systematic. I build with the assumption that every system will break and design accordingly. I care about infrastructure as much as the product layer. I translate complex technical concepts into clear insights for any audience.",

  values: [
    "Ownership over delegation",
    "Reliability over hype",
    "Clarity over complexity",
    "Ship fast, instrument everything",
  ],

  contact: {
    email: "shivang4857@gmail.com",
    github: "https://github.com/shivang4857",
    linkedin: "https://www.linkedin.com/in/shivang4857/",
    twitter: "https://x.com/shivang_4857",
  },

  faqs: [
    {
      question: "What kind of work are you looking for?",
      answer: "I'm looking for roles where I can own systems end to end: AI and agent engineering, backend and platform engineering, forward-deployed engineering, and cloud or DevOps. I'm based in Chandigarh, targeting Bangalore-area startups, and open to relocating.",
    },
    {
      question: "Are you open to freelance or contract work?",
      answer: "I'm open to select opportunities, particularly in backend engineering, cloud infrastructure, AI systems and platform architecture.",
    },
    {
      question: "What's your preferred tech stack?",
      answer: "Python and TypeScript/Node.js day to day, Go for performance-sensitive work, and C++ for competitive programming. AWS for infrastructure, Docker and Kubernetes for orchestration, and OpenTelemetry, Prometheus and Grafana for observability. For AI systems: LangGraph, LangChain, Agno, LiteLLM on AWS Bedrock, and Qdrant for vector search.",
    },
    {
      question: "What makes you different?",
      answer: "I have built and run production systems from scratch as a founding engineer and then as CTO: not just features, but search, ads, streaming and audio AI. I pair agentic AI with deterministic guardrails, instrument everything from day one, and own the path from architecture to deployment to scale.",
    },
    {
      question: "What is Beat22?",
      answer: "Beat22 is a music beats marketplace for producers and artists in India. I joined as a founding engineer in July 2025 and became CTO in January 2026, leading a 10-person Engineering & MarTech team.",
    },
    {
      question: "What are you proudest of building?",
      answer: "Beat22 Studios: a production multi-agent AI audio studio for mixing, mastering and vocal cleaning. The agents make the creative calls, but a deterministic engine owns correctness, so no agent output reaches the user unchecked. It has deterministic QA gates, LLM cost governance, a citation-provenance RAG system and a 1,200+ test regression suite.",
    },
    {
      question: "How does Magic Search work?",
      answer: "It combines CLAP audio embeddings with MiniLM text embeddings and routes by intent, separating exploratory queries like 'sounds like X' from precise ones like 'the track named X'. LangGraph orchestrates it. It recovered 35%+ of navigational and proper-noun searches that plain semantic retrieval missed, at about 150ms median latency, and users can search by a reference track too.",
    },
  ],
};

export function getPortfolioContext(): PortfolioContext {
  return portfolio;
}

export function serializeContext(ctx: PortfolioContext): string {
  const sections: string[] = [];

  sections.push(`NAME: ${ctx.name}`);
  sections.push(`HEADLINE: ${ctx.headline}`);
  sections.push(`LOCATION: ${ctx.location}`);
  sections.push(`\nABOUT:\n${ctx.about}`);

  sections.push(`\nSKILLS:`);
  for (const [category, skills] of Object.entries(ctx.skills)) {
    sections.push(`  ${category}: ${skills.join(', ')}`);
  }

  sections.push(`\nEXPERIENCE:`);
  for (const exp of ctx.experience) {
    sections.push(`  ${exp.role} at ${exp.company} (${exp.period})`);
    sections.push(`  ${exp.description}`);
    sections.push(`  Achievements: ${exp.achievements.join('; ')}`);
    sections.push(`  Tools: ${exp.tools.join(', ')}`);
    sections.push('');
  }

  sections.push(`EDUCATION:`);
  for (const edu of ctx.education) {
    sections.push(`  ${edu.degree}, ${edu.institution} (${edu.period})`);
    sections.push(`  ${edu.description}`);
    sections.push(`  Key areas: ${edu.highlights.join(', ')}`);
  }

  sections.push(`\nPROJECTS:`);
  for (const proj of ctx.projects) {
    sections.push(`  ${proj.title} (${proj.year}) - ${proj.tagline}`);
    sections.push(`  ${proj.description}`);
    sections.push(`  Tech: ${proj.tech.join(', ')}`);
    sections.push('');
  }

  sections.push(`ACHIEVEMENTS: ${ctx.achievements.join('; ')}`);
  sections.push(`\nINTERESTS: ${ctx.interests.join(', ')}`);
  sections.push(`\nWORK STYLE: ${ctx.workStyle}`);
  sections.push(`\nPERSONALITY: ${ctx.personality}`);
  sections.push(`\nVALUES: ${ctx.values.join('; ')}`);

  sections.push(`\nCONTACT:`);
  sections.push(`  Email: ${ctx.contact.email}`);
  sections.push(`  GitHub: ${ctx.contact.github}`);
  sections.push(`  LinkedIn: ${ctx.contact.linkedin}`);
  if (ctx.contact.twitter) sections.push(`  Twitter: ${ctx.contact.twitter}`);

  sections.push(`\nFREQUENTLY ASKED QUESTIONS:`);
  for (const faq of ctx.faqs) {
    sections.push(`  Q: ${faq.question}`);
    sections.push(`  A: ${faq.answer}`);
    sections.push('');
  }

  return sections.join('\n');
}
