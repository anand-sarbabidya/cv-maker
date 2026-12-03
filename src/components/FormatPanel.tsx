"use client";

import type { ReactNode } from "react";
import {
  CV_FONTS,
  CvTypography,
  FONT_SIZE_OPTIONS,
  WEIGHT_OPTIONS,
  getCvFont,
} from "@/lib/typography";

type Props = {
  value: CvTypography;
  onChange: (next: CvTypography) => void;
  previewEditable: boolean;
  onTogglePreviewEdit: (on: boolean) => void;
};

export function FormatPanel({
  value,
  onChange,
  previewEditable,
  onTogglePreviewEdit,
}: Props) {
  const font = getCvFont(value.fontId);

  return (
    <aside className="w-full shrink-0 rounded-xl border border-[var(--line)] bg-white/90 p-3 shadow-sm lg:w-[200px]">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
        Format
      </p>

      <label className="mb-4 flex cursor-pointer items-center justify-between gap-2 rounded-md border border-[var(--line)] bg-[var(--panel)] px-2.5 py-2">
        <span className="text-xs font-semibold text-[var(--ink)]">Edit preview</span>
        <input
          type="checkbox"
          checked={previewEditable}
          onChange={(e) => onTogglePreviewEdit(e.target.checked)}
          className="h-4 w-4 accent-[var(--accent)]"
        />
      </label>
      <p className="mb-4 text-[10px] leading-snug text-[var(--muted)]">
        When on, click any line in the preview to edit. Press Enter in bullets/summary
        to move text to the next line.
      </p>

      <FieldLabel>Font type</FieldLabel>
      <select
        className="mb-3 w-full rounded-md border border-[var(--line)] bg-white px-2 py-1.5 text-xs text-[var(--ink)]"
        value={value.fontId}
        onChange={(e) => onChange({ ...value, fontId: e.target.value })}
        style={{ fontFamily: font.family }}
      >
        {CV_FONTS.map((f) => (
          <option key={f.id} value={f.id}>
            {f.name} ({f.category})
          </option>
        ))}
      </select>

      <FieldLabel>Font size</FieldLabel>
      <select
        className="mb-3 w-full rounded-md border border-[var(--line)] bg-white px-2 py-1.5 text-xs"
        value={value.fontSizePt}
        onChange={(e) =>
          onChange({ ...value, fontSizePt: Number(e.target.value) })
        }
      >
        {FONT_SIZE_OPTIONS.map((size) => (
          <option key={size} value={size}>
            {size} pt
          </option>
        ))}
      </select>

      <FieldLabel>Body weight</FieldLabel>
      <div className="mb-3 grid grid-cols-2 gap-1.5">
        {WEIGHT_OPTIONS.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => onChange({ ...value, fontWeight: w.id })}
            className={`rounded-md border px-2 py-1.5 text-[11px] font-semibold ${
              value.fontWeight === w.id
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--line)] bg-white text-[var(--ink)]"
            }`}
            style={{ fontWeight: w.id === "normal" ? 400 : Number(w.id) }}
          >
            {w.label}
          </button>
        ))}
      </div>

      <FieldLabel>Heading weight</FieldLabel>
      <div className="mb-3 grid grid-cols-2 gap-1.5">
        {WEIGHT_OPTIONS.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => onChange({ ...value, headingWeight: w.id })}
            className={`rounded-md border px-2 py-1.5 text-[11px] font-semibold ${
              value.headingWeight === w.id
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--line)] bg-white text-[var(--ink)]"
            }`}
            style={{ fontWeight: w.id === "normal" ? 400 : Number(w.id) }}
          >
            {w.label}
          </button>
        ))}
      </div>

      <FieldLabel>Font style</FieldLabel>
      <div className="mb-1 grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => onChange({ ...value, fontStyle: "normal" })}
          className={`rounded-md border px-2 py-1.5 text-[11px] font-semibold ${
            value.fontStyle === "normal"
              ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
              : "border-[var(--line)] bg-white text-[var(--ink)]"
          }`}
        >
          Normal
        </button>
        <button
          type="button"
          onClick={() => onChange({ ...value, fontStyle: "italic" })}
          className={`rounded-md border px-2 py-1.5 text-[11px] font-semibold italic ${
            value.fontStyle === "italic"
              ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
              : "border-[var(--line)] bg-white text-[var(--ink)]"
          }`}
        >
          Italic
        </button>
      </div>

      <div
        className="mt-4 rounded-md border border-[var(--line)] bg-[var(--panel)] p-2 text-[11px] leading-snug text-[var(--ink)]"
        style={{
          fontFamily: font.family,
          fontWeight: value.fontWeight === "normal" ? 400 : Number(value.fontWeight),
          fontStyle: value.fontStyle,
          fontSize: `${value.fontSizePt}pt`,
        }}
      >
        Aa — {font.name} preview sample for your CV body text.
      </div>
    </aside>
  );
}

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">
      {children}
    </p>
  );
}
