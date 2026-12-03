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
    const html = ref.current.innerHTML.replace(/\u00a0/g, " ");
    const text = (ref.current.innerText || "").replace(/\u00a0/g, " ");
    if (text.trim() === placeholder) {
      onFieldChange(path, "");
      setEditing(false);
      return;
    }
    if (isRichHtml(html) && stripHtml(html).length > 0) {
      onFieldChange(path, html);
    } else {
      const normalized = multiline
        ? text.replace(/\n{3,}/g, "\n\n")
        : text.replace(/\n+/g, " ").trim();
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

  if (!editable) {
    if (isRichHtml(value)) {
      return (
        <Tag
          className={`${multiline ? "whitespace-pre-wrap" : ""} ${className}`}
          style={style}
          dangerouslySetInnerHTML={{ __html: value }}
        />
      );
    }
    return (
      <Tag
        className={`${multiline ? "whitespace-pre-wrap" : ""} ${className}`}
        style={style}
      >
        {value || null}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref as never}
      className={`cv-editable outline-none transition ${
        editing
          ? "rounded-sm ring-2 ring-[var(--accent)]/35 bg-[var(--accent-soft)]/40"
          : "cursor-text hover:rounded-sm hover:ring-1 hover:ring-[var(--accent)]/25"
      } ${!value ? "opacity-50" : ""} ${multiline ? "whitespace-pre-wrap" : ""} ${className}`}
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
