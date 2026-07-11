export const assetBase = "/";

export const profile = {
  name: "Chidananda Reddy Jonnala",
  shortName: "Chidananda Reddy",
  location: "Guntur, Andhra Pradesh",
  phone: "+91 9885228387",
  email: "chidanandareddyjonnala@gmail.com",
  linkedin: "https://www.linkedin.com/in/chidananda-reddy-jonnala/",
  github: "https://github.com/Chidanandareddyj",
  portfolio: "https://bytelearn17.vercel.app/",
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

export type Project = {
  title: string;
  tags: string[];
  description: string;
  previewUrl?: string;
  /** Terminal-style card for CLI/npm packages (no live site). */
  preview?: "cli";
  live?: string;
  code?: string;
};

export const projects: Project[] = [
  
  {
    title: "Byte Learn",
    tags: ["Next.js", "Tailwind CSS", "Python", "Prisma", "Supabase", "LLM APIs"],
    description:
      "AI-powered educational video generation platform that turns text prompts into narrated learning videos with LLM-generated scripts, TTS narration, and automated animation workflows.",
    previewUrl: "https://bytelearn17.vercel.app/",
    live: "https://bytelearn17.vercel.app/",
    code: "https://github.com/Chidanandareddyj/Byte_Learn_17",
  },
  {
    title: "Feature Review",
    tags: ["TypeScript", "CLI", "Cursor SDK", "Next.js", "npm"],
    description:
      "AI-powered route-level code review for Next.js apps. Maps each route into a reviewable feature, sends scoped context to the Cursor SDK, validates evidence, and writes structured findings.",
    preview: "cli",
    live: "https://www.npmjs.com/package/feature-review",
    code: "https://github.com/Chidanandareddyj/featurereview",
  },
  {
    title: "Simulated Decision",
    tags: ["Next.js", "Tailwind CSS",  "Census Data", "Decision Prediction", "Supabase"],
    description:
      "Simulate and predict decisions from census data",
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
    period: "Apr 2025 - Present",
    location: "Amaravati, Andhra Pradesh",
    bullets: [
      "Led redevelopment of the VIT-AP official website with customized UI/UX updates.",
      "Boosted user engagement by 30% through improved interface and experience updates.",
      "Used Strapi CMS to design and manage web-enabled systems for data collection across multiple content collections.",
      "Reduced data retrieval time by 40% and improved site responsiveness.",
    ],
    tech: ["React.js", "Next.js", "Strapi CMS", "UI/UX", "Content Collections", "Web Systems"],
  },
  {
    role: "Software Developer",
    company: "Sripto Pvt. Ltd",
    period: "Jun 2025 - Aug 2025",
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
  ["Languages", ["C/C++", "JavaScript", "TypeScript", "Python", "SQL"]],
  ["Frontend", ["React.js", "Next.js", "Tailwind CSS"]],
  ["Backend & APIs", ["Node.js", "Express.js", "Flask"]],
  ["Databases", ["PostgreSQL", "MongoDB", "Supabase", "Prisma"]],
  ["Tools & Platforms", ["Git", "GitHub", "AWS", "Docker", "Postman", "Vercel"]],
  ["AI-Assisted Development", ["Codex", "Cursor", "Claude Code",]],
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
  "Computer Science student at VIT-AP with a CGPA of 8.99 and expected graduation in June 2027.",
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
