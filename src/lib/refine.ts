export type RefineKind =
  | "summary"
  | "headline"
  | "bullets"
  | "description"
  | "skills"
  | "certifications"
  | "details"
  | "generic";

export const REFINEABLE_KINDS = new Set<RefineKind>([
  "summary",
  "headline",
  "bullets",
  "description",
  "skills",
  "certifications",
  "details",
  "generic",
]);

export function shouldRefineField(kind: RefineKind | undefined, text: string) {
  if (!kind) return false;
  if (!REFINEABLE_KINDS.has(kind)) return false;
  const trimmed = text.trim();
  if (trimmed.length < 12) return false;
  // Skip obvious contact / URL-only values
  if (/^https?:\/\//i.test(trimmed)) return false;
  if (/^[\w.+-]+@[\w.-]+\.\w+$/.test(trimmed)) return false;
  if (/^\+?[\d\s()-]{7,}$/.test(trimmed)) return false;
  return true;
}

export function buildRefinePrompt(kind: RefineKind, text: string) {
  const guides: Record<RefineKind, string> = {
    summary:
      "Rewrite this CV professional summary to be concise, confident, and specific. Keep facts. 2–4 sentences max.",
    headline:
      "Rewrite this CV headline/title line to be clear and professional for tech jobs. Keep it under 12 words.",
    bullets:
      "Improve these CV bullet points for a tech role. Keep one bullet per line. Start with strong action verbs. Add clarity; do not invent metrics that are not implied. Preserve line count roughly.",
    description:
      "Rewrite this project description as one crisp professional sentence for a tech CV.",
    skills:
      "Clean up this skills list: keep the same technologies, fix casing/spelling, use comma-separated format only. Do not add new tools.",
    certifications:
      "Clean up these certification/award lines. One item per line. Keep names and years accurate.",
    details:
      "Tighten this education details line for a CV. Keep coursework/facts; make wording professional.",
    generic:
      "Improve this CV text for clarity and professionalism without inventing facts.",
  };

  return `${guides[kind]}

Return ONLY the improved text. No quotes, no preamble, no markdown.

Original:
${text}`;
}

/** Lightweight offline polish when remote LLM is unavailable. */
export function localRefine(kind: RefineKind, text: string): string {
  const cleaned = text
    .replace(/\s+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();

  if (kind === "bullets" || kind === "certifications") {
    return text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        let next = line.replace(/^[-•*]\s*/, "");
        next = next.charAt(0).toUpperCase() + next.slice(1);
        if (!/[.!?]$/.test(next) && kind === "bullets" && next.length > 40) {
          next = `${next}.`;
        }
        return next;
      })
      .join("\n");
  }

  if (kind === "skills") {
    return cleaned
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .join(", ");
  }

  let next = cleaned;
  next = next.charAt(0).toUpperCase() + next.slice(1);
  if (kind === "summary" && !/[.!?]$/.test(next)) next = `${next}.`;
  return next;
}
