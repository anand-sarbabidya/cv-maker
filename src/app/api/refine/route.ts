import { NextResponse } from "next/server";
import {
  RefineKind,
  buildRefinePrompt,
  localRefine,
  shouldRefineField,
} from "@/lib/refine";

export const runtime = "nodejs";

type Body = {
  text?: string;
  kind?: RefineKind;
};

async function refineWithGroq(prompt: string, apiKey: string) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      temperature: 0.3,
      max_tokens: 500,
      messages: [
        {
          role: "system",
          content:
            "You are a tech CV writing assistant. Return only the improved text.",
        },
        { role: "user", content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Groq error ${res.status}`);
  }

  const json = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = json.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error("Empty Groq response");
  return content;
}

async function refineWithPollinations(prompt: string) {
  const res = await fetch("https://text.pollinations.ai/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "openai",
      private: true,
      messages: [
        {
          role: "system",
          content:
            "You are a tech CV writing assistant. Return only the improved text.",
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

function sanitizeSuggestion(raw: string, original: string) {
  let next = raw.trim();
  next = next.replace(/^```[\w]*\n?|\n?```$/g, "").trim();
  next = next.replace(/^["']|["']$/g, "").trim();
  if (!next || next.toLowerCase() === original.trim().toLowerCase()) {
    return null;
  }
  return next;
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

  if (!shouldRefineField(kind, text)) {
    return NextResponse.json({
      suggestion: null,
      provider: "none",
      reason: "skipped",
    });
  }

  const prompt = buildRefinePrompt(kind, text);
  const groqKey = process.env.GROQ_API_KEY?.trim();

  try {
    let suggestion: string;
    let provider: "groq" | "pollinations";

    if (groqKey) {
      suggestion = await refineWithGroq(prompt, groqKey);
      provider = "groq";
    } else {
      suggestion = await refineWithPollinations(prompt);
      provider = "pollinations";
    }

    const cleaned = sanitizeSuggestion(suggestion, text);
    return NextResponse.json({
      suggestion: cleaned,
      provider,
    });
  } catch (error) {
    console.error("refine failed, using local fallback", error);
    const fallback = sanitizeSuggestion(localRefine(kind, text), text);
    return NextResponse.json({
      suggestion: fallback,
      provider: "local",
      degraded: true,
    });
  }
}
