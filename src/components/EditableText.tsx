"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { usePreviewEdit } from "@/components/PreviewEditContext";

type Props = {
  path: string;
  value: string;
  className?: string;
  style?: CSSProperties;
  multiline?: boolean;
  placeholder?: string;
  as?: "span" | "p" | "h1" | "h2" | "div";
};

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

  useEffect(() => {
    if (!editing || !ref.current) return;
    ref.current.focus();
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(ref.current);
    range.collapse(false);
    selection?.removeAllRanges();
    selection?.addRange(range);
  }, [editing]);

  useEffect(() => {
    if (editing || !ref.current) return;
    if (ref.current.innerText !== value) {
      ref.current.innerText = value || "";
    }
  }, [value, editing]);

  if (!editable) {
    return (
      <Tag
        className={`${multiline ? "whitespace-pre-wrap" : ""} ${className}`}
        style={style}
      >
        {value || null}
      </Tag>
    );
  }

  const commit = () => {
    const next = (ref.current?.innerText ?? "").replace(/\u00a0/g, " ").trimEnd();
    // Keep intentional blank lines inside multiline blocks
    const normalized = multiline
      ? (ref.current?.innerText ?? "").replace(/\u00a0/g, " ").replace(/\n{3,}/g, "\n\n")
      : next.replace(/\n+/g, " ").trim();
    onFieldChange(path, normalized);
    setEditing(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      if (ref.current) ref.current.innerText = value;
      setEditing(false);
      return;
    }
    if (!multiline && e.key === "Enter") {
      e.preventDefault();
      // Move remainder of line to next logical line by inserting a newline into stored value
      // For single-line fields, Enter finishes editing.
      commit();
      return;
    }
    if (multiline && e.key === "Enter" && !e.shiftKey) {
      // Allow Enter to create a new line inside bullets/summary
      // (default contentEditable behavior)
    }
  };

  return (
    <Tag
      ref={ref as never}
      className={`cv-editable outline-none transition ${
        editing
          ? "rounded-sm ring-2 ring-[var(--accent)]/35 bg-[var(--accent-soft)]/40"
          : "hover:rounded-sm hover:ring-1 hover:ring-[var(--accent)]/25 cursor-text"
      } ${!value ? "opacity-50" : ""} ${className}`}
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
            if (ref.current && !value) ref.current.innerText = "";
          });
        }
      }}
      onBlur={commit}
      onKeyDown={onKeyDown}
      role="textbox"
      aria-label={placeholder}
      aria-multiline={multiline}
    >
      {value ? value : editing ? "" : placeholder}
    </Tag>
  );
}
