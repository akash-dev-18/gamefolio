/* ── Single source of truth: Akash Kumar's portfolio data (from resume) ── */

export const PROFILE = {
  name: "Akash Kumar",
  handle: "AKASH",
  role: "Backend Engineer",
  tagline:
    "Backend Engineer building production apps in Spring Boot & FastAPI. Strong in system design, async architecture, and secure API development.",
  phone: "+91-8789918110",
  email: "akashkumarofficialdev@gmail.com",
  github: "https://github.com/akash-dev-18/",
  githubLabel: "github.com/akash-dev-18",
  linkedin: "https://www.linkedin.com/in/akash-kumar-17576132b/",
  linkedinLabel: "in/akash-kumar",
  portfolio: "https://akakash.me",
  resume: "/AkashResume.pdf",
  education: "B.Tech CSE @ NIST University (2023–2027)",
  location: "Berhampur, Odisha, India",
};

export interface Project {
  title: string;
  description: string;
  tags: string[];
  year: string;
  accent: "neon" | "magenta" | "cyan" | "gold";
  reward: string;
  difficulty: number;
  github?: string;
  live?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "KEEPALIVE",
    description:
      "Production SaaS uptime monitor. Spring Boot 3 + Next.js, multi-endpoint tracking, SSL validation, Java Virtual Threads for high-concurrency checks, Resend alert workers, full GitHub Actions CI/CD to an Azure VPS.",
    tags: ["Spring Boot", "Next.js", "PostgreSQL", "Redis", "Docker"],
    year: "2025",
    accent: "neon",
    reward: "+600 XP",
    difficulty: 5,
    github: "https://github.com/akash-dev-18/Keep-alive",
    live: "https://keepalive.akakash.me/",
  },
  {
    title: "KNOWLEDGEBASE AI",
    description:
      "Multi-tenant SaaS: Spring Boot core API + FastAPI AI service with strict company-scoped isolation across 7 JPA entities, 4-tier RBAC over 14+ endpoints, and a RAG pipeline (LangChain + Qdrant, Gemini embeddings) with SSE streaming.",
    tags: ["Spring Boot", "FastAPI", "LangChain", "Qdrant", "Redis"],
    year: "2025",
    accent: "cyan",
    reward: "+550 XP",
    difficulty: 5,
    github: "https://github.com/akash-dev-18/Knowledge_base",
  },
  {
    title: "DISTRIBUTED C2 FRAMEWORK",
    description:
      "High-concurrency FastAPI backend with a Redis-backed persistent task queue for reliable command dispatch, plus a lightweight C agent using WinAPI + syscalls for low-level OS access. Same JWT + RBAC model as production work.",
    tags: ["C", "Python", "FastAPI", "Redis", "WinAPI"],
    year: "2024",
    accent: "magenta",
    reward: "+500 XP",
    difficulty: 4,
    github: "https://github.com/akash-dev-18/COMMAND-AND-CONTROL-EXTENDED",
  },
];

export interface SkillCart {
  title: string;
  subtitle: string;
  color: string;
  icon: string;
  skills: { name: string; level: number }[];
}

