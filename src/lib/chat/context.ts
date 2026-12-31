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
      title: "Nimbus - Distributed AI Coding-Agent Cloud",
      tagline: "Sandboxed AI coding agents on Firecracker microVMs, with persistent memory and full tracing.",
      description: "A multi-agent coding platform that provisions Firecracker microVMs with GitHub App-scoped repo access. Sandboxes boot in about 125ms and it was load-tested to 50+ concurrent microVMs on a single host. A persistent memory engine (Qdrant retrieval, hierarchical summarization, a structured fact graph) holds under 200ms p95 recall on synthetic 1M+ token sessions and cuts prompt tokens about 45% against a naive baseline. Langfuse and OpenTelemetry give 100% reasoning and tool-call tracing, and fault-injection testing cut mean time to detect from about 5 minutes to under 90 seconds.",
      tech: ["Python", "Go", "Kubernetes", "Firecracker", "Langfuse", "Qdrant", "OpenTelemetry", "Kafka"],
      year: "2025",
    },
    {
      title: "Crucible",
      tagline: "A 9-agent AI engine that tests a startup idea and returns a GO or NO-GO verdict.",
      description: "Runs a business idea through market, funding, social-demand, competitor, moat and investor-narrative agents on a LangGraph state graph, grounded in live Perplexity, Crunchbase, Reddit and YouTube signal, and ends with a PMF score out of 100. Code: github.com/shivang4857/Crucible--An-AI-research-agent-for-market-insights-trends-and-ideas.",
      tech: ["LangGraph", "Claude Sonnet", "FastAPI", "Streamlit", "Perplexity", "Crunchbase"],
      year: "2026",
    },
    {
      title: "N-Label Compliance Engine",
      tagline: "An autonomous AI compliance engine for packaging labels in India's FMCG sector.",
      description: "A RAG-based engine that automates packaging-label segregation, regulatory calculations and compliance workflows for packaging materials.",
      tech: ["RAG", "Autonomous AI", "Compliance workflows"],
      year: "2026",
    },
    {
      title: "Distributed Multivendor SaaS Platform",
      tagline: "Full-stack marketplace with microservices, observability, and real-time features.",
      description: "A multivendor SaaS platform with 3 roles (user, seller, admin), 10+ feature modules and 30+ secured API endpoints. Kafka-based activity tracking, Stripe seller onboarding, and observability with Prometheus, Grafana, OpenTelemetry, Loki and Jaeger.",
      tech: ["Nx Monorepo", "Kafka", "Node.js", "GraphQL", "Next.js", "Grafana", "Prometheus"],
      year: "2025",
    },
    {
      title: "Mystery Message",
      tagline: "Share a unique link, receive messages without revealing the sender's identity.",
      description: "An anonymous messaging platform in Next.js with NextAuth for the inbox, MongoDB storage, Zod validation and Resend for email.",
      tech: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "Zod", "Tailwind CSS", "shadcn/ui", "Resend"],
      year: "2025",
    },
    {
      title: "MeTube",
      tagline: "YouTube-inspired streaming platform built with React.",
      description: "A video streaming app exploring media delivery, component architecture and real-time UI patterns.",
      tech: ["React", "JavaScript", "APIs", "CSS"],
      year: "2024",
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
      question: "What are you building right now?",
      answer: "Beyond running engineering at Beat22, I am building Tonefold, an open-source, Rust-based listening engine for voice AI agents. It measures things like pauses, overlaps and silence in a call recording and hands the agent short, readable lines, running on the CPU with no audio uploaded. It is at tonefold.dev.",
    },
    {
      question: "Do you write?",
      answer: "Yes. I publish posts on dev.to (dev.to/shivang_4857), for example on guardrails and safe file editing for AI coding agents, and short notes on X at x.com/shivang_4857.",
    },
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
