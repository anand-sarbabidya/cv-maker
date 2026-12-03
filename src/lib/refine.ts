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

/** Rotating rewrite styles so Refresh can produce distinct alternatives. */
export const REFINE_ANGLES = [
  "Make it more concise and confident. Cut filler.",
  "Emphasize impact and measurable outcomes where the original implies them. Do not invent numbers.",
  "Use a more senior, strategic tone suitable for staff/principal-level roles.",
  "Make it sharper and more specific: prefer concrete nouns and verbs over vague claims.",
  "Optimize for ATS-friendly plain language while staying professional.",
  "Slightly restructure for stronger flow and readability without changing meaning.",
] as const;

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

export function buildRefinePrompt(
  kind: RefineKind,
  text: string,
  options?: {
    angleIndex?: number;
    avoid?: string[];
  },
) {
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

  const angleIndex =
    ((options?.angleIndex ?? 0) % REFINE_ANGLES.length + REFINE_ANGLES.length) %
    REFINE_ANGLES.length;
  const angle = REFINE_ANGLES[angleIndex];

  const avoid = (options?.avoid ?? [])
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(-4);

  const avoidBlock =
    avoid.length > 0
      ? `\nImportant: Produce a DIFFERENT rewrite from these previous suggestions. Do not repeat them verbatim or with only trivial word swaps:\n${avoid
          .map((item, i) => `${i + 1}. ${item}`)
          .join("\n")}\n`
      : "";

  return `${guides[kind]}

Variation focus: ${angle}
${avoidBlock}
Return ONLY the improved text. No quotes, no preamble, no markdown.

Original:
${text}`;
}

function capitalizeSentence(text: string) {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function reorderCommaList(text: string, seed: number) {
  const parts = text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length < 2) return parts.join(", ");
  const offset = seed % parts.length;
  return [...parts.slice(offset), ...parts.slice(0, offset)].join(", ");
}

function tweakBullet(line: string, seed: number) {
  let next = line.replace(/^[-•*]\s*/, "").trim();
  next = capitalizeSentence(next);

  const swaps: [RegExp, string][] = [
    [/\bHelped\b/i, "Supported"],
    [/\bWorked on\b/i, "Delivered"],
    [/\bResponsible for\b/i, "Owned"],
    [/\bMade\b/i, "Built"],
    [/\bUsed\b/i, "Applied"],
    [/\bImproved\b/i, "Strengthened"],
  ];
  const pick = swaps[seed % swaps.length];
  next = next.replace(pick[0], pick[1]);

  if (!/[.!?]$/.test(next) && next.length > 40) next = `${next}.`;
  return next;
}

/** Lightweight offline polish when remote LLM is unavailable. */
export function localRefine(
  kind: RefineKind,
  text: string,
  angleIndex = 0,
): string {
  const seed =
    ((angleIndex % REFINE_ANGLES.length) + REFINE_ANGLES.length) %
    REFINE_ANGLES.length;
  const cleaned = text
    .replace(/\s+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();

  if (kind === "bullets" || kind === "certifications") {
    return text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, index) =>
        kind === "bullets" ? tweakBullet(line, seed + index) : capitalizeSentence(line.replace(/^[-•*]\s*/, "")),
      )
      .join("\n");
  }

  if (kind === "skills") {
    return reorderCommaList(cleaned, seed);
  }

  if (kind === "headline") {
    const variants = [
      cleaned.replace(/\s*\|\s*/g, " · "),
      cleaned.replace(/\s*·\s*/g, " | "),
      cleaned.replace(/\bSoftware Developer\b/i, "Software Engineer"),
      cleaned.replace(/\bSoftware Engineer\b/i, "Software Developer"),
      cleaned.replace(/\bbuilding\b/i, "shipping"),
      cleaned.replace(/\breliable\b/i, "production-ready"),
    ];
    return capitalizeSentence(variants[seed] || cleaned);
  }

  let next = cleaned;
  next = capitalizeSentence(next);

  if (kind === "summary" || kind === "description" || kind === "generic") {
    const openers = [
      next,
      next.replace(/^I am\b/i, "Experienced professional"),
      next.replace(/^I'm\b/i, "Results-driven"),
      next.replace(/\bpassionate about\b/i, "focused on"),
      next.replace(/\bhelping\b/i, "enabling"),
      next.replace(/\bbuilding\b/i, "shipping"),
    ];
    next = openers[seed] || next;
    if (!/[.!?]$/.test(next)) next = `${next}.`;
    return next;
  }

  return capitalizeSentence(cleaned);
}
