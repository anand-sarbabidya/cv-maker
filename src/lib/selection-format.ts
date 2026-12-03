import { getCvFont } from "@/lib/typography";

export const LINE_HEIGHT_STEPS = [
  1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.5, 1.6, 1.75, 2,
] as const;

export const PARAGRAPH_SPACING_STEPS = [
  0, 2, 3, 4, 6, 8, 10, 12, 14, 16, 20,
] as const;

export const FONT_SIZE_STEPS = [
  8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 14, 15, 16, 18, 20, 22, 24,
] as const;

export const SELECTION_COLORS: { id: string; label: string; value: string }[] = [
  { id: "ink", label: "Ink", value: "#1a1f2e" },
  { id: "charcoal", label: "Charcoal", value: "#334155" },
  { id: "slate", label: "Slate", value: "#64748b" },
  { id: "navy", label: "Navy", value: "#0f4c81" },
  { id: "teal", label: "Teal", value: "#0f766e" },
  { id: "forest", label: "Forest", value: "#166534" },
  { id: "burgundy", label: "Burgundy", value: "#9f1239" },
  { id: "rust", label: "Rust", value: "#c2410c" },
];

/** Kept while focus moves to Format controls (e.g. font <select>). */
let savedPreviewRange: Range | null = null;

export function savePreviewSelection() {
  const live = readLivePreviewRange();
  if (!live) return;
  savedPreviewRange = live.cloneRange();
}

export function clearSavedPreviewSelection() {
  savedPreviewRange = null;
}

