import { CvData } from "@/lib/cv-types";

/** Dot path into CvData, e.g. experience.<id>.bullets */
export function setCvPath(data: CvData, path: string, value: string): CvData {
  const parts = path.split(".");
  if (parts.length === 1) {
    const key = parts[0] as keyof CvData;
    if (key in data && typeof data[key] === "string") {
      return { ...data, [key]: value };
    }
    return data;
  }

  if (parts[0] === "experience" && parts.length === 3) {
    const [, id, field] = parts;
    return {
      ...data,
      experience: data.experience.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    };
  }

  if (parts[0] === "projects" && parts.length === 3) {
    const [, id, field] = parts;
    return {
      ...data,
      projects: data.projects.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    };
  }

  if (parts[0] === "education" && parts.length === 3) {
    const [, id, field] = parts;
    return {
      ...data,
      education: data.education.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    };
  }

  if (parts[0] === "references" && parts.length === 3) {
    const [, id, field] = parts;
    return {
      ...data,
      references: data.references.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    };
  }

  return data;
}
