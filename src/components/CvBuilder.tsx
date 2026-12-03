"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, useTransition } from "react";
import { A4Stage } from "@/components/A4Stage";
import { CvForm } from "@/components/CvForm";
import { CvPreview } from "@/components/CvPreview";
import { FormatPanel } from "@/components/FormatPanel";
import { GoogleFontsLoader } from "@/components/GoogleFontsLoader";
import { TemplatePicker } from "@/components/TemplatePicker";
import { setCvPath } from "@/lib/cv-paths";
import {
  CvData,
  DEFAULT_PAGE_BORDER,
  DEFAULT_PAGE_COLOR,
  DEFAULT_SECTION_TITLES,
  PAGE_BORDERS,
  PAGE_COLORS,
  PageBorderId,
  PageColorId,
  defaultCvData,
  hasContent,
  pageColorHex,
} from "@/lib/cv-types";
import { CV_TEMPLATES, DEFAULT_TEMPLATE_ID } from "@/lib/templates";
import {
  CV_FONTS,
  CvTypography,
  DEFAULT_TYPOGRAPHY,
} from "@/lib/typography";

const STORAGE_KEY = "tech-cv-builder:v1";
const PHOTO_KEY = "tech-cv-builder:photo";
const COLOR_KEY = "tech-cv-builder:page-color";
const BORDER_KEY = "tech-cv-builder:page-border";
const TEMPLATE_KEY = "tech-cv-builder:template";
const TYPE_KEY = "tech-cv-builder:typography";
const STEP_KEY = "tech-cv-builder:step";

type Step = "content" | "design";

export function CvBuilder() {
  return (
    <Suspense fallback={<div className="p-8 text-[var(--muted)]">Loading builder…</div>}>
      <CvBuilderInner />
    </Suspense>
  );
}