function readLivePreviewRange(): Range | null {
  const preview = document.getElementById("cv-preview");
  const sel = window.getSelection();
  if (!preview || !sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
  const range = sel.getRangeAt(0);
  const node = range.commonAncestorContainer;
  const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
  if (!el || !preview.contains(el)) return null;
  return range;
}

function rangeStillInPreview(range: Range): boolean {
  const preview = document.getElementById("cv-preview");
  if (!preview) return false;
  try {
    const node = range.commonAncestorContainer;
    const el =
      node.nodeType === Node.ELEMENT_NODE
        ? (node as Element)
        : node.parentElement;
    return Boolean(el && preview.contains(el));
  } catch {
    return false;
  }
}

function selectionInsidePreview(): Range | null {
  const live = readLivePreviewRange();
  if (live) {
    savedPreviewRange = live.cloneRange();
    return live;
  }

  if (savedPreviewRange && rangeStillInPreview(savedPreviewRange)) {
    // Prefer restoring into the live Selection so the highlight stays visible,
    // but still return the saved Range if the browser refuses addRange.
    try {
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(savedPreviewRange);
    } catch {
      // ignore — Range object remains usable for wrap/update
    }
    return savedPreviewRange;
  }
  return null;
}

function normalizeText(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

/** Prefer updating an existing format span so steppers don't nest endlessly. */
function fullySelectedFormatSpan(range: Range): HTMLElement | null {
  const selected = normalizeText(range.toString());
  if (!selected) return null;

  let node: Node | null = range.commonAncestorContainer;
  if (node.nodeType === Node.TEXT_NODE) node = node.parentElement;

  while (node && node instanceof HTMLElement && node.id !== "cv-preview") {
    if (
      node.tagName === "SPAN" &&
      !node.hasAttribute("data-edit-path") &&
      normalizeText(node.textContent || "") === selected
    ) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

function selectNodeContents(el: HTMLElement) {
  const sel = window.getSelection();
  sel?.removeAllRanges();
  const next = document.createRange();
  next.selectNodeContents(el);
  sel?.addRange(next);
}

function wrapRange(range: Range, styles: Partial<CSSStyleDeclaration>) {
  const span = document.createElement("span");
  Object.assign(span.style, styles);

  try {
    range.surroundContents(span);
  } catch {
    const fragment = range.extractContents();
    span.appendChild(fragment);
    range.insertNode(span);
  }

  selectNodeContents(span);
}

function applyStylesToSelection(styles: Partial<CSSStyleDeclaration>) {
  const range = selectionInsidePreview();
  if (!range) return false;

  const existing = fullySelectedFormatSpan(range);
  if (existing) {
    Object.assign(existing.style, styles);
    selectNodeContents(existing);
  } else {
    wrapRange(range, styles);
  }

  commitEditableAncestor();
  return true;
}

function nearestStep(value: number, steps: readonly number[]) {
  let best = steps[0];
  let bestDist = Math.abs(value - best);
  for (const step of steps) {
    const dist = Math.abs(value - step);
    if (dist < bestDist) {
      best = step;
      bestDist = dist;
    }
  }
  return best;
}

function nudgeStep(current: number, steps: readonly number[], direction: 1 | -1) {
  const nearest = nearestStep(current, steps);
  const index = steps.indexOf(nearest);
  const nextIndex = Math.min(steps.length - 1, Math.max(0, index + direction));
  return steps[nextIndex];
}

function commitEditableAncestor() {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return;
  const node = sel.getRangeAt(0).commonAncestorContainer;
  const el =
    node.nodeType === Node.ELEMENT_NODE
      ? (node as HTMLElement)
      : node.parentElement;
  const editable = el?.closest?.("[data-edit-path]") as HTMLElement | null;
  if (!editable) return;
  const path = editable.getAttribute("data-edit-path");
  if (!path) return;
  editable.dispatchEvent(
    new CustomEvent("cv-rich-commit", {
      bubbles: true,
      detail: { path, html: editable.innerHTML },
    }),
  );
}

export function applyFontFamilyToSelection(fontId: string) {
  const font = getCvFont(fontId);
  const ok = applyStylesToSelection({ fontFamily: font.family });
  if (ok) savePreviewSelection();
  return ok;
}

export function applyFontSizeToSelection(sizePt: number) {
  const ok = applyStylesToSelection({ fontSize: `${sizePt}pt` });
  if (ok) savePreviewSelection();
  return ok;
}

export function readSelectionFontSize(): number | null {
  const range = selectionInsidePreview();
  if (!range) return null;

  const existing = fullySelectedFormatSpan(range);
  if (existing?.style.fontSize) {
    const styled = parseFloat(existing.style.fontSize);
    if (Number.isFinite(styled)) return nearestStep(styled, FONT_SIZE_STEPS);
  }

  const el =
    existing ??
    (range.commonAncestorContainer.nodeType === Node.ELEMENT_NODE
      ? (range.commonAncestorContainer as HTMLElement)
      : range.commonAncestorContainer.parentElement);
  if (!el) return 10.5;

  const computed = window.getComputedStyle(el);
  const px = parseFloat(computed.fontSize);
  if (!Number.isFinite(px)) return 10.5;
  // CSS px → pt (96dpi CSS pixels)
  return nearestStep(px * 0.75, FONT_SIZE_STEPS);
}

export function nudgeFontSizeOnSelection(direction: 1 | -1): number | false {
  const current = readSelectionFontSize();
  if (current == null) return false;
  const next = nudgeStep(current, FONT_SIZE_STEPS, direction);
  const ok = applyFontSizeToSelection(next);
  return ok ? next : false;
}

export function applyWeightToSelection(weight: string) {
  const fontWeight = weight === "normal" ? "400" : weight;
  const ok = applyStylesToSelection({ fontWeight });
  if (ok) savePreviewSelection();
  return ok;
}

export function applyStyleToSelection(style: "normal" | "italic") {
  const ok = applyStylesToSelection({ fontStyle: style });
  if (ok) savePreviewSelection();
  return ok;
}

export function applyColorToSelection(color: string) {
  const ok = applyStylesToSelection({ color });
  if (ok) savePreviewSelection();
  return ok;
}

export type SelectionAlign = "left" | "center" | "right";

export function applyAlignToSelection(align: SelectionAlign) {
  // Block + full width so text-align affects the highlighted body run.
  const ok = applyStylesToSelection({
    display: "block",
    width: "100%",
    maxWidth: "100%",
    boxSizing: "border-box",
    textAlign: align,
  });
  if (ok) savePreviewSelection();
  return ok;
}

export function readSelectionLineHeight(): number | null {
  const range = selectionInsidePreview();
  if (!range) return null;

  const existing = fullySelectedFormatSpan(range);
  if (existing?.style.lineHeight) {
    const styled = parseFloat(existing.style.lineHeight);
    if (Number.isFinite(styled)) {
      return nearestStep(styled, LINE_HEIGHT_STEPS);
    }
  }

  const el =
    existing ??
    (range.commonAncestorContainer.nodeType === Node.ELEMENT_NODE
      ? (range.commonAncestorContainer as HTMLElement)
      : range.commonAncestorContainer.parentElement);
  if (!el) return 1.25;

  const computed = window.getComputedStyle(el);
  const fontSize = parseFloat(computed.fontSize);
  const lineHeight = parseFloat(computed.lineHeight);
  if (!Number.isFinite(fontSize) || fontSize <= 0 || !Number.isFinite(lineHeight)) {
    return 1.25;
  }
  // Parent sheet uses a large leading; treat that as the starting point for nudging.
  return nearestStep(lineHeight / fontSize, LINE_HEIGHT_STEPS);
}

export function readSelectionParagraphSpacing(): number | null {
  const range = selectionInsidePreview();
  if (!range) return null;
  const node = range.commonAncestorContainer;
  const el =
    node.nodeType === Node.ELEMENT_NODE
      ? (node as HTMLElement)
      : node.parentElement;
  if (!el) return null;
  const existing = fullySelectedFormatSpan(range);
  const source = existing ?? el;
  const inline = source.style.marginBottom;
  if (inline) {
    const pt = parseFloat(inline);
    if (Number.isFinite(pt)) return nearestStep(pt, PARAGRAPH_SPACING_STEPS);
  }
  const computed = window.getComputedStyle(source);
  const px = parseFloat(computed.marginBottom);
  if (!Number.isFinite(px)) return 0;
  const pt = px * 0.75;
  return nearestStep(pt, PARAGRAPH_SPACING_STEPS);
}

export function nudgeLineHeightOnSelection(direction: 1 | -1): number | false {
  const current = readSelectionLineHeight();
  if (current == null) return false;
  const next = nudgeStep(current, LINE_HEIGHT_STEPS, direction);
  // Block display is required: #cv-preview sets leading on ancestors, which
  // acts as a minimum line-box height for plain inline spans.
  const ok = applyStylesToSelection({
    display: "block",
    width: "100%",
    maxWidth: "100%",
    boxSizing: "border-box",
    lineHeight: String(next),
  });
  if (ok) savePreviewSelection();
  return ok ? next : false;
}

export function nudgeParagraphSpacingOnSelection(direction: 1 | -1): number | false {
  const current = readSelectionParagraphSpacing();
  if (current == null) return false;
  const next = nudgeStep(current, PARAGRAPH_SPACING_STEPS, direction);
  const ok = applyStylesToSelection({
    display: "block",
    width: "100%",
    maxWidth: "100%",
    boxSizing: "border-box",
    marginBottom: `${next}pt`,
  });
  if (ok) savePreviewSelection();
  return ok ? next : false;
}

export function hasPreviewSelection() {
  if (readLivePreviewRange()) return true;
  return Boolean(savedPreviewRange && rangeStillInPreview(savedPreviewRange));
}

/** Strip tags for plain form inputs while keeping line breaks. */
export function stripHtml(value: string) {
  if (!value || !/[<>]/.test(value)) return value;
  return value
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|h\d)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function isRichHtml(value: string) {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}
