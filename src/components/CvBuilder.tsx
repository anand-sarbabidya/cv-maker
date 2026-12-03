"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, useTransition } from "react";
import { CvForm } from "@/components/CvForm";
import { CvPreview } from "@/components/CvPreview";
import { TemplatePicker } from "@/components/TemplatePicker";
import {
  CvData,
  DEFAULT_PAGE_COLOR,
  PAGE_COLORS,
  PageColorId,
  defaultCvData,
  hasContent,
  pageColorHex,
} from "@/lib/cv-types";
import { CV_TEMPLATES, DEFAULT_TEMPLATE_ID } from "@/lib/templates";

const STORAGE_KEY = "tech-cv-builder:v1";
const COLOR_KEY = "tech-cv-builder:page-color";
const TEMPLATE_KEY = "tech-cv-builder:template";

export function CvBuilder() {
  return (
    <Suspense fallback={<div className="p-8 text-[var(--muted)]">Loading builder…</div>}>
      <CvBuilderInner />
    </Suspense>
  );
}

function CvBuilderInner() {
  const searchParams = useSearchParams();
  const [data, setData] = useState<CvData>(defaultCvData);
  const [pageColorId, setPageColorId] = useState<PageColorId>(DEFAULT_PAGE_COLOR);
  const [templateId, setTemplateId] = useState(DEFAULT_TEMPLATE_ID);
  const [formEpoch, setFormEpoch] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const pageColor = pageColorHex(pageColorId);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CvData;
        setData({ ...defaultCvData, ...parsed });
      }
      const savedColor = localStorage.getItem(COLOR_KEY);
      if (savedColor && PAGE_COLORS.some((c) => c.id === savedColor)) {
        setPageColorId(savedColor as PageColorId);
      }
      const queryTemplate = searchParams.get("template");
      if (queryTemplate && CV_TEMPLATES.some((t) => t.id === queryTemplate)) {
        setTemplateId(queryTemplate);
      } else {
        const savedTemplate = localStorage.getItem(TEMPLATE_KEY);
        if (savedTemplate && CV_TEMPLATES.some((t) => t.id === savedTemplate)) {
          setTemplateId(savedTemplate);
        }
      }
    } catch {
      // ignore corrupt local drafts
    }
    setHydrated(true);
  }, [searchParams]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(COLOR_KEY, pageColorId);
  }, [pageColorId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(TEMPLATE_KEY, templateId);
  }, [templateId, hydrated]);

  const handleChange = (next: CvData) => {
    startTransition(() => setData(next));
  };

  const handleClear = () => {
    setData(defaultCvData);
    setFormEpoch((n) => n + 1);
    setError(null);
    setNotice("Form cleared. Draft removed from this browser.");
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleDownload = async () => {
    setError(null);
    setNotice(null);

    if (!hasContent(data.fullName)) {
      setError("Add your full name before downloading the PDF.");
      return;
    }

    // Capture only the preview sheet — never form controls, color dots, or template cards
    const sheet = document.getElementById("cv-preview");
    if (!sheet) {
      setError("Preview not ready. Refresh and try again.");
      return;
    }

    setDownloading(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      const canvas = await html2canvas(sheet, {
        scale: 2,
        useCORS: true,
        backgroundColor: pageColor,
        logging: false,
        windowWidth: sheet.scrollWidth,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 1) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const safeName = data.fullName
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "_");
      pdf.save(`${safeName || "Tech"}_CV.pdf`);
      setNotice("PDF downloaded from the preview page only.");
    } catch (err) {
      console.error(err);
      setError("Could not generate the PDF. Try again in Chrome or Firefox.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-3xl">
        <Link
          href="/"
          className="mb-4 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          ← Back to home
        </Link>
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--accent)] sm:text-5xl">
          Tech CV Builder
        </h1>
        <p className="mt-3 text-base text-[var(--muted)] sm:text-lg">
          Fill your details, pick a professional template beside the preview, and
          download a PDF of only that preview page.
        </p>
      </header>

      <div className="sticky top-0 z-20 -mx-4 mb-6 border-b border-[var(--line)] bg-[var(--wash)]/90 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border sm:px-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--accent-deep)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {downloading ? "Preparing PDF…" : "Download PDF"}
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="rounded-md border border-[var(--line)] bg-white px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition hover:bg-[var(--panel)]"
          >
            Clear form
          </button>
          <p className="text-xs text-[var(--muted)] sm:ml-auto">
            Draft, page color, and template autosave in this browser.
          </p>
        </div>
        {error ? (
          <p className="mt-2 text-sm font-medium text-red-700" role="alert">
            {error}
          </p>
        ) : null}
        {notice ? (
          <p className="mt-2 text-sm font-medium text-[var(--accent)]" role="status">
            {notice}
          </p>
        ) : null}
      </div>

      <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)]">
        <CvForm key={formEpoch} data={data} onChange={handleChange} />

        <div className="lg:sticky lg:top-24">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)]">
              Live preview
            </h2>
            <span className="text-xs text-[var(--muted)]">A4 · PDF = preview only</span>
          </div>

          <div className="mb-3 rounded-xl border border-[var(--line)] bg-white/90 px-3 py-2.5 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                Page color
              </span>
              <div
                className="flex flex-wrap items-center gap-2"
                role="radiogroup"
                aria-label="CV page color"
              >
                {PAGE_COLORS.map((color) => {
                  const selected = pageColorId === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={color.label}
                      title={color.label}
                      onClick={() => setPageColorId(color.id)}
                      className={`h-7 w-7 shrink-0 rounded-full border transition ${
                        selected
                          ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/35 scale-105"
                          : "border-black/15 hover:border-[var(--accent)]/50"
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <TemplatePicker selectedId={templateId} onSelect={setTemplateId} />

            <div className="min-w-0 flex-1 overflow-hidden rounded-xl border border-[var(--line)] shadow-[0_18px_50px_rgba(15,40,70,0.12)]">
              <div className="max-h-[85vh] overflow-auto bg-[#dfe6ef]">
                <CvPreview
                  data={data}
                  pageColor={pageColor}
                  templateId={templateId}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
