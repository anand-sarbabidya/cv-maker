"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  SELECTION_COLORS,
  applyAlignToSelection,
  applyColorToSelection,
  applyFontFamilyToSelection,
  applyStyleToSelection,
  applyWeightToSelection,
  hasPreviewSelection,
  nudgeFontSizeOnSelection,
  nudgeLineHeightOnSelection,
  nudgeParagraphSpacingOnSelection,
  readSelectionFontSize,
  readSelectionLineHeight,
  readSelectionParagraphSpacing,
  savePreviewSelection,
  type SelectionAlign,
} from "@/lib/selection-format";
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
  const [hasSelection, setHasSelection] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [lineHeight, setLineHeight] = useState(1.25);
  const [paragraphSpacing, setParagraphSpacing] = useState(0);
  const [fontSizePt, setFontSizePt] = useState(10.5);
  const [fontPickerOpen, setFontPickerOpen] = useState(false);
  const font = getCvFont(value.fontId);

  useEffect(() => {
    const sync = () => {
      const selected = hasPreviewSelection();
      setHasSelection(selected);
      if (!selected) return;
      savePreviewSelection();
      const lh = readSelectionLineHeight();
      const ps = readSelectionParagraphSpacing();
      const size = readSelectionFontSize();
      if (lh != null) setLineHeight(lh);
      if (ps != null) setParagraphSpacing(ps);
      if (size != null) setFontSizePt(size);
    };
    document.addEventListener("selectionchange", sync);
    return () => document.removeEventListener("selectionchange", sync);
  }, []);

  const requireSelection = (action: () => boolean, label: string) => {
    const ok = action();
    if (!ok) {
      setHint(`Highlight text in the preview first, then apply ${label}.`);
      return;
    }
    setHint(`Applied ${label} to the selected text.`);
  };

  const nudgeFontSize = (direction: 1 | -1) => {
    const next = nudgeFontSizeOnSelection(direction);
    if (next === false) {
      setHint("Highlight text in the preview first, then adjust size.");
      return;
    }
    setFontSizePt(next);
    setHint(`Selection size set to ${next} pt.`);
  };

  const nudgeLineHeight = (direction: 1 | -1) => {
    const next = nudgeLineHeightOnSelection(direction);
    if (next === false) {
      setHint("Highlight text in the preview first, then adjust line spacing.");
      return;
    }
    setLineHeight(next);
    setHint(`Line spacing set to ${next.toFixed(2)}.`);
  };

  const nudgeParagraphSpacing = (direction: 1 | -1) => {
    const next = nudgeParagraphSpacingOnSelection(direction);
    if (next === false) {
      setHint(
        "Highlight text in the preview first, then adjust paragraph spacing.",
      );
      return;
    }
    setParagraphSpacing(next);
    setHint(`Paragraph spacing set to ${next} pt.`);
  };

  return (
    <aside className="w-full shrink-0 rounded-xl border border-[var(--line)] bg-white/90 p-3 shadow-sm lg:w-[210px]">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
        Format
      </p>

      <label className="mb-3 flex cursor-pointer items-center justify-between gap-2 rounded-md border border-[var(--line)] bg-[var(--panel)] px-2.5 py-2">
        <span className="text-xs font-semibold text-[var(--ink)]">Edit preview</span>
        <input
          type="checkbox"
          checked={previewEditable}
          onChange={(e) => onTogglePreviewEdit(e.target.checked)}
          className="h-4 w-4 accent-[var(--accent)]"
        />
      </label>

      <p className="mb-4 text-[10px] leading-snug text-[var(--muted)]">
        Highlight text in the CV, then use the controls below. Only the selection
        changes — not the whole page.
      </p>

      <FieldLabel>Default page font</FieldLabel>
      <select
        className="mb-3 w-full rounded-md border border-[var(--line)] bg-white px-2 py-1.5 text-xs"
        value={value.fontId}
        onChange={(e) => onChange({ ...value, fontId: e.target.value })}
        style={{ fontFamily: font.family }}
      >
        {CV_FONTS.map((f) => (
          <option key={f.id} value={f.id}>
            {f.name}
          </option>
        ))}
      </select>

      <FieldLabel>Default page size</FieldLabel>
      <select
        className="mb-4 w-full rounded-md border border-[var(--line)] bg-white px-2 py-1.5 text-xs"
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

      <div className="mb-2 rounded-md border border-dashed border-[var(--line)] px-2 py-1.5 text-[10px] text-[var(--muted)]">
        {hasSelection
          ? "Selection ready — apply formatting."
          : "No text selected in preview."}
      </div>

      <FieldLabel>Selection font</FieldLabel>
      <div className="mb-3">
        <button
          type="button"
          disabled={!previewEditable}
          onMouseDown={(e) => {
            e.preventDefault();
            savePreviewSelection();
          }}
          onClick={() => setFontPickerOpen((open) => !open)}
          className="flex w-full items-center justify-between rounded-md border border-[var(--line)] bg-white px-2 py-1.5 text-left text-xs font-semibold text-[var(--ink)] disabled:opacity-50"
        >
          <span>{fontPickerOpen ? "Choose a font" : "Apply font to selection…"}</span>
          <span aria-hidden className="text-[10px] text-[var(--muted)]">
            {fontPickerOpen ? "▲" : "▼"}
          </span>
        </button>
        {fontPickerOpen ? (
          <div className="mt-1 max-h-40 overflow-y-auto rounded-md border border-[var(--line)] bg-white p-1">
            {CV_FONTS.map((f) => (
              <button
                key={f.id}
                type="button"
                disabled={!previewEditable}
                onMouseDown={(e) => {
                  e.preventDefault();
                  savePreviewSelection();
                }}
                onClick={() => {
                  requireSelection(
                    () => applyFontFamilyToSelection(f.id),
                    f.name,
                  );
                  setFontPickerOpen(false);
                }}
                className="block w-full rounded px-2 py-1.5 text-left text-xs text-[var(--ink)] hover:bg-[var(--panel)] disabled:opacity-50"
                style={{ fontFamily: f.family }}
              >
                {f.name}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <SpacingStepper
        label="Selection size"
        value={`${fontSizePt} pt`}
        disabled={!previewEditable}
        onNudge={nudgeFontSize}
      />

      <FieldLabel>Selection weight</FieldLabel>
      <div className="mb-3 grid grid-cols-2 gap-1.5">
        {WEIGHT_OPTIONS.map((w) => (
          <button
            key={w.id}
            type="button"
            disabled={!previewEditable}
            onMouseDown={(e) => {
              e.preventDefault();
              savePreviewSelection();
            }}
            onClick={() =>
              requireSelection(() => applyWeightToSelection(w.id), w.label)
            }
            className="rounded-md border border-[var(--line)] bg-white px-2 py-1.5 text-[11px] font-semibold text-[var(--ink)] disabled:opacity-50"
            style={{ fontWeight: w.id === "normal" ? 400 : Number(w.id) }}
          >
            {w.label}
          </button>
        ))}
      </div>

      <FieldLabel>Selection style</FieldLabel>
      <div className="mb-3 grid grid-cols-2 gap-1.5">
        <button
          type="button"
          disabled={!previewEditable}
          onMouseDown={(e) => {
            e.preventDefault();
            savePreviewSelection();
          }}
          onClick={() =>
            requireSelection(() => applyStyleToSelection("normal"), "normal")
          }
          className="rounded-md border border-[var(--line)] bg-white px-2 py-1.5 text-[11px] font-semibold disabled:opacity-50"
        >
          Normal
        </button>
        <button
          type="button"
          disabled={!previewEditable}
          onMouseDown={(e) => {
            e.preventDefault();
            savePreviewSelection();
          }}
          onClick={() =>
            requireSelection(() => applyStyleToSelection("italic"), "italic")
          }
          className="rounded-md border border-[var(--line)] bg-white px-2 py-1.5 text-[11px] font-semibold italic disabled:opacity-50"
        >
          Italic
        </button>
      </div>

      <FieldLabel>Content alignment</FieldLabel>
      <div className="mb-3 grid grid-cols-3 gap-1.5">
        {(
          [
            { id: "left", label: "Left" },
            { id: "center", label: "Center" },
            { id: "right", label: "Right" },
          ] as { id: SelectionAlign; label: string }[]
        ).map((option) => (
          <button
            key={option.id}
            type="button"
            disabled={!previewEditable}
            onMouseDown={(e) => {
              e.preventDefault();
              savePreviewSelection();
            }}
            onClick={() =>
              requireSelection(
                () => applyAlignToSelection(option.id),
                option.label.toLowerCase(),
              )
            }
            className="rounded-md border border-[var(--line)] bg-white px-2 py-1.5 text-[11px] font-semibold text-[var(--ink)] disabled:opacity-50"
            style={{ textAlign: option.id }}
          >
            {option.label}
          </button>
        ))}
      </div>

      <FieldLabel>Selection color</FieldLabel>
      <div className="mb-3">
        <div className="mb-1.5 grid grid-cols-4 gap-1.5">
          {SELECTION_COLORS.map((swatch) => (
            <button
              key={swatch.id}
              type="button"
              title={swatch.label}
              aria-label={`Apply ${swatch.label} color`}
              disabled={!previewEditable}
              onMouseDown={(e) => {
                e.preventDefault();
                savePreviewSelection();
              }}
              onClick={() =>
                requireSelection(
                  () => applyColorToSelection(swatch.value),
                  swatch.label,
                )
              }
              className="h-7 rounded-md border border-[var(--line)] disabled:opacity-50"
              style={{ backgroundColor: swatch.value }}
            />
          ))}
        </div>
        <label className="flex items-center gap-2 rounded-md border border-[var(--line)] bg-white px-2 py-1.5 text-[11px] text-[var(--muted)]">
          <span className="shrink-0 font-semibold">Custom</span>
          <input
            type="color"
            defaultValue="#1a1f2e"
            disabled={!previewEditable}
            className="h-6 w-full cursor-pointer rounded border-0 bg-transparent p-0 disabled:opacity-50"
            onPointerDown={() => savePreviewSelection()}
            onFocus={() => savePreviewSelection()}
            onChange={(e) => {
              const color = e.target.value;
              requireSelection(() => applyColorToSelection(color), color);
            }}
          />
        </label>
      </div>

      <SpacingStepper
        label="Line spacing"
        value={lineHeight.toFixed(2)}
        disabled={!previewEditable}
        onNudge={nudgeLineHeight}
      />

      <SpacingStepper
        label="Paragraph spacing"
        value={`${paragraphSpacing} pt`}
        disabled={!previewEditable}
        onNudge={nudgeParagraphSpacing}
      />

      {hint ? (
        <p className="mt-2 text-[10px] font-medium text-[var(--accent)]" role="status">
          {hint}
        </p>
      ) : null}
    </aside>
  );
}

function SpacingStepper({
  label,
  value,
  disabled,
  onNudge,
}: {
  label: string;
  value: string;
  disabled?: boolean;
  onNudge: (direction: 1 | -1) => void;
}) {
  return (
    <div className="mb-3">
      <FieldLabel>{label}</FieldLabel>
      <div className="flex items-stretch gap-1.5">
        <div className="flex min-w-0 flex-1 items-center justify-center rounded-md border border-[var(--line)] bg-white px-2 py-1.5 text-xs font-semibold text-[var(--ink)]">
          {value}
        </div>
        <div className="flex w-8 flex-col gap-0.5">
          <button
            type="button"
            aria-label={`Increase ${label}`}
            disabled={disabled}
            onMouseDown={(e) => {
              e.preventDefault();
              savePreviewSelection();
            }}
            onClick={() => onNudge(1)}
            className="flex flex-1 items-center justify-center rounded-md border border-[var(--line)] bg-white text-[10px] font-bold leading-none text-[var(--ink)] disabled:opacity-50"
          >
            ▲
          </button>
          <button
            type="button"
            aria-label={`Decrease ${label}`}
            disabled={disabled}
            onMouseDown={(e) => {
              e.preventDefault();
              savePreviewSelection();
            }}
            onClick={() => onNudge(-1)}
            className="flex flex-1 items-center justify-center rounded-md border border-[var(--line)] bg-white text-[10px] font-bold leading-none text-[var(--ink)] disabled:opacity-50"
          >
            ▼
          </button>
        </div>
      </div>
    </div>
  );
}

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">
      {children}
    </p>
  );
}
