"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { usePreviewEdit } from "@/components/PreviewEditContext";
import { isRichHtml, stripHtml } from "@/lib/selection-format";

type Props = {
  path: string;
  value: string;
  className?: string;
  style?: CSSProperties;
  multiline?: boolean;
  placeholder?: string;
  as?: "span" | "p" | "h1" | "h2" | "div";
};

/** Keep intentional leading/trailing spaces from being collapsed by HTML/CSS. */
function encodeEdgeSpaces(value: string) {
  return value
    .replace(/^ +/u, (match) => "\u00a0".repeat(match.length))
    .replace(/ +$/u, (match) => "\u00a0".repeat(match.length));
}

export function EditableText({
  path,
  value,
  className = "",
  style,
  multiline = false,
  placeholder = "Click to edit",
  as = "span",
}: Props) {
  const { editable, onFieldChange } = usePreviewEdit();
  const [editing, setEditing] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const Tag = as;

  const writeValue = (el: HTMLElement, next: string, forceHtml = false) => {
    if (forceHtml || isRichHtml(next)) {
      el.innerHTML = next || "";
    } else {
      el.textContent = next || "";
    }
  };

  useEffect(() => {
    if (!ref.current) return;
    if (editing) return;
    writeValue(ref.current, value || (editable ? "" : value));
    if (!value && editable && !editing) {
      ref.current.textContent = placeholder;
    }
  }, [value, editing, editable, placeholder]);

  useEffect(() => {
    if (!editing || !ref.current) return;
    ref.current.focus();
  }, [editing]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const onRichCommit = (event: Event) => {
      const detail = (event as CustomEvent<{ path: string; html: string }>).detail;
      if (!detail || detail.path !== path) return;
      // Keep &nbsp; so spaced positioning from format wraps still sticks.
      onFieldChange(path, detail.html);
    };
    node.addEventListener("cv-rich-commit", onRichCommit);
    return () => node.removeEventListener("cv-rich-commit", onRichCommit);
  }, [path, onFieldChange]);

  const commit = () => {
    if (!ref.current) {
      setEditing(false);
      return;
    }
    // Do not convert nbsp → space: browsers use nbsp for leading spaces in contentEditable.
    const html = ref.current.innerHTML;
    const text = ref.current.innerText || "";
    const plain = text.replace(/\u00a0/g, " ");

    if (plain.trim() === placeholder || plain.trim() === "") {
      onFieldChange(path, "");
      setEditing(false);
      return;
    }

    if (isRichHtml(html) && stripHtml(html).replace(/\u00a0/g, " ").trim().length > 0) {
      onFieldChange(path, html);
    } else {
      const normalized = multiline
        ? encodeEdgeSpaces(text.replace(/\n{3,}/g, "\n\n"))
        : encodeEdgeSpaces(text.replace(/\n+/g, " "));
      onFieldChange(path, normalized);
    }
    setEditing(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      if (ref.current) writeValue(ref.current, value);
      setEditing(false);
      return;
    }
    if (!multiline && e.key === "Enter") {
      e.preventDefault();
      commit();
    }
  };

  // Keep intentional spaces visible without CSS transforms fighting the caret/highlight.
  const spaceClass = multiline ? "whitespace-pre-wrap" : "whitespace-pre";

  if (!editable) {
    if (isRichHtml(value)) {
      return (
        <Tag
          className={`${spaceClass} ${className}`}
          style={style}
          dangerouslySetInnerHTML={{ __html: value }}
        />
      );
    }
    return (
      <Tag className={`${spaceClass} ${className}`} style={style}>
        {value || null}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref as never}
      className={`cv-editable outline-none transition ${
        editing
          ? "rounded-sm shadow-[inset_0_0_0_1px_rgba(15,76,129,0.45)] bg-[var(--accent-soft)]/25"
          : "cursor-text hover:shadow-[inset_0_0_0_1px_rgba(15,76,129,0.2)]"
      } ${!value ? "opacity-50" : ""} ${spaceClass} ${className}`}
      style={style}
      contentEditable={editing}
      suppressContentEditableWarning
      data-edit-path={path}
      data-placeholder={placeholder}
      onClick={(e) => {
        e.stopPropagation();
        if (!editing) {
          setEditing(true);
          requestAnimationFrame(() => {
            if (!ref.current) return;
            writeValue(ref.current, value);
            if (!value) ref.current.textContent = "";
          });
        }
      }}
      onBlur={commit}
      onKeyDown={onKeyDown}
      role="textbox"
      aria-label={placeholder}
      aria-multiline={multiline}
    />
  );
}
