export const assetBase = "/";

export const profile = {
  name: "Chidananda Reddy Jonnala",
  shortName: "Chidananda Reddy",
  location: "Guntur, Andhra Pradesh",
  phone: "+91 9885228387",
  email: "chidanandareddyjonnala@gmail.com",
  linkedin: "https://www.linkedin.com/in/chidananda-reddy-jonnala/",
  github: "https://github.com/Chidanandareddyj",
  portfolio: "https://www.chidanandareddy.tech/",
  resume: "/Chidananda_Reddy_Resume.pdf",
};

export type PathCardData = {
  number: string;
  label: string;
  href: string;
  asButton?: boolean;
  badge?: string;
};

export const pathCards: PathCardData[] = [
  { number: "01", label: "The Life", href: "#quest-log", asButton: true },
  { number: "02", label: "The Work", href: "#featured-builds" },
];

export type CliLine = {
  command: string;
  output?: string;
};

export type Project = {
  title: string;
  tags: string[];
  description: string;
  previewUrl?: string;
  /** Terminal-style card for CLI/npm packages (no live site). */
  preview?: "cli";
  cli?: {
    bin: string;
    lines: CliLine[];
    footer: string;
  };
  live?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    title: "Byte Learn",
    tags: ["Next.js", "FastAPI", "Docker", "Manim", "Prisma", "Supabase"],
    description:
      "Turns a text prompt into a chalkboard-style narrated lesson. FastAPI and Docker run the Manim animation pipeline, and lessons can be narrated in nine Indian languages.",
    previewUrl: "https://bytelearn17.vercel.app/",
    live: "https://bytelearn17.vercel.app/",
    code: "https://github.com/Chidanandareddyj/Byte_Learn_17",
  },
  {
    title: "OptionPilot",
    tags: ["Next.js", "TypeScript", "Prisma", "Neon", "Upstox"],
    description:
      "Options strategy engine for NSE and BSE F&O. It prices 12 multi-leg strategies on live Upstox option chains, then shows payoff, max profit and loss, and breakeven.",
    previewUrl: "https://www.optionpilot.tech/",
    live: "https://www.optionpilot.tech/",
    code: "https://github.com/Chidanandareddyj/OptionPilot",
  },
  {
    title: "Feature Review",
    tags: ["TypeScript", "CLI", "Cursor SDK", "Next.js", "npm"],
    description:
      "AI-powered route-level code review for Next.js apps. Maps each route into a reviewable feature, sends scoped context to the Cursor SDK, validates evidence, and writes structured findings.",
    preview: "cli",
    cli: {
      bin: "feature-review",
      lines: [
        { command: "npm i -g feature-review" },
        { command: "feature-review map", output: "discovered 12 routes as features" },
        {
          command: "feature-review review --limit 3",
          output: "reviewed · findings validated · report written",
        },
      ],
      footer: "npm package · Cursor SDK · Next.js",
    },
    live: "https://www.npmjs.com/package/feature-review",
    code: "https://github.com/Chidanandareddyj/featurereview",
  },
  {
    title: "codehand",
    tags: ["TypeScript", "MCP", "CLI", "npm"],
    description:
      "Lets an AI bot hand coding work to a local coding agent on the same computer, via MCP or CLI. Works with OpenCode, Claude Code, Codex, and Antigravity.",
    preview: "cli",
    cli: {
      bin: "codehand",
      lines: [
        { command: "npx -y codehand" },
        { command: "npx -y codehand agents --json" },
        {
          command:
            'npx -y codehand start --repo ./app --prompt "..." --delegate opencode --json',
        },
      ],
      footer: "npm package · MCP · OpenCode",
    },
    live: "https://www.npmjs.com/package/codehand",
    code: "https://github.com/Chidanandareddyj/codehand",
  },
  {
    title: "Simulated Decision",
    tags: ["Next.js", "LangChain", "LangGraph", "Prisma", "PostgreSQL"],
    description:
      "Delhi Census Twin: a Census 2011 synthetic population for NCT Delhi, with LangChain and LangGraph used to run archetype-clustered decision polls.",
    previewUrl: "https://simulatedecision.vercel.app/",
    live: "https://simulatedecision.vercel.app/",
    code: "https://github.com/Chidanandareddyj/simulatedecision",
  },
  {
    title: "API Deck",
    tags: ["Next.js", "Tailwind CSS", "API Documentation", "API Mocking", "Supabase"],
    description:
      "Describe your API data in plain English and get instant mock REST endpoints",
    previewUrl: "https://apideckk.vercel.app/",
    live: "https://apideckk.vercel.app/",
    code: "https://github.com/Chidanandareddyj/apideck",
  },
  {
    title: "Careers Portal",
    tags: ["Next.js", "React", "PostgreSQL", "Prisma", "Supabase", "RBAC"],
    description:
      "Full-stack university careers portal with HR administration, role-based access controls, OTP verification, Supabase-backed authentication, and streamlined candidate application workflows.",
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    role: "Full Stack Developer Intern",
    company: "VIT-AP",
    period: "Apr 2025 - June 2026",
    location: "Amaravati, Andhra Pradesh",
    bullets: [
      "Led redevelopment of the VIT-AP official website, raising page engagement by 30% and key-action conversions by 18%, and cutting the bounce rate by 12%.",
      "Deployed Strapi CMS on AWS EC2 with RDS PostgreSQL, S3 media storage, and IAM roles.",
      "Standardized Strapi content collections, cutting content retrieval time by 40% and improving site responsiveness by 25%, with 99.9% uptime during content publish.",
    ],
    tech: ["React.js", "Next.js", "Strapi CMS", "AWS", "PostgreSQL"],
  },
  {
    role: "Software Developer",
    company: "Sripto Pvt. Ltd",
    period: "Jun 2025 - Nov 2025",
    location: "Remote",
    bullets: [
      "Designed and integrated comprehensive avatar workflows within the APIs module, including dataset selection, log viewing, and testing interfaces.",
      "Improved onboarding for new integrations by 40% through cleaner avatar workflow interfaces and API module integration.",
      "Standardized HTTP communication protocols with a cookie-aware API client supporting multiple request methods.",
      "Reduced API error rates by 25% while streamlining IAM user management data flows.",
    ],
    tech: ["APIs", "HTTP", "Cookie-aware Clients", "IAM", "Testing Interfaces", "Workflow Design"],
  },
];

