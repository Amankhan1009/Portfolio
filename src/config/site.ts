/**
 * Central site configuration.
 *
 * Every section (Hero, About, Contact, Footer, metadata, JSON-LD, etc.)
 * should read from this file instead of hardcoding personal details
 * inline. Update it here once and it propagates everywhere.
 */

export const siteConfig = {
  name: "Md Aman Alam",
  avatar: "/profile-photo.png",
  role: "AI Engineer",
  roles: ["AI Engineer", "Platform Engineer", "DevOps Engineer"],
  tagline: "Building Production AI Systems with Agentic AI, MLOps & Cloud.",
  bio: "Software Engineer at Capgemini and B.Tech Information Technology graduate specializing in Backend AI Engineering, LLM Evaluation, and Cloud Infrastructure. Experienced in building fault-tolerant FastAPI services, stateful LangGraph/MCP multi-agent workflows, OpenTelemetry observability pipelines, and automated CI/CD quality gates using Python, PostgreSQL, Redis, Docker, and AWS.",
  currentlyFocusedOn: "Agentic AI, LLM evaluation & cloud infrastructure",
  location: "Dhanbad, Jharkhand, India",
  url: "https://mdamanalam.vercel.app/",
  email: "amankhan34356@gmail.com",
  contactMessage:
    "Have a project, an idea, or an opportunity in mind? I’m always open to discussing AI engineering, backend systems, and DevOps.",
  availability:
    "Open to AI Engineering opportunities, freelance, and collaboration",
  links: {
    github: "https://github.com/Amankhan1009",
    linkedin: "https://www.linkedin.com/in/md-aman-alam-a04552289/",
    blog: "https://dev.to/amankhan1009",
    resume: "/Md%20Aman%20Alam%20Resume.pdf",
  },
  education: {
    degree: "B.Tech, Information Technology",
    institution: "Haldia Institute of Technology",
    graduationYear: "2026",
  },
  certifications: [
    {
      name: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
      date: "Nov 2026",
      credentialId: "5E9B409EFA6AD068",
      certificationNumber: "DCA47T-CC5BE5",
      url: "https://learn.microsoft.com/en-us/users/amanalammd-6407/credentials/certification/azure-fundamentals?tab=credentials-tab",
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["Python", "SQL", "Java"],
    },
    {
      category: "AI/ML & GenAI",
      items: [
        "Scikit-learn",
        "TensorFlow",
        "XGBoost",
        "LangChain",
        "LangGraph",
        "MCP",
        "Hugging Face",
        "LoRA",
        "GRPO",
        "LLMs",
        "RAG",
        "LLM-as-a-Judge Evaluation",
        "Guardrails",
        "Embeddings",
        "Vector Search",
        "Prompt Engineering",
        "Agentic AI",
      ],
    },
    {
      category: "Backend & Data",
      items: [
        "FastAPI",
        "Async SQLAlchemy",
        "Streamlit",
        "PostgreSQL",
        "Redis",
        "MongoDB",
        "SQL Server",
        "SQLite",
        "ChromaDB",
        "REST APIs",
      ],
    },
    {
      category: "Cloud & MLOps",
      items: [
        "AWS",
        "Microsoft Azure",
        "Docker",
        "Kubernetes",
        "Helm",
        "Terraform",
        "Model Deployment",
        "Model Serving",
        "CI/CD Pipelines",
      ],
    },
    {
      category: "DevOps & Engineering",
      items: [
        "Git",
        "GitHub Actions",
        "Jenkins",
        "Linux",
        "Pytest",
        "OpenTelemetry",
        "LangSmith",
        "Gitleaks",
        "Trivy",
        "Prometheus",
        "Grafana",
      ],
    },
  ],
  projects: [
    {
      name: "rlvr-micro — Empirical RLVR & GRPO Study",
      description:
        "Empirical study of GRPO, Dr. GRPO, SFT warmup, and spurious rewards on Qwen2.5-1.5B (LoRA, 1.182% trainable params) over a 4,300-row zero-leakage Countdown benchmark with a deterministic AST + Fraction verifier (12/12 tests). Shows SFT warmup is mandatory, lifts ID greedy pass@1 from 40.3% to 52.3% (+12.0 pp, p = 0.0041) with a pass@8 crossover, Dr. GRPO cuts OOD rule violations by 22.8%, and spurious rewards yield +0.0 pp — published as a Zenodo preprint with Hugging Face LoRA adapters.",
      tags: [
        "Python",
        "RLVR",
        "GRPO",
        "Dr. GRPO",
        "LoRA",
        "Qwen2.5",
        "Hugging Face",
        "Pytest",
        "Research",
      ],
      github: "https://github.com/Amankhan1009/rlvr-micro",
      paper: "https://doi.org/10.5281/zenodo.25612651",
      models: "https://huggingface.co/zoro1005/rlvr-micro-qwen2.5-1.5b",
    },
    {
      name: "RAGBench — Production LLM & RAG Evaluation Platform",
      description:
        "A two-tier automated LLM, RAG, and AI agent evaluation service built with FastAPI, Async SQLAlchemy, and Neon PostgreSQL (AES-256 BYOK encryption). Pairs sub-millisecond deterministic retrieval recall checks with structured LLM-as-a-Judge faithfulness scoring, persisting metrics against Git commit SHAs and enforcing GitHub Actions PR regression gates (±2%) backed by a 125-test Pytest suite.",
      tags: [
        "Python",
        "FastAPI",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "LangSmith",
        "Groq",
        "Docker",
        "SQLAlchemy",
        "CI/CD",
      ],
      github: "https://github.com/Amankhan1009/RAGBench",
      demo: "https://ragbench-frontend.onrender.com",
    },
    {
      name: "AegisAI — Enterprise AI Operations Platform",
      description:
        "A fault-tolerant FastAPI LLM inference gateway backed by PostgreSQL, Redis response caching, JWT/RBAC auth, idempotency keys, exponential backoff retries, and circuit breakers. Instrumented with OpenTelemetry traces, Prometheus metrics, audit logs, automated failure-injection tests, and a real-time Streamlit telemetry dashboard.",
      tags: [
        "Python",
        "FastAPI",
        "Groq",
        "PostgreSQL",
        "Redis",
        "Prometheus",
        "OpenTelemetry",
        "Docker",
        "GitHub Actions",
        "Streamlit",
      ],
      github: "https://github.com/Amankhan1009/aegis-ai",
      demo: "https://aman-aegis-ai.streamlit.app",
    },
    {
      name: "AI LinkedIn Daily Publisher — AI Engineering Digest",
      description:
        "An autonomous $0/month AI research, verification, visual generation, and LinkedIn publishing pipeline running 3×/week via GitHub Actions. Combines Tavily and arXiv discovery, Neon pgvector (768d) semantic deduplication, Gemini + Groq cross-model Critic with live HTTP verification, Cloudflare AI artwork / Pillow cards served via FastAPI, Buffer GraphQL publishing, Telegram alerts, and a Streamlit monitoring dashboard.",
      tags: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "pgvector",
        "Gemini",
        "Groq",
        "GitHub Actions",
        "Docker",
        "Streamlit",
        "CI/CD",
      ],
      github: "https://github.com/Amankhan1009/AI-LinkedIn-Daily-Publisher",
      demo: "https://ai-linkedin-daily-publisher.streamlit.app",
    },
    {
      name: "DeepCite",
      description:
        "An AI-powered research agent that performs structured multi-step web research, verifies sources, extracts evidence, fact-checks findings, and generates citation-backed reports with human-in-the-loop approval and research-quality evaluation.",
      tags: ["Python", "LangGraph", "MCP", "FastAPI", "PostgreSQL", "Tavily"],
      github: "https://github.com/Amankhan1009/Deepcite.git",
      demo: "https://deepcite.vercel.app",
    },
    {
      name: "SentinelDock — Drone Security Analyst Agent",
      description:
        "An autonomous docked-drone security and safety analyst that synchronizes telemetry with visual detections across 11 geofenced zones. Features cross-frame entity Re-ID, episodic memory, context-aware alerting (17 FP → 0 FP across the 48-frame suite), hybrid SQLite FTS5 BM25 + TF-IDF/trigram RRF search, grounded Q&A with clickable frame citations, thermal/aerial tactical map, live video upload, and optional Gemini VLM support.",
      tags: [
        "Python",
        "FastAPI",
        "Pydantic",
        "Agentic AI",
        "SQLite FTS5",
        "Hybrid Search",
        "Gemini VLM",
        "Docker",
        "Pytest",
      ],
      github: "https://github.com/Amankhan1009/sentineldock-drone-agent",
      demo: "https://sentineldock-drone-agent.onrender.com/",
    },
    {
      name: "Daily Hadith AI Agent — Autonomous Canonical Verification Engine",
      description:
        "A production autonomous agentic broadcast system engineered with LangGraph for canonical text integrity and zero-hallucination verification. Features Guardrails AI, strict calendar-day delivery idempotency, Groq LLM contextual reflection synthesis, automated multi-channel Telegram dispatch, and resilient GitHub Actions cloud orchestration backed by 106 automated tests.",
      tags: [
        "Python",
        "LangGraph",
        "FastAPI",
        "Groq",
        "Guardrails AI",
        "PostgreSQL",
        "SQLAlchemy",
        "Docker",
        "Telegram Bot API",
        "GitHub Actions",
      ],
      github: "https://github.com/Amankhan1009/daily-hadith-ai-agent",
      demo: "https://daily-hadith-ai-agent-46ie.onrender.com",
    },
    {
      name: "Guardrail Gateway — LLM Safety & AI Gateway",
      description:
        "A decoupled AI guardrail and LLM gateway combining NVIDIA NeMo Guardrails (Colang safety flows, PII & prompt-injection DLP scanners) with Portkey AI Gateway virtual keys and Groq inference. Enforces FastAPI SRE policies with sliding-window rate limiting and 15s timeouts, paired with a Streamlit console and 11 offline unit and integration tests.",
      tags: [
        "Python",
        "FastAPI",
        "NeMo Guardrails",
        "Portkey",
        "Groq",
        "AI Safety",
        "Pydantic",
        "Streamlit",
        "Pytest",
      ],
      github: "https://github.com/Amankhan1009/guardrail-gateway",
      demo: "https://guardrail-gateway-ai.streamlit.app",
    },
    {
      name: "Customer Support AI Agent",
      description:
        "A stateful Agentic AI customer-support system built with LangGraph featuring hybrid intent routing, specialized subgraphs, human-in-the-loop workflows, JWT authentication, and PostgreSQL checkpoint persistence across FastAPI, Streamlit, and Docker.",
      tags: [
        "Python",
        "LangGraph",
        "FastAPI",
        "PostgreSQL",
        "JWT",
        "Groq",
        "Docker",
        "Streamlit",
      ],
      github: "https://github.com/Amankhan1009/customer-support-agent",
      demo: "https://customer-support-agent-frontend.onrender.com/",
    },
    {
      name: "DevOps AI Copilot",
      description:
        "A multi-agent DevOps AI assistant that analyzes GitHub repositories using specialized LangGraph agents for code review, security scanning, infrastructure analysis, testing evaluation, and automated engineering reports.",
      tags: [
        "Python",
        "LangGraph",
        "FastAPI",
        "Groq",
        "PostgreSQL",
        "Docker",
        "Streamlit",
      ],
      github: "https://github.com/Amankhan1009/devops-ai-copilot",
      demo: "https://aman-devops-ai-copilot.streamlit.app/",
    },
    {
      name: "Postgres MCP Server",
      description:
        "Production-grade AI database assistant for PostgreSQL with schema introspection, injection-hardened SQL execution, and Groq-powered SQL generation, explanation, optimization, and business insights.",
      tags: ["Python", "FastMCP", "SQLAlchemy", "Groq", "Neon PostgreSQL"],
      github: "https://github.com/Amankhan1009/postgres-mcp-server.git",
      docker:
        "https://hub.docker.com/repository/docker/amankhan1009/postgres-mcp-server",
    },
    {
      name: "DevSecOps CI/CD Pipeline",
      description:
        "An end-to-end DevSecOps CI/CD pipeline integrating secret scanning (Gitleaks), container vulnerability scanning (Trivy), IaC scanning (Checkov), secrets management (HashiCorp Vault), Docker builds, Terraform provisioning, and multi-environment deployment to AWS EC2.",
      tags: [
        "GitHub Actions",
        "Terraform",
        "Docker",
        "AWS",
        "Trivy",
        "Gitleaks",
        "Checkov",
        "Vault",
      ],
      github: "https://github.com/Amankhan1009/devsecops-project",
    },
  ],
  experience: [
    {
      company: "Capgemini",
      role: "Software Engineer",
      dates: "Aug 2026 – Present",
      bullets: [
        "Contribute to internal Cloud & Backend Engineering initiatives, building containerized Python backend services with Docker and standardizing DevOps build, configuration, and deployment workflows.",
      ],
    },
    {
      company: "Capgemini",
      role: "Cloud & DevOps Trainee (Left Shift Program)",
      dates: "Jan 2026 – May 2026",
      bullets: [
        "Provisioned reproducible AWS infrastructure using Terraform and CloudFormation, configuring isolated VPCs, EC2 compute, routing, and least-privilege Security Groups.",
        "Automated multi-stage CI/CD pipelines across GitHub Actions, Jenkins, Docker, Kubernetes (EKS/Minikube), and Helm, backed by Prometheus and Grafana telemetry.",
        "Built an automated DevSecOps pipeline integrating Gitleaks secret detection, Trivy container scanning, and IaC security validation across Dev, Staging, and Production environments.",
      ],
    },
    {
      company: "Dataspace Academy",
      role: "Machine Learning & Cloud Intern",
      dates: "Jan 2025 – Mar 2025",
      bullets: [
        "Built and benchmarked supervised ML pipelines in Python and Scikit-learn, automating feature engineering, cross-validation, and containerized cloud model deployment.",
      ],
    },
  ],
  writing: [
    {
      title: "Where Do Tiny-Model RLVR Gains Really Come From?",
      type: "Preprint",
      platform: "Zenodo",
      date: "Dec 2026",
      url: "https://doi.org/10.5281/zenodo.25612651",
    },
    {
      title:
        "How I Built an Autonomous AI LinkedIn Publisher at $0/Month (With Cross-Model Fact-Checking & Docker CI)",
      type: "Article",
      platform: "DEV.to",
      date: "Dec 2026",
      url: "https://dev.to/amankhan1009/how-i-built-an-autonomous-ai-linkedin-publisher-at-0month-with-cross-model-fact-checking--4027",
    },
    {
      title:
        "Why I Stopped Manually Testing My RAG Pipeline (And Built a CI Gate Instead)",
      type: "Article",
      platform: "DEV.to",
      date: "Dec 2026",
      url: "https://dev.to/amankhan1009/why-i-stopped-manually-testing-my-rag-pipeline-and-built-a-ci-gate-instead-2id0",
    },
  ],
  nav: [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Writing", href: "#writing" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
