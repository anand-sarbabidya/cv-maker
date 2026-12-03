export type TemplateLayout =
  | "classic"
  | "minimal"
  | "sidebar-left"
  | "sidebar-soft"
  | "executive"
  | "header-band"
  | "centered"
  | "timeline"
  | "compact"
  | "accent-bar";

export type CvTemplate = {
  id: string;
  name: string;
  blurb: string;
  layout: TemplateLayout;
  accent: string;
  accentSoft: string;
  sidebarBg: string;
  sidebarText: string;
  heading: string;
  muted: string;
  ink: string;
  rule: string;
  nameWeight: 600 | 700;
  uppercaseSections: boolean;
  previewBars: [string, string, string];
};

export const CV_TEMPLATES: CvTemplate[] = [
  {
    id: "classic-navy",
    name: "Classic Navy",
    blurb: "Traditional serif name with navy rules",
    layout: "classic",
    accent: "#0f4c81",
    accentSoft: "#e8f1f8",
    sidebarBg: "#0f4c81",
    sidebarText: "#f8fafc",
    heading: "#0f4c81",
    muted: "#5a6478",
    ink: "#1a1f2e",
    rule: "#0f4c81",
    nameWeight: 600,
    uppercaseSections: true,
    previewBars: ["#0f4c81", "#dbe7f3", "#f8fafc"],
  },
  {
    id: "modern-minimal",
    name: "Modern Minimal",
    blurb: "Clean whitespace and charcoal type",
    layout: "minimal",
    accent: "#334155",
    accentSoft: "#f1f5f9",
    sidebarBg: "#334155",
    sidebarText: "#f8fafc",
    heading: "#0f172a",
    muted: "#64748b",
    ink: "#1e293b",
    rule: "#cbd5e1",
    nameWeight: 700,
    uppercaseSections: false,
    previewBars: ["#0f172a", "#e2e8f0", "#ffffff"],
  },
  {
    id: "slate-sidebar",
    name: "Slate Sidebar",
    blurb: "Left column for contact and skills",
    layout: "sidebar-left",
    accent: "#1e293b",
    accentSoft: "#e2e8f0",
    sidebarBg: "#1e293b",
    sidebarText: "#f1f5f9",
    heading: "#0f172a",
    muted: "#64748b",
    ink: "#1e293b",
    rule: "#94a3b8",
    nameWeight: 700,
    uppercaseSections: true,
    previewBars: ["#1e293b", "#94a3b8", "#f8fafc"],
  },
  {
    id: "teal-panel",
    name: "Teal Panel",
    blurb: "Soft teal side panel, tech-friendly",
    layout: "sidebar-soft",
    accent: "#0f766e",
    accentSoft: "#ccfbf1",
    sidebarBg: "#115e59",
    sidebarText: "#ecfdf5",
    heading: "#134e4a",
    muted: "#5b6b6a",
    ink: "#1a2e2c",
    rule: "#0f766e",
    nameWeight: 700,
    uppercaseSections: true,
    previewBars: ["#115e59", "#99f6e4", "#f0fdfa"],
  },
  {
    id: "executive",
    name: "Executive",
    blurb: "Large display name with gold accent",
    layout: "executive",
    accent: "#9a7b4f",
    accentSoft: "#f5efe6",
    sidebarBg: "#1c1917",
    sidebarText: "#fafaf9",
    heading: "#1c1917",
    muted: "#78716c",
    ink: "#292524",
    rule: "#9a7b4f",
    nameWeight: 700,
    uppercaseSections: true,
    previewBars: ["#1c1917", "#9a7b4f", "#fafaf9"],
  },
  {
    id: "header-band",
    name: "Header Band",
    blurb: "Bold top banner with white title",
    layout: "header-band",
    accent: "#0e7490",
    accentSoft: "#cffafe",
    sidebarBg: "#0e7490",
    sidebarText: "#ecfeff",
    heading: "#155e75",
    muted: "#64748b",
    ink: "#164e63",
    rule: "#0891b2",
    nameWeight: 700,
    uppercaseSections: true,
    previewBars: ["#0e7490", "#a5f3fc", "#ffffff"],
  },
  {
    id: "centered",
    name: "Centered",
    blurb: "Centered masthead, balanced columns feel",
    layout: "centered",
    accent: "#3f6212",
    accentSoft: "#ecfccb",
    sidebarBg: "#365314",
    sidebarText: "#f7fee7",
    heading: "#365314",
    muted: "#6b7280",
    ink: "#1f2937",
    rule: "#65a30d",
    nameWeight: 600,
    uppercaseSections: true,
    previewBars: ["#365314", "#bef264", "#f7fee7"],
  },
  {
    id: "timeline",
    name: "Timeline",
    blurb: "Left rail markers for experience",
    layout: "timeline",
    accent: "#1d4ed8",
    accentSoft: "#dbeafe",
    sidebarBg: "#1e3a8a",
    sidebarText: "#eff6ff",
    heading: "#1e3a8a",
    muted: "#64748b",
    ink: "#1e293b",
    rule: "#3b82f6",
    nameWeight: 700,
    uppercaseSections: true,
    previewBars: ["#1e3a8a", "#93c5fd", "#eff6ff"],
  },
  {
    id: "compact-ats",
    name: "Compact ATS",
    blurb: "Dense single column, recruiter-friendly",
    layout: "compact",
    accent: "#111827",
    accentSoft: "#f3f4f6",
    sidebarBg: "#111827",
    sidebarText: "#f9fafb",
    heading: "#111827",
    muted: "#6b7280",
    ink: "#111827",
    rule: "#9ca3af",
    nameWeight: 700,
    uppercaseSections: true,
    previewBars: ["#111827", "#d1d5db", "#ffffff"],
  },
  {
    id: "accent-bar",
    name: "Accent Bar",
    blurb: "Vertical accent strip with modern type",
    layout: "accent-bar",
    accent: "#b45309",
    accentSoft: "#ffedd5",
    sidebarBg: "#9a3412",
    sidebarText: "#fff7ed",
    heading: "#9a3412",
    muted: "#78716c",
    ink: "#1c1917",
    rule: "#ea580c",
    nameWeight: 700,
    uppercaseSections: true,
    previewBars: ["#9a3412", "#fdba74", "#fff7ed"],
  },
];

export const DEFAULT_TEMPLATE_ID = CV_TEMPLATES[0].id;

export function getTemplate(id: string): CvTemplate {
  return CV_TEMPLATES.find((t) => t.id === id) ?? CV_TEMPLATES[0];
}