/** Technical skills, shown as a grid of skill panels with proficiency bars. */
export const SKILL_CARTS: SkillCart[] = [
  {
    title: "LANGUAGES",
    subtitle: "Core Arsenal",
    color: "#39ff9e",
    icon: "⌨",
    skills: [
      { name: "Java", level: 92 },
      { name: "Python", level: 88 },
      { name: "Rust", level: 72 },
      { name: "C", level: 78 },
      { name: "Bash", level: 80 },
    ],
  },
  {
    title: "BACKEND",
    subtitle: "Frameworks",
    color: "#36e2ff",
    icon: "⚙",
    skills: [
      { name: "Spring Boot", level: 93 },
      { name: "FastAPI", level: 88 },
      { name: "Hibernate", level: 85 },
      { name: "Spring Security", level: 84 },
    ],
  },
  {
    title: "DATABASES",
    subtitle: "Data Realms",
    color: "#ff3ea5",
    icon: "▤",
    skills: [
      { name: "PostgreSQL", level: 88 },
      { name: "MongoDB", level: 80 },
      { name: "Redis", level: 85 },
      { name: "Qdrant", level: 76 },
    ],
  },
  {
    title: "CLOUD / INFRA",
    subtitle: "Deploy Kit",
    color: "#ffd23f",
    icon: "☁",
    skills: [
      { name: "Docker", level: 86 },
      { name: "GitHub Actions", level: 84 },
      { name: "Linux", level: 88 },
      { name: "AWS", level: 74 },
      { name: "Git", level: 90 },
    ],
  },
  {
    title: "AI INTEGRATION",
    subtitle: "Spellbook",
    color: "#b15cff",
    icon: "✦",
    skills: [
      { name: "LangChain", level: 82 },
      { name: "RAG", level: 84 },
      { name: "LangGraph", level: 76 },
    ],
  },
  {
    title: "CONCEPTS",
    subtitle: "Lore",
    color: "#7dff5c",
    icon: "◈",
    skills: [
      { name: "System Design", level: 85 },
      { name: "Networking", level: 84 },
      { name: "Linux Admin", level: 82 },
      { name: "OWASP TOP 10", level: 80 },
    ],
  },
];

export interface Cert {
  name: string;
  issuer: string;
  blurb: string;
  url: string;
  image: string;
  color: "neon" | "cyan" | "gold" | "magenta";
}

/** Certifications — set `url` to the credential link and `image` to a file in /public/certs. */
export const CERTS: Cert[] = [
  {
    name: "Neo4j Certified Professional",
    issuer: "Neo4j",
    blurb: "Graph data modeling & Cypher mastery.",
    url: "https://graphacademy.neo4j.com/c/9fdcbf10-1826-4719-8e59-6576b1826464/",
    image: "/certs/neo4j.png",
    color: "cyan",
  },
  {
    name: "Junior Penetration Tester",
    issuer: "TryHackMe",
    blurb: "Practical pentesting & privilege escalation.",
    url: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-Z0OHUQM2XU.pdf",
    image: "/certs/thm-jr.png",
    color: "neon",
  },
  {
    name: "Cybersecurity 101",
    issuer: "TryHackMe",
    blurb: "Cyber defence & security principles.",
    url: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-YCTV1QNCNJ.pdf",
    image: "/certs/thm-101.png",
    color: "magenta",
  },
  {
    name: "Pre-Security",
    issuer: "TryHackMe",
    blurb: "Network fundamentals, Linux & web security.",
    url: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-XQMY0QRT3L.pdf",
    image: "/certs/thm-pre.png",
    color: "gold",
  },
  {
    name: "Networking Basics",
    issuer: "Cisco",
    blurb: "OSI model, IP addressing & subnetting.",
    url: "https://www.credly.com/badges/1f21c8a5-debf-4f94-a8ca-fd65b1ccf023",
    image: "/certs/cisco.png",
    color: "cyan",
  },
];

export interface TimelineZone {
  year: string;
  title: string;
  company: string;
  description: string;
  boss?: boolean;
}

export const TIMELINE: TimelineZone[] = [
  {
    year: "2023–27",
    title: "NIST UNIVERSITY",
    company: "B.Tech Computer Science & Engineering",
    description: "Berhampur, Odisha. Building the foundation in systems, networking & backend engineering.",
    boss: true,
  },
  {
    year: "Now",
    title: "PRESIDENT — CLUB EXCEL",
    company: "NIST University",
    description: "Organize university-level coding competitions & workshops; mentor juniors in backend dev & cybersecurity.",
  },
  {
    year: "2025",
    title: "SHIPPED KEEPALIVE",
    company: "Solo SaaS — Live in Production",
    description: "Designed & deployed a full uptime-monitoring platform from scratch at keepalive.akakash.me.",
  },
  {
    year: "2021–23",
    title: "A.M COLLEGE",
    company: "Higher Secondary (XII — Science)",
    description: "Gaya, Bihar. Where the journey into computing began.",
  },
];
