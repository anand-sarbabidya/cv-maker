"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { REFINE_ANGLES, RefineKind, shouldRefineField } from "@/lib/refine";
import { stripHtml } from "@/lib/selection-format";

type FieldProps = {
  label: string;
  fieldKey: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "email" | "url" | "tel";
  multiline?: boolean;
  rows?: number;
  hint?: string;
  refineKind?: RefineKind;
};

type SuggestionState = {
  text: string;
  provider: string;
  degraded?: boolean;
} | null;

function providerLabel(provider: string, degraded?: boolean) {
  if (degraded || provider === "local") return "offline polish";
  if (provider === "gemini") return "Gemini AI";
  if (provider === "pollinations") return "AI";
  return provider;
}

export function Field({
  label,
  fieldKey,
  value,
  onChange,
  placeholder,
  type = "text",
  multiline = false,
  rows = 3,
  hint,
  refineKind,
}: FieldProps) {
  const id = `${fieldKey}-${label}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const plainValue = stripHtml(value);
  const [editing, setEditing] = useState(() => !plainValue.trim());
  const [baseline, setBaseline] = useState(plainValue);
  const [draft, setDraft] = useState(plainValue);
  const [busy, setBusy] = useState(false);
  const [suggestion, setSuggestion] = useState<SuggestionState>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [angleIndex, setAngleIndex] = useState(0);
  const previousSuggestions = useRef<string[]>([]);
  const sourceTextRef = useRef("");
  const requestSeq = useRef(0);

  // Keep locked display in sync when parent value changes externally (accept suggestion, clear form)
  useEffect(() => {
    if (!editing) {
      setDraft(plainValue);
    }
  }, [plainValue, editing]);

  useEffect(() => {
    // New empty field after clear → open for entry
    if (!plainValue.trim() && !editing && baseline === "") {
      setEditing(true);
    }
  }, [plainValue, editing, baseline]);

  const shared = "ui-input shadow-sm";

  const canRefine = Boolean(refineKind);
  const currentText = editing ? draft : plainValue;

  const requestRefine = async (
    text: string,
    options?: { refresh?: boolean; nextAngle?: number },
  ) => {
    if (!refineKind) {
      setStatus("AI refine is not available for this field.");
      return;
    }
    if (!shouldRefineField(refineKind, text)) {
      setSuggestion(null);
      setStatus("Add a bit more text before refining with AI.");
      return;
    }

    const refresh = Boolean(options?.refresh);
    const nextAngle = options?.nextAngle ?? 0;
    const avoid = refresh ? previousSuggestions.current.slice(-4) : [];

    const seq = ++requestSeq.current;
    setBusy(true);
    setStatus(refresh ? "Refreshing suggestion…" : "Refining with AI…");
    if (!refresh) setSuggestion(null);

    try {
      const res = await fetch("/api/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          kind: refineKind,
          angleIndex: nextAngle,
          avoid,
          refresh,
        }),
      });
      if (!res.ok) throw new Error("Refine request failed");
      const data = (await res.json()) as {
        suggestion: string | null;
        provider?: string;
        angleIndex?: number;
        degraded?: boolean;
        reason?: string;
      };
      if (seq !== requestSeq.current) return;
      if (typeof data.angleIndex === "number") setAngleIndex(data.angleIndex);
      else setAngleIndex(nextAngle);

      if (data.suggestion) {
        previousSuggestions.current = [
          ...previousSuggestions.current.filter((item) => item !== data.suggestion),
          data.suggestion,
        ].slice(-6);
        const degraded = Boolean(data.degraded || data.provider === "local");
        setSuggestion({
          text: data.suggestion,
          provider: data.provider ?? "llm",
          degraded,
        });
        setStatus(
          degraded
            ? "Free AI quota hit — showing offline polish. Add GEMINI_API_KEY for reliable Gemini refine."
            : refresh
              ? "New suggestion ready — accept, refresh again, or dismiss."
              : "Suggestion ready — accept, refresh, or dismiss.",
        );
      } else {
        setStatus(
          refresh
            ? "Could not find a different rewrite. Try editing the text, then refresh."
            : "No stronger rewrite found. Try editing the text first.",
        );
      }
    } catch {
      if (seq !== requestSeq.current) return;
      setStatus("Could not fetch a suggestion right now.");
    } finally {
      if (seq === requestSeq.current) setBusy(false);
    }
  };

  const finishEditing = () => {
    const next = draft;
    onChange(next);
    setEditing(false);
    setSuggestion(null);
    setStatus(null);
    previousSuggestions.current = [];
  };

  const refineWithAi = async () => {
    const text = currentText.trim() ? currentText : value;
    sourceTextRef.current = text;
    previousSuggestions.current = [];
    setAngleIndex(0);
    if (editing) {
      onChange(draft);
      setEditing(false);
    }
    await requestRefine(text, { nextAngle: 0, refresh: false });
  };

  const refreshSuggestion = async () => {
    const text = sourceTextRef.current || plainValue;
    const nextAngle = (angleIndex + 1) % REFINE_ANGLES.length;
    setAngleIndex(nextAngle);
    await requestRefine(text, { refresh: true, nextAngle });
  };

  const startEditing = () => {
    setBaseline(plainValue);
    setDraft(plainValue);
    setEditing(true);
    setSuggestion(null);
    setStatus(null);
    previousSuggestions.current = [];
  };

  const resetField = () => {
    requestSeq.current += 1;
    setDraft(baseline);
    onChange(baseline);
    setSuggestion(null);
    setStatus(null);
    setBusy(false);
    previousSuggestions.current = [];
    setEditing(!baseline.trim());
  };

  const acceptSuggestion = () => {
    if (!suggestion) return;
    onChange(suggestion.text);
    setDraft(suggestion.text);
    setBaseline(suggestion.text);
    setSuggestion(null);
    setStatus("Suggestion applied.");
    previousSuggestions.current = [];
    setEditing(false);
  };

  const dismissSuggestion = () => {
    setSuggestion(null);
    setStatus(null);
    previousSuggestions.current = [];
  };

  return (
    <div className="block space-y-1.5" data-field-key={fieldKey}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="ui-label">
          {label}
        </label>
        {/* Form-only controls — never rendered inside #cv-preview / PDF */}
        <div className="flex flex-wrap items-center gap-2">
          {editing ? (
            <button
              type="button"
              onClick={finishEditing}
              className="rounded-lg bg-[var(--accent)] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-deep)]"
            >
              Done
            </button>
          ) : (
            <button type="button" onClick={startEditing} className="ui-btn-ghost">
              Edit
            </button>
          )}
          <button
            type="button"
            onClick={resetField}
            className="ui-btn-ghost text-[var(--muted)] hover:text-[var(--ink)]"
          >
            Reset
          </button>
          {canRefine ? (
            <button
              type="button"
              onClick={() => void refineWithAi()}
              disabled={busy || !currentText.trim()}
              className="ui-btn-accent-soft"
            >
              {busy ? "Refining…" : "Refine with AI"}
            </button>
          ) : null}
        </div>
      </div>

      {multiline ? (
        <textarea
          id={id}
          rows={rows}
          className={`${shared} resize-y`}
          value={editing ? draft : plainValue}
          placeholder={placeholder}
          disabled={!editing}
          onChange={(e) => setDraft(e.target.value)}
        />
      ) : (
        <input
          id={id}
          type={type}
          className={shared}
          value={editing ? draft : plainValue}
          placeholder={placeholder}
          disabled={!editing}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && editing) {
              e.preventDefault();
              void finishEditing();
            }
          }}
        />
      )}

      {hint ? <span className="block text-xs text-[var(--muted)]">{hint}</span> : null}

      {busy && !suggestion ? (
        <p className="text-xs font-medium text-[var(--accent)]" role="status">
          {status}
        </p>
      ) : null}

      {suggestion ? (
        <div className="rounded-xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] p-3.5">
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Suggested rewrite
              <span className="ml-1 font-normal normal-case tracking-normal text-[var(--muted)]">
                ({providerLabel(suggestion.provider, suggestion.degraded)})
              </span>
            </p>
            <button
              type="button"
              onClick={() => void refreshSuggestion()}
              disabled={busy}
              className="ui-btn-ghost disabled:opacity-50"
            >
              {busy ? "Refreshing…" : "Refresh"}
            </button>
          </div>
          <p className="whitespace-pre-wrap text-sm text-[var(--ink)]">
            {suggestion.text}
          </p>
          {busy ? (
            <p className="mt-2 text-xs font-medium text-[var(--accent)]" role="status">
              {status}
            </p>
          ) : null}
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={acceptSuggestion}
              disabled={busy}
              className="rounded-lg bg-[var(--accent)] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-deep)] disabled:opacity-50"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={dismissSuggestion}
              disabled={busy}
              className="ui-btn-ghost disabled:opacity-50"
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : status && !busy ? (
        <p className="text-xs text-[var(--muted)]" role="status">
          {status}
        </p>
      ) : null}
    </div>
  );
}

export function SectionCard({
  title,
  onTitleChange,
  children,
  action,
  defaultOpen = true,
  hint,
}: {
  title: string;
  /** When set, category title gets Edit / Done like form fields */
  onTitleChange?: (title: string) => void;
  children: ReactNode;
  action?: ReactNode;
  /** Collapsible body; core sections default open, extras can start closed */
  defaultOpen?: boolean;
  hint?: string;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(title);
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    if (!editing) setDraft(title);
  }, [title, editing]);

  const finish = () => {
    const next = draft.trim() || title;
    setDraft(next);
    onTitleChange?.(next);
    setEditing(false);
  };

  return (
    <section className="ui-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? `Collapse ${title}` : `Expand ${title}`}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-white text-sm font-bold text-[var(--ink)] transition hover:bg-[var(--panel)]"
          >
            {open ? "−" : "+"}
          </button>
          {editing && onTitleChange ? (
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  finish();
                }
                if (e.key === "Escape") {
                  setDraft(title);
                  setEditing(false);
                }
              }}
              className="ui-input min-w-0 flex-1 px-2.5 py-1.5 font-[family-name:var(--font-display)] text-lg text-[var(--ink)]"
              aria-label="Section title"
              autoFocus
            />
          ) : (
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="min-w-0 text-left font-[family-name:var(--font-display)] text-xl tracking-tight text-[var(--ink)]"
            >
              {title}
            </button>
          )}
          {onTitleChange ? (
            editing ? (
              <button
                type="button"
                onClick={finish}
                className="rounded-lg bg-[var(--accent)] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-deep)]"
              >
                Done
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDraft(title);
                  setEditing(true);
                  setOpen(true);
                }}
                className="ui-btn-ghost"
              >
                Edit
              </button>
            )
          ) : null}
        </div>
        {action}
      </div>
      {hint && open ? (
        <p className="mt-2 text-xs text-[var(--muted)]">{hint}</p>
      ) : null}
      {open ? <div className="mt-4 space-y-4">{children}</div> : null}
    </section>
  );
}

export function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg border border-dashed border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)]/10"
    >
      {label}
    </button>
  );
}

export function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-xs font-medium text-red-700/80 hover:text-red-800"
    >
      Remove
    </button>
  );
}
