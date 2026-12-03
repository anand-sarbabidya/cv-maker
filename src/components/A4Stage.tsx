"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
/** CSS px per mm at 96dpi */
const MM_TO_PX = 96 / 25.4;
const A4_WIDTH_PX = A4_WIDTH_MM * MM_TO_PX;
const A4_HEIGHT_PX = A4_HEIGHT_MM * MM_TO_PX;

type Props = {
  children: ReactNode;
  className?: string;
  /** Extra vertical room reserved above/below for chrome */
  maxHeight?: string;
};

/** Renders an A4 sheet scaled to fit, with bottom pagination when content spans pages. */
export function A4Stage({
  children,
  className = "",
  maxHeight = "calc(100vh - 11rem)",
}: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  const measurePages = useCallback(() => {
    const root = contentRef.current;
    if (!root) return;
    const sheet = root.querySelector("#cv-preview") as HTMLElement | null;
    const height = Math.max(
      sheet?.scrollHeight ?? 0,
      sheet?.offsetHeight ?? 0,
      root.scrollHeight,
      A4_HEIGHT_PX,
    );
    const pages = Math.max(1, Math.ceil(height / A4_HEIGHT_PX - 0.001));
    setPageCount(pages);
    setPage((current) => Math.min(current, pages - 1));
  }, []);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const updateScale = () => {
      const padding = 32; // matches p-4
      const available = Math.max(120, el.clientWidth - padding);
      setScale(Math.min(1, available / A4_WIDTH_PX));
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    window.addEventListener("resize", updateScale);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;

    measurePages();
    const ro = new ResizeObserver(() => measurePages());
    ro.observe(root);
    const sheet = root.querySelector("#cv-preview");
    if (sheet) ro.observe(sheet);

    const mo = new MutationObserver(() => measurePages());
    mo.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => measurePages()).catch(() => undefined);
    }

    const onResize = () => measurePages();
    window.addEventListener("resize", onResize);

    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [children, measurePages]);

  const goTo = (next: number) => {
    setPage(Math.max(0, Math.min(pageCount - 1, next)));
  };

  return (
    <div
      ref={outerRef}
      className={`flex flex-col bg-[#dfe6ef] ${className}`}
      style={{ maxHeight }}
    >
      <div className="min-h-0 flex-1 overflow-auto">
        <div className="flex justify-center p-4 pb-2">
          <div
            className="relative"
            style={{
              width: A4_WIDTH_PX * scale,
              height: A4_HEIGHT_PX * scale,
            }}
          >
            <div
              className="a4-frame absolute left-0 top-0 overflow-hidden rounded-sm bg-white shadow-[0_12px_40px_rgba(15,40,70,0.16)]"
              style={{
                width: A4_WIDTH_PX,
                height: A4_HEIGHT_PX,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
            >
              <div
                ref={contentRef}
                className="w-full [&>#cv-preview]:max-w-none [&>#cv-preview]:w-full"
                style={{
                  transform: `translateY(-${page * A4_HEIGHT_PX}px)`,
                  transition: "transform 180ms ease",
                }}
              >
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-center gap-2 border-t border-black/5 bg-white/80 px-3 py-2.5">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 0}
          onClick={() => goTo(page - 1)}
          className="rounded-md border border-[var(--line)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          ← Prev
        </button>
        <div
          className="min-w-[7.5rem] text-center text-xs font-semibold text-[var(--ink)]"
          aria-live="polite"
        >
          Page {page + 1} of {pageCount}
        </div>
        <button
          type="button"
          aria-label="Next page"
          disabled={page >= pageCount - 1}
          onClick={() => goTo(page + 1)}
          className="rounded-md border border-[var(--line)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next →
        </button>
        {pageCount > 1 && pageCount <= 8 ? (
          <div className="ml-1 flex flex-wrap items-center gap-1">
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to page ${index + 1}`}
                aria-current={page === index ? "page" : undefined}
                onClick={() => goTo(index)}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  page === index
                    ? "bg-[var(--accent)]"
                    : "bg-[var(--line)] hover:bg-[var(--muted)]"
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
