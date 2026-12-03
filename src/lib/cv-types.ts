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
  | "certifications"
  | "researchInterests"
  | "publications"
  | "researchExperience"
  | "teachingExperience"
  | "grants"
  | "presentations"
  | "academicService"
  | "references"
  | "honors"
  | "leadership"
  | "patents"
  | "volunteer";

export const DEFAULT_SECTION_TITLES: Record<SectionKey, string> = {
  contact: "Contact",
  summary: "Summary",
  skills: "Skills",
  experience: "Experience",
  projects: "Projects",
  education: "Education",
  certifications: "Certifications & Licenses",
  researchInterests: "Research Interests",
  publications: "Publications",
  researchExperience: "Research Experience",
  teachingExperience: "Teaching Experience",
  grants: "Grants, Fellowships & Scholarships",
  presentations: "Presentations & Posters",
  academicService: "Academic Service",
  references: "References",
  honors: "Honors & Awards",
  leadership: "Leadership & Extracurricular",
  patents: "Patents",
  volunteer: "Volunteer Experience",
};

/** Core sections open by default; extra academic/industry sections start collapsed. */
export const DEFAULT_SECTION_OPEN: Record<SectionKey, boolean> = {
  contact: true,
  summary: true,
  skills: true,
  experience: true,
  projects: true,
  education: true,
  certifications: true,
  researchInterests: false,
  publications: false,
  researchExperience: false,
  teachingExperience: false,
  grants: false,
  presentations: false,
  academicService: false,
  references: false,
  honors: false,
  leadership: false,
  patents: false,
  volunteer: false,
};

export type ReferenceItem = {
  id: string;
  name: string;
  title: string;
  affiliation: string;
  contact: string;
};

export type PhotoAlign = "left" | "right";
export type PhotoFrame =
  | "circle"
  | "square"
  | "rounded"
  | "rectangle"
  | "oval";

export const PHOTO_ALIGN_OPTIONS: { id: PhotoAlign; label: string }[] = [
  { id: "left", label: "Left" },
  { id: "right", label: "Right" },
];

export const PHOTO_FRAME_OPTIONS: { id: PhotoFrame; label: string }[] = [
  { id: "circle", label: "Circular" },
  { id: "square", label: "Square" },
  { id: "rounded", label: "Rounded" },
  { id: "rectangle", label: "Rectangular" },
  { id: "oval", label: "Oval" },
];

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
  researchInterests: string;
  publications: string;
  researchExperience: string;
  teachingExperience: string;
  grants: string;
  presentations: string;
  academicService: string;
  references: ReferenceItem[];
  honors: string;
  leadership: string;
  patents: string;
  volunteer: string;
  /** Optional profile photo as a compressed data URL */
  photoUrl: string;
  photoAlign: PhotoAlign;
  photoFrame: PhotoFrame;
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

export const emptyReference = (): ReferenceItem => ({
  id: createId(),
  name: "",
  title: "",
  affiliation: "",
  contact: "",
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
  researchInterests: "",
  publications: "",
  researchExperience: "",
  teachingExperience: "",
  grants: "",
  presentations: "",
  academicService: "",
  references: [emptyReference()],
  honors: "",
  leadership: "",
  patents: "",
  volunteer: "",
  photoUrl: "",
  photoAlign: "left",
  photoFrame: "circle",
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
  researchInterests: "Human-computer interaction, trustworthy ML, educational technology",
  publications:
    "Rahman, A. (2024). Scalable ranking for educational search. Proceedings of CHI.\nRahman, A. & Chen, L. (2023). Robust evaluation of retrieval systems. arXiv:2301.00000.",
  researchExperience:
    "Research Assistant — NLP Lab, University of Dhaka (2022–2023)\nBuilt annotation pipelines and baselines for Bangla text classification.",
  teachingExperience:
    "Teaching Assistant — Data Structures (CSE 2101), University of Dhaka (Fall 2021)\nLed weekly labs and mentored 30+ undergraduates.",
  grants: "National Science Fellowship (2023) — stipend for thesis research on retrieval evaluation.",
  presentations:
    "Poster: Robust evaluation of retrieval systems — ACL Student Research Workshop (2023)\nTalk: Building educational search — local HCI meetup (2024)",
  academicService: "Reviewer — CHI Late-Breaking Work (2024)\nStudent volunteer — local research symposium",
  honors: "Dean’s List (2020–2021)\nHackathon winner — National Smart Bangladesh Hackathon (2022)",
  leadership: "President — University Programming Club (2021)\nOrganized weekly contests and a 120-person on-campus hackathon.",
  patents: "Pending: Adaptive study-plan generator (BD application no. XX/2024)",
  volunteer: "Mentor — Code for Bangladesh workshops (2022–Present)\nPro-bono web rebuild for a local education NGO.",
  refName: "Dr. Nasrin Ahmed",
  refTitle: "Associate Professor",
  refAffiliation: "Dept. of CSE, University of Dhaka",
  refContact: "nasrin@cse.du.ac.bd · +880 1XXX-XXXXXX",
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
