import { getCvFont } from "@/lib/typography";

function selectionInsidePreview(): Range | null {
  const preview = document.getElementById("cv-preview");
  const sel = window.getSelection();
  if (!preview || !sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
  const range = sel.getRangeAt(0);
  const node = range.commonAncestorContainer;
  const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
  if (!el || !preview.contains(el)) return null;
  return range;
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

  const sel = window.getSelection();
  sel?.removeAllRanges();
  const next = document.createRange();
  next.selectNodeContents(span);
  sel?.addRange(next);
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
  const range = selectionInsidePreview();
  if (!range) return false;
  const font = getCvFont(fontId);
  wrapRange(range, { fontFamily: font.family });
  commitEditableAncestor();
  return true;
}

export function applyFontSizeToSelection(sizePt: number) {
  const range = selectionInsidePreview();
  if (!range) return false;
  wrapRange(range, { fontSize: `${sizePt}pt` });
  commitEditableAncestor();
  return true;
}

export function applyWeightToSelection(weight: string) {
  const range = selectionInsidePreview();
  if (!range) return false;
  const fontWeight = weight === "normal" ? "400" : weight;
  wrapRange(range, { fontWeight });
  commitEditableAncestor();
  return true;
}

export function applyStyleToSelection(style: "normal" | "italic") {
  const range = selectionInsidePreview();
  if (!range) return false;
  wrapRange(range, { fontStyle: style });
  commitEditableAncestor();
  return true;
}

export function hasPreviewSelection() {
  return Boolean(selectionInsidePreview());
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
