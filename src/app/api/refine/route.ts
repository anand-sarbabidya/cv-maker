import { NextResponse } from "next/server";
import {
  REFINE_ANGLES,
  RefineKind,
  buildRefinePrompt,
  localRefine,
  shouldRefineField,
} from "@/lib/refine";

export const runtime = "nodejs";

type Body = {
  text?: string;
  kind?: RefineKind;
  /** Rotate rewrite style; used heavily on Refresh. */
  angleIndex?: number;
  /** Prior suggestions the model should avoid repeating. */
  avoid?: string[];
  refresh?: boolean;
};

/** Free-tier Flash model (gemini-2.0-flash was shut down). */
const GEMINI_MODEL = "gemini-3.5-flash-lite";

async function refineWithGemini(
  prompt: string,
  apiKey: string,
  temperature: number,
) {
  const url = new URL(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
  );
  url.searchParams.set("key", apiKey);

  const res = await fetch(url.toString(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [
          {
            text: "You are a tech CV writing assistant. Return only the improved text. When asked for a different variation, change wording and structure meaningfully while keeping facts. No quotes, no preamble, no markdown.",
          },
        ],
      },
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature,
        topP: 0.95,
        maxOutputTokens: 600,
      },
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Gemini error ${res.status}${detail ? `: ${detail.slice(0, 180)}` : ""}`);
  }

  const json = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const content = json.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("")
    .trim();
  if (!content) throw new Error("Empty Gemini response");
  return content;
}

async function refineWithPollinations(
  prompt: string,
  temperature: number,
  seed: number,
  model = "openai",
) {
  const res = await fetch("https://text.pollinations.ai/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      private: true,
      temperature,
      seed,
      messages: [
        {
          role: "system",
          content:
            "You are a tech CV writing assistant. Return only the improved text. When asked for a different variation, change wording and structure meaningfully while keeping facts.",
        },
        { role: "user", content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Pollinations error ${res.status}`);
  }

  const text = (await res.text()).trim();
  if (!text) throw new Error("Empty Pollinations response");
  return text;
}

function normalizeComparable(value: string) {
  return value
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeSuggestion(
  raw: string,
  original: string,
  avoid: string[] = [],
) {
  let next = raw.trim();
  next = next.replace(/^```[\w]*\n?|\n?```$/g, "").trim();
  next = next.replace(/^["']|["']$/g, "").trim();
  if (!next) return null;

  const nextKey = normalizeComparable(next);
  if (nextKey === normalizeComparable(original)) return null;
  if (avoid.some((item) => normalizeComparable(item) === nextKey)) return null;
  return next;
}

function resolveAngleIndex(body: Body) {
  if (typeof body.angleIndex === "number" && Number.isFinite(body.angleIndex)) {
    return Math.abs(Math.trunc(body.angleIndex)) % REFINE_ANGLES.length;
  }
  return Math.floor(Math.random() * REFINE_ANGLES.length);
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const text = typeof body.text === "string" ? body.text : "";
  const kind = (body.kind ?? "generic") as RefineKind;
  const avoid = Array.isArray(body.avoid)
    ? body.avoid.filter((item): item is string => typeof item === "string")
    : [];
  const angleIndex = resolveAngleIndex(body);
  const refresh = Boolean(body.refresh);
  const temperature = refresh ? 0.95 : 0.75;
  const seed = Date.now() % 1_000_000_000;

  if (!shouldRefineField(kind, text)) {
    return NextResponse.json({
      suggestion: null,
      provider: "none",
      reason: "skipped",
      angleIndex,
    });
  }

  const prompt = buildRefinePrompt(kind, text, { angleIndex, avoid });
  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  async function generateWithLlm(nextPrompt: string, nextSeed: number, hot = false) {
    const temp = hot ? 1 : temperature;
    if (geminiKey) {
      return {
        suggestion: await refineWithGemini(nextPrompt, geminiKey, temp),
        provider: "gemini" as const,
      };
    }

    try {
      return {
        suggestion: await refineWithPollinations(
          nextPrompt,
          temp,
          nextSeed,
          "openai",
        ),
        provider: "pollinations" as const,
      };
    } catch (primaryError) {
      console.warn("pollinations primary failed, retrying alternate model", primaryError);
      return {
        suggestion: await refineWithPollinations(
          nextPrompt,
          temp,
          nextSeed + 3,
          "openai-fast",
        ),
        provider: "pollinations" as const,
      };
    }
  }

  try {
    const first = await generateWithLlm(prompt, seed);
    let suggestion = first.suggestion;
    let provider = first.provider;
    let cleaned = sanitizeSuggestion(suggestion, text, avoid);

    if (!cleaned && refresh) {
      const retryAngle = (angleIndex + 1) % REFINE_ANGLES.length;
      const retryPrompt = buildRefinePrompt(kind, text, {
        angleIndex: retryAngle,
        avoid,
      });
      const retry = await generateWithLlm(retryPrompt, seed + 17, true);
      suggestion = retry.suggestion;
      provider = retry.provider;
      cleaned = sanitizeSuggestion(suggestion, text, avoid);
      return NextResponse.json({
        suggestion: cleaned,
        provider,
        angleIndex: retryAngle,
      });
    }

    return NextResponse.json({
      suggestion: cleaned,
      provider,
      angleIndex,
    });
  } catch (error) {
    console.error("refine failed, using local fallback", error);
    let fallback: string | null = null;
    let usedAngle = angleIndex;
    for (let offset = 0; offset < REFINE_ANGLES.length; offset += 1) {
      const tryAngle = (angleIndex + offset) % REFINE_ANGLES.length;
      fallback = sanitizeSuggestion(
        localRefine(kind, text, tryAngle),
        text,
        avoid,
      );
      if (fallback) {
        usedAngle = tryAngle;
        break;
      }
    }
    if (!fallback) {
      const base = localRefine(kind, text, angleIndex) || text.trim();
      const cues = [
        base,
        `${base}${base.endsWith(".") ? "" : "."}`.replace(/\.\.$/, "."),
      ];
      const altered =
        kind === "skills"
          ? reorderSkillsOffline(text, angleIndex + avoid.length)
          : emphasizeOffline(base, angleIndex + avoid.length);
      fallback =
        sanitizeSuggestion(altered, text, avoid) ??
        sanitizeSuggestion(cues[1], text) ??
        altered;
      usedAngle = angleIndex;
    }
    return NextResponse.json({
      suggestion: fallback,
      provider: "local",
      degraded: true,
      reason: geminiKey ? "llm_unavailable" : "missing_gemini_or_free_quota",
      angleIndex: usedAngle,
    });
  }
}

function reorderSkillsOffline(text: string, seed: number) {
  const parts = text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length < 2) return parts.join(", ") || text.trim();
  const offset = (seed + 1) % parts.length;
  return [...parts.slice(offset), ...parts.slice(0, offset)].join(", ");
}

function emphasizeOffline(text: string, seed: number) {
  const trimmed = text.trim();
  const swaps: Array<(value: string) => string> = [
    (value) => value.replace(/\bimproved\b/gi, "strengthened"),
    (value) => value.replace(/\bbuilt\b/gi, "developed"),
    (value) => value.replace(/\breduced\b/gi, "cut"),
    (value) => value.replace(/\breliable\b/gi, "robust"),
    (value) => value.replace(/\bacross regions\b/gi, "globally"),
    (value) => value.replace(/\bfor\b/i, "supporting"),
  ];
  return swaps[seed % swaps.length](trimmed);
}
