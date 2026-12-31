export const personalData = {
  name: "Shivang Dwivedi",
  fullName: "Shivang Dwivedi",
  title: "CTO & Founding Engineer @ Beat22",
  tagline: "Turning ambiguous product problems into production-grade systems: search, ads, streaming and audio AI.",
  location: "Chandigarh, India",
  email: "shivang4857@gmail.com",
  phone: "8319096593",

  about: {
    short: "Engineering builder and technical owner. I turn ambiguous product and infrastructure problems into production-grade systems, and I lead the ten engineers who keep them running.",
    long: `I build production systems that don't fall apart when real users show up. At Beat22, a music beats marketplace for producers and artists in India, I joined as a founding engineer and now lead Engineering and MarTech as CTO, with a team of ten.

My work spans agentic workflows, retrieval and intelligent search, performance advertising, secure media streaming and audio AI, all on distributed cloud infrastructure. I have built and operated platforms processing 1M+ production events a month across fintech, AI coding-agent tooling and music technology.

I own the whole path: architecture, implementation, deployment and scale, with an emphasis on reliability, security and measurable outcomes. If it pages me at 3AM, I consider that a design bug.

I work directly with the people who use what we build: producers, music engineers and sound engineers. I optimize for reliability over hype, clarity over complexity, and ownership over delegation.`,
    philosophy: "Technology should solve real-world challenges without unnecessary complexity. The best systems are the ones you never have to think about because they just work - reliably, at scale, every time.",
    process: "I start with architecture, prototype fast, instrument everything, and iterate with production data. Every system I build has monitoring, logging, and observability from day one."
  },

  education: [
    {
      institution: "Chandigarh College of Engineering & Technology (Degree Wing), Panjab University",
      degree: "Bachelor of Engineering in Electronics and Communication",
      period: "2021 - 2025",
      description: "Focused on core engineering fundamentals while self-directing deep into software engineering, distributed systems, and cloud infrastructure. Competitive programming in C++ (roughly 300-400 LeetCode problems) and a habit of keeping system-design notes in an Obsidian vault.",
      highlights: ["Data Structures & Algorithms", "Operating Systems", "OOPs", "DBMS", "Machine Learning", "Competitive Programming (C++)"]
    }
  ],

  skills: {
    "Languages": ["Python", "TypeScript", "Node.js", "Go", "C++"],
    "AI & Agentic Systems": ["Multi-agent orchestration", "MCP", "Context engineering", "RAG & vector search", "LangGraph", "LangChain", "Agno", "LiteLLM", "AWS Bedrock", "LLM cost governance", "Deterministic guardrails", "Human-in-the-loop design"],
    "ML Systems": ["XGBoost", "Feature engineering", "Recommendation systems", "Reranker models", "CNN-Transformer (Mel-spectrograms)", "CLAP audio embeddings", "MiniLM text embeddings", "Model evaluation"],
    "Backend & Systems": ["Node.js", "Express", "FastAPI", "GraphQL", "gRPC", "Event-driven architecture", "WebSockets / SSE", "Kafka", "RabbitMQ"],
    "Cloud & DevOps": ["AWS (ECS, EKS, SAM, S3, ECR, EC2)", "Docker", "Kubernetes", "Firecracker microVMs", "Terraform", "Helm", "GitHub Actions", "Jenkins", "Nginx", "CloudFormation"],
    "Observability": ["OpenTelemetry (GenAI conventions)", "Langfuse", "Prometheus", "Grafana", "Regression suites", "Fault injection"],
    "Data": ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Qdrant (vector DB)"],
    "Frontend & Automation": ["Angular", "n8n"]
  },

  experience: [
    {
      role: "CTO",
      company: "Beat22",
      period: "Jan 2026 - Present",
      type: "current",
      description: "Technology and engineering lead at Beat22, a music beats marketplace for producers and artists in India. Leads a 10-person Engineering & MarTech team and owns the roadmap across discovery, catalog, KYC, streaming, analytics and platform security.",
      achievements: [
        "Grew platform GMV 2.5x by aligning the roadmap across discovery, catalog, KYC, streaming, analytics and platform security",
        "Created and scaled Magic Search, AI-powered music discovery (CLAP audio embeddings, MiniLM text embeddings, intent-aware retrieval) that recovered 35%+ of navigational and proper-noun searches missed by semantic retrieval, at about 150ms median latency",
        "Delivered a two-tier AI content-integrity engine screening 10K+ tracks: DSP features with XGBoost plus a CNN-Transformer on Mel-spectrograms, validated on 2,000+ labeled tracks",
        "Built Beat22 Studios, a production multi-agent AI audio studio (mixing, mastering, vocal cleaning) with deterministic QA gates, LLM cost governance and a versioned, citation-provenance RAG knowledge system",
        "Works directly with producers, music engineers and sound engineers as the product's users, and runs go-to-market automation on n8n"
      ],
      tools: ["LangGraph", "LangChain", "Agno", "LiteLLM", "AWS Bedrock", "XGBoost", "CLAP", "n8n"]
    },
    {
      role: "Founding Engineer",
      company: "Beat22",
      period: "Jul 2025 - Dec 2025",
      type: "previous",
      description: "Joined the founding team and built the platform's core systems: performance advertising, media infrastructure and play analytics.",
      achievements: [
        "Delivered a performance advertising and sponsored-discovery stack processing 100K+ ad and behavioral events a day, powering 200-300 seller campaigns a day. It has since scaled to roughly 1K-2K campaigns a day, with over ₹50 lakh in ad credits sold",
        "Built and scaled stem ingestion and encrypted HLS media infrastructure: about 300 daily uploaders, 50K+ beat uploads at over 99.9% processing success, and 10K+ daily plays served through secure adaptive streaming",
        "Built a real-time play-analytics pipeline that feeds a model giving users insights about their listening, and resolved a production deadlock incident in it by decoupling recording from analysis"
      ],
      tools: ["Node.js", "AWS ECS Fargate", "MongoDB", "S3", "HLS", "FastAPI"]
    },
    {
      role: "Cloud Infra & DevOps Intern",
      company: "IndiaP2P",
      period: "Jan 2025 - June 2025",
      type: "previous",
      description: "Cloud infrastructure and DevOps at a lending platform. Re-architected infrastructure for independent deployability and cut build time and cloud cost.",
      achievements: [
        "Re-architected the lending infrastructure into a nested serverless AWS setup, bypassing the 500-resource CloudFormation limit and enabling 10+ independently deployable services",
        "Automated and optimized Jenkins CI/CD and observability with OpenTelemetry and Grafana, cutting build and validation time about 70% (about 30s to under 10s) and CloudWatch costs about 40%",
        "Built serverless apps with AWS SAM, integrating MongoDB with advanced aggregation pipelines, and set a Jest-driven testing strategy for reliability"
      ],
      tools: ["AWS SAM", "CloudFormation", "Jenkins", "OpenTelemetry", "Grafana", "Loki", "Jest", "MongoDB"]
    },
    {
      role: "Web Developer Intern",
      company: "Onfinance",
      period: "March 2023 - Nov 2023",
      type: "previous",
      description: "Focused on frontend engineering - building scalable user interfaces, improving SEO, and optimizing performance at a fintech product company.",
      achievements: [
        "Built and deployed dynamic websites and applications with high user engagement",
        "Implemented SEO strategies to enhance web content across platforms",
        "Optimized site performance and user experience through testing and updates"
      ],
      tools: ["React", "JavaScript", "SEO", "Performance Optimization"]
    }
  ],

  projects: [
    {
      title: "Nimbus - Distributed AI Coding-Agent Cloud",
      tagline: "Sandboxed AI coding agents on Firecracker microVMs, with persistent memory and full tracing.",
      description: "A multi-agent coding platform that provisions Firecracker microVMs with GitHub App-scoped repo access. Sandboxes boot in about 125ms and it was load-tested to 50+ concurrent microVMs on a single host. A persistent memory engine (Qdrant retrieval, hierarchical summarization, a structured fact graph) holds under 200ms p95 recall on synthetic 1M+ token sessions and cuts prompt tokens about 45% against a naive baseline. Langfuse and OpenTelemetry give 100% reasoning and tool-call tracing, and fault-injection testing cut mean time to detect from about 5 minutes to under 90 seconds.",
      tech: ["Python", "Go", "Kubernetes", "Firecracker", "Langfuse", "Qdrant", "OpenTelemetry", "Kafka"],
      category: "AI / Infrastructure",
      year: "2025"
    },
    {
      title: "Crucible",
      tagline: "A 9-agent AI engine that tests a startup idea and returns a GO or NO-GO verdict.",
      description: "Puts a business idea through market research, funding signal, social demand, competitor discovery, moat analysis, moat destruction, moat building and an investor narrative, then scores product-market fit out of 100. Nine specialised agents run in parallel and in sequence on a LangGraph state graph, each grounded in live web, funding, Reddit and YouTube signal, and every claim ties back to a search citation.",
      tech: ["LangGraph", "Claude Sonnet", "FastAPI", "Streamlit", "Perplexity", "Crunchbase"],
      category: "AI / Agents",
      year: "2026",
      url: "https://github.com/shivang4857/Crucible--An-AI-research-agent-for-market-insights-trends-and-ideas"
    },
    {
      title: "N-Label Compliance Engine",
      tagline: "An autonomous AI compliance engine for packaging labels in India's FMCG sector.",
      description: "A RAG-based engine that automates packaging-label segregation, regulatory calculations and compliance workflows for packaging materials, so label checks that used to be manual run end to end.",
      tech: ["RAG", "Autonomous AI", "Compliance workflows"],
      category: "AI / Compliance",
      year: "2026"
    },
    {
      title: "Distributed Multivendor SaaS Platform",
      tagline: "Full-stack marketplace with microservices, observability, and real-time features.",
      description: "Architected an end-to-end multivendor SaaS platform with 3 roles (user/seller/admin), 10+ core feature modules (auth with OTP, seller onboarding, products, discounts, cart/wishlist, orders, coupons, notifications, chat, recommendations) and 30+ secured API endpoints. Implemented Kafka-based user activity tracking, Stripe onboarding for sellers, and full observability with Prometheus, Grafana, OpenTelemetry, Loki, and Jaeger across all microservices.",
      tech: ["Nx Monorepo", "Kafka", "Node.js", "GraphQL", "Next.js", "Grafana", "Prometheus"],
      category: "Backend / Platform",
      year: "2025"
    },
    {
      title: "Mystery Message",
      tagline: "Share a unique link, receive messages without revealing the sender's identity.",
      description: "An anonymous messaging platform built with Next.js where users share a unique link and receive messages without revealing the sender's identity. Features: anonymous messaging via shareable profile/message link, NextAuth for secure inbox management, messages stored in MongoDB, form validation with Zod, modern UI with Tailwind CSS + shadcn/ui, and Resend for email verification/notifications.",
      tech: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "Zod", "Tailwind CSS", "shadcn/ui", "Resend"],
      category: "Full-Stack",
      year: "2025",
      url: "https://mystery-message-anonymous-message-sending-platfrom.vercel.app"
    },
    {
      title: "MeTube",
      tagline: "YouTube-inspired streaming platform built with React.",
      description: "A video streaming application exploring media delivery, component architecture, and real-time UI patterns. Built as a React project.",
      tech: ["React", "JavaScript", "APIs", "CSS"],
      category: "Frontend",
      year: "2024"
    }
  ],

  // Edit this list to change the "Currently building" section. Keep entries short and true.
  building: [
    {
      title: "Tonefold",
      summary: "An open-source, Rust-based listening engine for voice AI agents. It measures pauses, overlaps and silence in a call and gives the agent short, readable lines. Runs on the CPU, audio is never uploaded.",
      tags: ["Rust", "Voice AI", "MCP", "WASM"],
      status: "Building in the open",
      href: "https://tonefold.dev"
    },
    {
      title: "Beat22 Studios",
      summary: "A multi-agent AI audio studio where agents decide and a deterministic engine is accountable.",
      tags: ["Multi-agent", "Audio DSP", "RAG"],
      status: "In production"
    }
  ] as { title: string; summary: string; tags: string[]; status: string; href?: string }[],

  // dev.to account used by the Writing section. Posts published there appear automatically.
  devto: "shivang_4857",


  // Long-form writing. Add an entry per post and the Writing section lists it automatically.
  // Example: { title: "Decoupling recording from analysis", url: "https://...", date: "2026-02-10", platform: "Blog", summary: "One line on what the post covers." }
  writing: [] as { title: string; url: string; date: string; platform: string; summary: string }[],

  contact: {
    email: "shivang4857@gmail.com",
    github: "https://github.com/shivang4857",
    linkedin: "https://www.linkedin.com/in/shivang4857/",
    twitter: "https://x.com/shivang_4857",
    phone: "8319096593"
  },

  meta: {
    interests: ["Agentic Systems", "Search & Retrieval", "Audio & Music Technology", "Distributed Systems", "Cloud-Native Architecture", "Observability & Reliability", "AI Infrastructure", "System Design", "Competitive Programming"],
    values: ["Ownership over delegation", "Reliability over hype", "Clarity over complexity", "Ship fast, instrument everything"],
    workStyle: "I own problems end to end - from architecture to deployment to monitoring. I work best in high-autonomy environments where I can prototype fast, instrument everything, and iterate with production data. I value async communication, deep focus blocks, and teams that trust engineers to make decisions.",
    personality: "Obsessively systematic. I build with the assumption that every system will break and design accordingly. I care about infrastructure as much as the product layer. I translate complex technical concepts into clear insights for any audience."
  }
};