export type SkillGroup = [string, string[]];

export const skillGroups: SkillGroup[] = [
  ["Languages", ["C/C++", "Java", "JavaScript", "TypeScript", "Python", "SQL"]],
  ["Frontend", ["React.js", "Next.js", "Tailwind CSS"]],
  ["Backend & APIs", ["Node.js", "Express.js", "FastAPI", "Spring Boot"]],
  ["Databases", ["PostgreSQL", "MongoDB", "Supabase", "Prisma", "Neon"]],
  ["Tools & Platforms", ["Git", "GitHub", "AWS", "Docker", "Postman", "Vercel"]],
  ["AI", ["LangChain", "LangGraph"]],
  ["AI-Assisted Development", ["Codex", "Cursor", "Claude Code"]],
];

export type Repository = [string, string, string, string];

export const repositories: Repository[] = [
  [
    "Byte Learn",
    "AI-powered platform that generates educational videos from prompts using LLM scripts, TTS narration, and animation workflows.",
    "https://github.com/Chidanandareddyj/Byte_Learn_17",
    "",
  ],
  [
    "Feature Review",
    "AI-powered route-level code review CLI for Next.js — map routes, review with Cursor SDK, validate evidence, report findings.",
    "https://github.com/Chidanandareddyj/featurereview",
    "",
  ],
  [
    "Careers Portal",
    "University careers portal with RBAC, OTP verification, HR administration, and Supabase-backed data workflows.",
    profile.github,
    "",
  ],
];

export const sideQuests = [
  "Computer Science student at VIT-AP.",
  "Builds and deploys full-stack applications from concept to production using React.js, Next.js, and Python.",
  "Uses AI tools throughout the development lifecycle to accelerate delivery, debug faster, and improve code quality.",
];

export const rewards = [
  "AWS Cloud Practitioner Essentials - AWS Skill Builder, September 2025.",
  "Bachelor of Technology in Computer Science - Vellore Institute of Technology, AP.",
  "Maintains a CGPA of 8.99 while building production-ready web and AI-powered applications.",
];

export type ContactLink = [string, string, string];

export const contactLinks: ContactLink[] = [
  ["Email", profile.email, `mailto:${profile.email}`],
  ["Phone", profile.phone, `tel:${profile.phone.replace(/\s/g, "")}`],
  ["GitHub", "@Chidanandareddyj", profile.github],
  ["LinkedIn", "/in/chidananda-reddy-jonnala", profile.linkedin],
];

export const footerLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
];
