import { CvData, EducationItem, ExperienceItem, ProjectItem, hasContent, lines } from "@/lib/cv-types";

export type LinkBit = { label: string; href: string };

export type CvView = {
  name: string;
  headline: string;
  contactBits: string[];
  links: LinkBit[];
  summary: string;
  skillRows: { key: string; label: string; value: string }[];
  skillsExist: boolean;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certs: string[];
  isEmpty: boolean;
};

function ensureUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function buildCvView(data: CvData): CvView {
  const contactBits = [data.location, data.phone, data.email].filter(hasContent);

  const links = [
    data.linkedin && {
      label: data.linkedin.replace(/^https?:\/\//, ""),
      href: ensureUrl(data.linkedin),
    },
    data.github && {
      label: data.github.replace(/^https?:\/\//, ""),
      href: ensureUrl(data.github),
    },
    data.portfolio && {
      label: data.portfolio.replace(/^https?:\/\//, ""),
      href: ensureUrl(data.portfolio),
    },
  ].filter(Boolean) as LinkBit[];

  const skillRows = [
    { key: "languages", label: "Languages", value: data.languages },
    { key: "frontend", label: "Frontend", value: data.frontend },
    { key: "backend", label: "Backend", value: data.backend },
    { key: "data", label: "Data", value: data.data },
    { key: "cloud", label: "Cloud & DevOps", value: data.cloud },
    { key: "practices", label: "Practices", value: data.practices },
  ].filter((r) => hasContent(r.value));

  const experience = data.experience.filter(
    (e) => hasContent(e.title) || hasContent(e.company) || hasContent(e.bullets),
  );
  const projects = data.projects.filter(
    (p) => hasContent(p.name) || hasContent(p.description) || hasContent(p.bullets),
  );
  const education = data.education.filter(
    (e) => hasContent(e.degree) || hasContent(e.school),
  );
  const certs = lines(data.certifications);

  const isEmpty =
    !hasContent(data.fullName) &&
    !hasContent(data.summary) &&
    skillRows.length === 0 &&
    experience.length === 0 &&
    projects.length === 0 &&
    education.length === 0 &&
    certs.length === 0;

  return {
    name: hasContent(data.fullName) ? data.fullName : "Your Name",
    headline: data.headline,
    contactBits,
    links,
    summary: data.summary,
    skillRows,
    skillsExist: skillRows.length > 0,
    experience,
    projects,
    education,
    certs,
    isEmpty,
  };
}

export { hasContent, lines };
