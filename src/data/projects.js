export const projects = [
  {
    id: "nexus-ai",
    title: "Nexus AI — Autonomous Agentic Intelligence System",
    category: "AI Engine",
    description: "I engineered a production-ready, autonomous AI agent capable of reasoning, acting, and fetching real-time internet data with zero-latency caching and 100% uptime through intelligent fault tolerance.",
    tech: ["React", "FastAPI", "Python", "LangChain", "Gemini 3.5", "Llama 3"],
    problem: "Standard LLM API wrappers suffer from hallucinations, lack internet access, and crash during API rate limits.",
    solution: "Built a resilient backend with dual-LLM fallback (OpenRouter & Gemini), a semantic router for zero-cost caching, and an autonomous ReAct loop (Tavily) for real-time web research.",
    features: [
      "Semantic Routing & Zero-Cost Caching (0ms latency)",
      "Dual-LLM Fallback Mechanism (Fault Tolerance)",
      "Autonomous ReAct Agent Loop (Web Browsing)",
      "Prompt Engineering & Data Optimization",
      "Brand Identity Override Guardrails"
    ],
    github: null,
    githubLabel: "Private System",
    live: "",
    image: "/mockups/nexus_ai.jpg",
  },
  {
    id: "pracsmart",
    title: "PracSmart — Smart Medical Practice Software",
    category: "AI & Full-Stack",
    description: "Paper-based medical records converted into a digital, connected, and AI-assisted medical practice system.",
    tech: ["MERN Stack", "AI Integration"],
    problem: "Traditional paper-based medical records lead to inefficiencies and lack of analytical insights for doctors.",
    solution: "A complete digital workflow allowing patients to upload reports and generate QR codes, which doctors scan to instantly access medical history and AI-assisted clinical decision-support suggestions.",
    features: [
      "Patient QR code generation & report uploads",
      "Patient, Doctor, and Admin modules",
      "AI-assisted clinical insights",
      "AI medical decision-support chatbot",
      "Digital prescription management"
    ],
    github: null,  // Private / not yet published
    githubLabel: "Coming Soon",
    live: "",
    image: "/mockups/media_1786174736433.jpg",
  },
  {
    id: "pma-directory",
    title: "PMA Doctor Directory & Verification System",
    category: "Enterprise .NET",
    description: "An enterprise-grade directory and verification system for medical professionals across Pakistan.",
    tech: ["ASP.NET Core 10", "React 19", "TypeScript", "PostgreSQL", "EF Core", "JWT", "Clean Architecture", "Cloudinary", "Zustand"],
    problem: "Lack of a centralized, secure, and verifiable platform for doctors and hospitals.",
    solution: "Built a secure platform for doctor verification and PMDC enforcement with role-based workflows, secure document management, and a searchable hospital directory.",
    features: [
      "Role-based Admin panel and Doctor portal",
      "PMDC verification & enforcement workflow",
      "Secure document management",
      "Searchable hospital directory"
    ],
    github: "https://github.com/Naeem-kayani/Pakistan-Medical-Association",
    githubLabel: "View Code",
    live: "",
    image: "/mockups/media_1786174736367.jpg",
  },
  {
    id: "lab-management",
    title: "Diagnostic Testing Lab Management System",
    category: "MERN Stack",
    description: "A complete workflow solution for diagnostic labs bridging patients and lab staff.",
    tech: ["MERN Stack", "Vite", "Tailwind CSS", "JWT", "Framer Motion"],
    problem: "Manual lab test tracking is error-prone and delays results for patients.",
    solution: "Developed a comprehensive lab management system with role-based access for patients, lab staff, and administrators to streamline diagnostic testing workflows.",
    features: [
      "Role-based access for Patients, Lab Staff, and Administrators",
      "Diagnostic testing workflow management",
      "Secure JWT authentication",
      "Responsive lab operations dashboard"
    ],
    github: "https://github.com/Naeem-kayani/lab-management-system",
    githubLabel: "View Code",
    live: "https://Naeem-kayani.github.io/lab-management-system/",
    image: "/mockups/media_1786174736399.jpg",
  },
  {
    id: "customer-dashboard",
    title: "Customer Management Dashboard",
    category: "Python & React",
    description: "Enterprise analytics dashboard built with FastAPI and React.",
    tech: ["React", "FastAPI", "Python", "MongoDB", "Material UI", "Context API", "Recharts", "Pydantic"],
    problem: "Customer data was scattered and difficult to analyze efficiently.",
    solution: "Created a centralized enterprise UI backed by a FastAPI backend for authentication, CRUD operations, analytics, search, and CSV export.",
    features: [
      "Robust authentication flow",
      "Customer CRUD operations",
      "Real-time dashboard analytics",
      "Advanced search and CSV export"
    ],
    github: "https://github.com/Naeem-kayani/customer-management-dashboard",
    githubLabel: "View Code",
    live: "",
    image: "/mockups/media_1786174736464.jpg",
  }
];
