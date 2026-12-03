"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { RefineKind, shouldRefineField } from "@/lib/refine";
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
} | null;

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

  const shared =
    "w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/70 shadow-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 disabled:cursor-not-allowed disabled:bg-[var(--panel)] disabled:text-[var(--ink)]";

  const canRefine = Boolean(refineKind);
  const currentText = editing ? draft : plainValue;

  const requestRefine = async (text: string) => {
    if (!refineKind) {
      setStatus("AI refine is not available for this field.");
      return;
    }
    if (!shouldRefineField(refineKind, text)) {
      setSuggestion(null);
      setStatus("Add a bit more text before refining with AI.");
      return;
    }

    const seq = ++requestSeq.current;
    setBusy(true);
    setStatus("Refining with AI…");
    setSuggestion(null);

    try {
      const res = await fetch("/api/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, kind: refineKind }),
      });
      if (!res.ok) throw new Error("Refine request failed");
      const data = (await res.json()) as {
        suggestion: string | null;
        provider?: string;
      };
      if (seq !== requestSeq.current) return;
      if (data.suggestion) {
        setSuggestion({
          text: data.suggestion,
          provider: data.provider ?? "llm",
        });
        setStatus("Suggestion ready — accept or dismiss.");
      } else {
        setStatus("No stronger rewrite found. Try editing the text first.");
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
  };

  const refineWithAi = async () => {
    const text = currentText.trim() ? currentText : value;
    if (editing) {
      onChange(draft);
      setEditing(false);
    }
    await requestRefine(text);
  };

  const startEditing = () => {
    setBaseline(plainValue);
    setDraft(plainValue);
    setEditing(true);
    setSuggestion(null);
    setStatus(null);
  };

  const resetField = () => {
    requestSeq.current += 1;
    setDraft(baseline);
    onChange(baseline);
    setSuggestion(null);
    setStatus(null);
    setBusy(false);
    setEditing(!baseline.trim());
  };

  const acceptSuggestion = () => {
    if (!suggestion) return;
    onChange(suggestion.text);
    setDraft(suggestion.text);
    setBaseline(suggestion.text);
    setSuggestion(null);
    setStatus("Suggestion applied.");
    setEditing(false);
  };

  const dismissSuggestion = () => {
    setSuggestion(null);
    setStatus(null);
  };

  return (
    <div className="block space-y-1.5" data-field-key={fieldKey}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
        >
          {label}
        </label>
        {/* Form-only controls — never rendered inside #cv-preview / PDF */}
        <div className="flex flex-wrap items-center gap-2">
          {editing ? (
            <button
              type="button"
              onClick={finishEditing}
              className="rounded-md bg-[var(--accent)] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-deep)]"
            >
              Done
            </button>
          ) : (
            <button
              type="button"
              onClick={startEditing}
              className="rounded-md border border-[var(--line)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--panel)]"
            >
              Edit
            </button>
          )}
          <button
            type="button"
            onClick={resetField}
            className="rounded-md border border-[var(--line)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--muted)] hover:bg-[var(--panel)] hover:text-[var(--ink)]"
          >
            Reset
          </button>
          {canRefine ? (
            <button
              type="button"
              onClick={() => void refineWithAi()}
              disabled={busy || !currentText.trim()}
              className="rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)]/15 disabled:cursor-not-allowed disabled:opacity-50"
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

      {busy ? (
        <p className="text-xs font-medium text-[var(--accent)]" role="status">
          {status}
        </p>
      ) : null}

      {suggestion ? (
        <div className="rounded-lg border border-[var(--accent)]/25 bg-[var(--accent-soft)] p-3">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--accent)]">
            Suggested rewrite
            <span className="ml-1 font-normal normal-case tracking-normal text-[var(--muted)]">
              ({suggestion.provider})
            </span>
          </p>
          <p className="whitespace-pre-wrap text-sm text-[var(--ink)]">
            {suggestion.text}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={acceptSuggestion}
              className="rounded-md bg-[var(--accent)] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-deep)]"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={dismissSuggestion}
              className="rounded-md border border-[var(--line)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--ink)]"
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
    <section className="rounded-xl border border-[var(--line)] bg-white/90 p-4 shadow-sm backdrop-blur sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? `Collapse ${title}` : `Expand ${title}`}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--line)] bg-white text-sm font-bold text-[var(--ink)] hover:bg-[var(--panel)]"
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
              className="min-w-0 flex-1 rounded-md border border-[var(--line)] bg-white px-2.5 py-1.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              aria-label="Section title"
              autoFocus
            />
          ) : (
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="min-w-0 text-left font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)]"
            >
              {title}
            </button>
          )}
          {onTitleChange ? (
            editing ? (
              <button
                type="button"
                onClick={finish}
                className="rounded-md bg-[var(--accent)] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-deep)]"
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
                className="rounded-md border border-[var(--line)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--panel)]"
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
      className="rounded-md border border-dashed border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)]/10"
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
