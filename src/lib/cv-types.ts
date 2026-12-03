export type ExperienceItem = {
  id: string;
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  bullets: string;
};

export type ProjectItem = {
  id: string;
  name: string;
  link: string;
  github: string;
  description: string;
  bullets: string;
};

export type EducationItem = {
  id: string;
  degree: string;
  school: string;
  location: string;
  year: string;
  details: string;
};

export type SectionKey =
  | "contact"
  | "summary"
  | "skills"
  | "experience"
  | "projects"
  | "education"
  | "certifications";

export const DEFAULT_SECTION_TITLES: Record<SectionKey, string> = {
  contact: "Contact",
  summary: "Summary",
  skills: "Skills",
  experience: "Experience",
  projects: "Projects",
  education: "Education",
  certifications: "Certifications",
};

export type CvData = {
  fullName: string;
  headline: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  portfolio: string;
  summary: string;
  languages: string;
  frontend: string;
  backend: string;
  data: string;
  cloud: string;
  practices: string;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: string;
  /** Custom form / CV section headings */
  sectionTitles: Record<SectionKey, string>;
};

export function getSectionTitle(data: CvData, key: SectionKey): string {
  const custom = data.sectionTitles?.[key]?.trim();
  return custom || DEFAULT_SECTION_TITLES[key];
}

export function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const emptyExperience = (): ExperienceItem => ({
  id: createId(),
  title: "",
  company: "",
  location: "",
  start: "",
  end: "",
  bullets: "",
});

export const emptyProject = (): ProjectItem => ({
  id: createId(),
  name: "",
  link: "",
  github: "",
  description: "",
  bullets: "",
});

export const emptyEducation = (): EducationItem => ({
  id: createId(),
  degree: "",
  school: "",
  location: "",
  year: "",
  details: "",
});

export const defaultCvData: CvData = {
  fullName: "",
  headline: "",
  location: "",
  phone: "",
  email: "",
  linkedin: "",
  github: "",
  portfolio: "",
  summary: "",
  languages: "",
  frontend: "",
  backend: "",
  data: "",
  cloud: "",
  practices: "",
  experience: [emptyExperience()],
  projects: [emptyProject()],
  education: [emptyEducation()],
  certifications: "",
  sectionTitles: { ...DEFAULT_SECTION_TITLES },
};

/** Sample values shown only as input placeholders — not printed on the CV until filled. */
export const placeholders = {
  fullName: "Ayesha Rahman",
  headline: "Software Engineer · Full-Stack",
  location: "Dhaka, Bangladesh",
  phone: "+880 1XXX-XXXXXX",
  email: "ayesha@email.com",
  linkedin: "linkedin.com/in/ayesha",
  github: "github.com/ayesha",
  portfolio: "ayesha.dev",
  summary:
    "Software engineer with 4 years building web products. Strong in TypeScript, React, and Node.js. Looking for a full-stack role owning features end-to-end.",
  languages: "TypeScript, JavaScript, Python, SQL",
  frontend: "React, Next.js, HTML/CSS, Tailwind",
  backend: "Node.js, Express, REST, GraphQL",
  data: "PostgreSQL, Redis, MongoDB",
  cloud: "AWS, Docker, GitHub Actions, Linux",
  practices: "Testing, code review, Agile, system design",
  expTitle: "Software Engineer",
  expCompany: "Acme Labs",
  expLocation: "Dhaka / Remote",
  expStart: "Jan 2023",
  expEnd: "Present",
  expBullets:
    "Built and shipped checkout API used by 40k monthly users; cut p95 latency 35%.\nDesigned React admin UI with TypeScript; partnered with PM and design.\nAdded CI tests that caught regressions before release.",
  projName: "TaskBoard",
  projLink: "https://taskboard.example",
  projGithub: "https://github.com/you/taskboard",
  projDescription: "Kanban app for small teams with realtime updates.",
  projBullets:
    "Next.js, PostgreSQL, WebSockets.\nAuth, roles, and offline-friendly boards.",
  eduDegree: "B.Sc. in Computer Science & Engineering",
  eduSchool: "University of Dhaka",
  eduLocation: "Dhaka, Bangladesh",
  eduYear: "2021",
  eduDetails: "Relevant coursework: Data Structures, Databases, OS",
  certifications: "AWS Certified Developer – Associate (2024)",
};

export function lines(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

export function hasContent(value: string | undefined | null): boolean {
  return Boolean(value && value.trim());
}

/** Light page tints for the CV sheet (picker sits above preview; color applies to PDF). */
export const PAGE_COLORS = [
  { id: "white", label: "White", hex: "#ffffff" },
  { id: "snow", label: "Snow", hex: "#f8fafc" },
  { id: "mist", label: "Mist", hex: "#f1f5f9" },
  { id: "ivory", label: "Ivory", hex: "#fffbeb" },
  { id: "linen", label: "Linen", hex: "#faf6f1" },
  { id: "blush", label: "Blush", hex: "#fff1f2" },
  { id: "lavender", label: "Lavender", hex: "#f5f3ff" },
  { id: "sky", label: "Sky", hex: "#f0f9ff" },
  { id: "mint", label: "Mint", hex: "#ecfdf5" },
  { id: "peach", label: "Peach", hex: "#fff7ed" },
] as const;

export type PageColorId = (typeof PAGE_COLORS)[number]["id"];

export const DEFAULT_PAGE_COLOR: PageColorId = "white";

export function pageColorHex(id: string): string {
  return PAGE_COLORS.find((c) => c.id === id)?.hex ?? PAGE_COLORS[0].hex;
}

/** Page frame styles for the full A4 sheet (picker on Design; applied to PDF). */
export const PAGE_BORDERS = [
  {
    id: "none",
    label: "None",
    style: {} as Record<string, string>,
  },
  {
    id: "thin",
    label: "Thin",
    style: {
      boxShadow: "inset 0 0 0 1px #94a3b8",
    },
  },
  {
    id: "solid",
    label: "Solid",
    style: {
      boxShadow: "inset 0 0 0 2px #334155",
    },
  },
  {
    id: "bold",
    label: "Bold",
    style: {
      boxShadow: "inset 0 0 0 3.5px #1e293b",
    },
  },
  {
    id: "double",
    label: "Double",
    style: {
      boxShadow: "inset 0 0 0 1px #1e293b, inset 0 0 0 4px #ffffff, inset 0 0 0 5px #1e293b",
    },
  },
  {
    id: "dashed",
    label: "Dashed",
    style: {
      outline: "1.5px dashed #64748b",
      outlineOffset: "-6px",
    },
  },
  {
    id: "frame",
    label: "Frame",
    style: {
      boxShadow: "inset 0 0 0 1px #0f172a, inset 0 0 0 7px transparent, inset 0 0 0 8px #0f172a",
    },
  },
  {
    id: "accent",
    label: "Accent",
    style: {
      boxShadow: "inset 0 0 0 2.5px var(--cv-page-border, #0f4c81)",
    },
  },
] as const;

export type PageBorderId = (typeof PAGE_BORDERS)[number]["id"];

export const DEFAULT_PAGE_BORDER: PageBorderId = "none";

export function pageBorderStyle(id: string): Record<string, string> {
  return (
    PAGE_BORDERS.find((b) => b.id === id)?.style ??
    PAGE_BORDERS[0].style
  );
}