function CvBuilderInner() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState<Step>("content");
  const [data, setData] = useState<CvData>(defaultCvData);
  const [pageColorId, setPageColorId] = useState<PageColorId>(DEFAULT_PAGE_COLOR);
  const [pageBorderId, setPageBorderId] = useState<PageBorderId>(DEFAULT_PAGE_BORDER);
  const [templateId, setTemplateId] = useState(DEFAULT_TEMPLATE_ID);
  const [typography, setTypography] = useState<CvTypography>(DEFAULT_TYPOGRAPHY);
  const [previewEditable, setPreviewEditable] = useState(true);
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
        const savedPhoto = localStorage.getItem(PHOTO_KEY) || "";
        const photoUrl =
          parsed.photoUrl && parsed.photoUrl.startsWith("data:")
            ? parsed.photoUrl
            : savedPhoto;
        setData({
          ...defaultCvData,
          ...parsed,
          references:
            parsed.references && parsed.references.length > 0
              ? parsed.references
              : defaultCvData.references,
          photoUrl,
          photoAlign: parsed.photoAlign === "right" ? "right" : "left",
          photoFrame: parsed.photoFrame ?? "circle",
          sectionTitles: {
            ...DEFAULT_SECTION_TITLES,
            ...(parsed.sectionTitles ?? {}),
          },
        });
      }
      const savedColor = localStorage.getItem(COLOR_KEY);
      if (savedColor && PAGE_COLORS.some((c) => c.id === savedColor)) {
        setPageColorId(savedColor as PageColorId);
      }
      const savedBorder = localStorage.getItem(BORDER_KEY);
      if (savedBorder && PAGE_BORDERS.some((b) => b.id === savedBorder)) {
        setPageBorderId(savedBorder as PageBorderId);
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
      const savedType = localStorage.getItem(TYPE_KEY);
      if (savedType) {
        const parsedType = JSON.parse(savedType) as CvTypography;
        if (CV_FONTS.some((f) => f.id === parsedType.fontId)) {
          setTypography({ ...DEFAULT_TYPOGRAPHY, ...parsedType });
        }
      }
      const savedStep = localStorage.getItem(STEP_KEY);
      if (savedStep === "content" || savedStep === "design") setStep(savedStep);
      // Landing template links jump straight into design styling
      if (queryTemplate && CV_TEMPLATES.some((t) => t.id === queryTemplate)) {
        setStep("design");
      }
    } catch {
      // ignore corrupt local drafts
    }
    setHydrated(true);
  }, [searchParams]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      // Keep the heavy data-URL out of the main draft blob when possible.
      const { photoUrl, ...rest } = data;
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...rest,
          photoUrl: photoUrl ? "stored" : "",
        }),
      );
      if (photoUrl) localStorage.setItem(PHOTO_KEY, photoUrl);
      else localStorage.removeItem(PHOTO_KEY);
    } catch {
      setNotice(
        "Photo is available in this session, but this browser could not save it for later (storage limit).",
      );
    }
  }, [data, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(COLOR_KEY, pageColorId);
  }, [pageColorId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(BORDER_KEY, pageBorderId);
  }, [pageBorderId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(TEMPLATE_KEY, templateId);
  }, [templateId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(TYPE_KEY, JSON.stringify(typography));
  }, [typography, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STEP_KEY, step);
  }, [step, hydrated]);

  const handleChange = (next: CvData) => {
    startTransition(() => setData(next));
  };

  const handlePreviewFieldChange = (path: string, value: string) => {
    startTransition(() => setData((prev) => setCvPath(prev, path, value)));
  };

  const handleClear = () => {
    setData(defaultCvData);
    setFormEpoch((n) => n + 1);
    setError(null);
    setNotice("Form cleared. Draft removed from this browser.");
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(PHOTO_KEY);
  };

  const handleDownload = async () => {
    setError(null);
    setNotice(null);

    if (!hasContent(data.fullName)) {
      setError("Add your full name before downloading the PDF.");
      return;
    }

    const sheet = document.getElementById("cv-preview");
    if (!sheet) {
      setError("Preview not ready. Refresh and try again.");
      return;
    }

    setDownloading(true);
    try {
      if (document.fonts?.ready) await document.fonts.ready;
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      const canvas = await html2canvas(sheet, {
        scale: 2,
        useCORS: true,
        backgroundColor: pageColor,
        logging: false,
        windowWidth: sheet.scrollWidth,
        onclone: (doc) => {
          doc.querySelectorAll(".cv-editable").forEach((el) => {
            el.classList.remove(
              "ring-2",
              "ring-[var(--accent)]/35",
              "bg-[var(--accent-soft)]/40",
              "hover:ring-1",
              "hover:ring-[var(--accent)]/25",
            );
          });
        },
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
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
      setNotice("PDF downloaded from the A4 preview only.");
    } catch (err) {
      console.error(err);
      setError("Could not generate the PDF. Try again in Chrome or Firefox.");
    } finally {
      setDownloading(false);
    }
  };

  const preview = (
    <CvPreview
      data={data}
      pageColor={pageColor}
      pageBorderId={pageBorderId}
      templateId={templateId}
      typography={typography}
      editable={step === "design" ? previewEditable : false}
      onFieldChange={handlePreviewFieldChange}
    />
  );

  return (
    <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
      <GoogleFontsLoader />

      <header className="mb-5 max-w-3xl">
        <Link
          href="/"
          className="mb-3 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          ← Back to home
        </Link>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--accent)] sm:text-4xl">
          Tech CV Builder
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)] sm:text-base">
          {step === "content"
            ? "Step 1 — Enter your information. The A4 preview updates as you go."
            : "Step 2 — Choose a template, page color, page border, and format selected text."}
        </p>
        <div className="mt-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
          <span
            className={
              step === "content" ? "text-[var(--accent)]" : "text-[var(--muted)]"
            }
          >
            1. Content
          </span>
          <span aria-hidden>→</span>
          <span
            className={
              step === "design" ? "text-[var(--accent)]" : "text-[var(--muted)]"
            }
          >
            2. Design
          </span>
        </div>
      </header>

      <div className="sticky top-0 z-20 -mx-4 mb-5 border-b border-[var(--line)] bg-[var(--wash)]/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border sm:px-4">
        <div className="flex flex-wrap items-center gap-3">
          {step === "design" ? (
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--accent-deep)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {downloading ? "Preparing PDF…" : "Download PDF"}
            </button>
          ) : null}
          <button
            type="button"
            onClick={handleClear}
            className="rounded-md border border-[var(--line)] bg-white px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition hover:bg-[var(--panel)]"
          >
            Clear form
          </button>
          <p className="text-xs text-[var(--muted)] sm:ml-auto">
            Draft autosaves in this browser.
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

      {step === "content" ? (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="min-w-0">
            <CvForm key={formEpoch} data={data} onChange={handleChange} />
          </div>
          <div className="min-w-0 lg:sticky lg:top-24">
            <div className="mb-2 flex items-center justify-between gap-3">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)]">
                A4 preview
              </h2>
              <span className="text-xs text-[var(--muted)]">
                Scaled to fit · multipage · 210 × 297 mm
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-[var(--line)] shadow-sm">
              <A4Stage maxHeight="calc(100vh - 9rem)">{preview}</A4Stage>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2.5 rounded-xl border border-[var(--line)] bg-white/90 px-3 py-2.5 shadow-sm">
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

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                Page border
              </span>
              <div
                className="flex flex-wrap items-center gap-2"
                role="radiogroup"
                aria-label="CV page border"
              >
                {PAGE_BORDERS.map((border) => {
                  const selected = pageBorderId === border.id;
                  return (
                    <button
                      key={border.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={border.label}
                      title={border.label}
                      onClick={() => setPageBorderId(border.id)}
                      className={`flex h-9 min-w-11 items-center justify-center rounded-md bg-white px-2 text-[10px] font-semibold transition ${
                        selected
                          ? "ring-2 ring-[var(--accent)]/40"
                          : "hover:bg-[var(--panel)]"
                      }`}
                      style={{
                        backgroundColor: pageColor,
                        color: "#334155",
                        ...(border.id === "none"
                          ? { border: "1px solid #cbd5e1" }
                          : border.style),
                        ["--cv-page-border" as string]:
                          CV_TEMPLATES.find((t) => t.id === templateId)?.accent ??
                          "#0f4c81",
                      }}
                    >
                      {border.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
            <TemplatePicker selectedId={templateId} onSelect={setTemplateId} />
            <div className="min-w-0 flex-1 overflow-hidden rounded-xl border border-[var(--line)] shadow-sm">
              <div className="mb-0 flex items-center justify-between border-b border-[var(--line)] bg-white/90 px-3 py-2">
                <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--ink)]">
                  A4 preview
                </h2>
                <span className="text-xs text-[var(--muted)]">Multipage · 210 × 297 mm</span>
              </div>
              <A4Stage>{preview}</A4Stage>
            </div>
            <FormatPanel
              value={typography}
              onChange={setTypography}
              previewEditable={previewEditable}
              onTogglePreviewEdit={setPreviewEditable}
            />
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
        {step === "design" ? (
          <button
            type="button"
            onClick={() => setStep("content")}
            className="rounded-md border border-[var(--line)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--panel)]"
          >
            ← Back to content
          </button>
        ) : (
          <span />
        )}
        {step === "content" ? (
          <button
            type="button"
            onClick={() => setStep("design")}
            className="ml-auto rounded-md bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[var(--accent-deep)]"
          >
            Next: Design →
          </button>
        ) : (
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="rounded-md bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[var(--accent-deep)] disabled:opacity-60"
          >
            {downloading ? "Preparing PDF…" : "Download PDF"}
          </button>
        )}
      </div>
    </div>
  );
}
