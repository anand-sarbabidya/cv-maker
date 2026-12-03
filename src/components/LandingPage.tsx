import Link from "next/link";
import { CV_TEMPLATES } from "@/lib/templates";

export function LandingPage() {
  return (
    <div className="landing min-h-screen bg-[var(--land-wash)] text-[var(--land-ink)]">
      <nav className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <p className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[var(--land-ink)]">
          Tech CV Builder
        </p>
        <div className="flex items-center gap-3">
          <a
            href="#templates"
            className="hidden text-sm font-medium text-[var(--land-muted)] transition hover:text-[var(--land-ink)] sm:inline"
          >
            Templates
          </a>
          <Link
            href="/builder"
            className="rounded-md bg-[var(--land-accent)] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-[var(--land-accent-deep)]"
          >
            Open builder
          </Link>
        </div>
      </nav>

      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="landing-hero-plane absolute inset-0 -z-10"
        />
        <div className="mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-6xl items-center gap-10 px-5 pb-16 pt-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-20">
          <div className="landing-rise max-w-xl">
            <p className="font-[family-name:var(--font-display)] text-5xl font-semibold leading-[0.95] tracking-tight text-[var(--land-ink)] sm:text-6xl lg:text-7xl">
              Tech CV Builder
            </p>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--land-muted)] sm:text-lg">
              Shape a sharp tech résumé in minutes—pick a layout, refine with AI,
              export a clean A4 PDF.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/builder"
                className="rounded-md bg-[var(--land-accent)] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(15,118,110,0.28)] transition hover:bg-[var(--land-accent-deep)]"
              >
                Start building
              </Link>
              <a
                href="#templates"
                className="rounded-md border border-[var(--land-line)] bg-white/70 px-5 py-3 text-sm font-semibold text-[var(--land-ink)] backdrop-blur transition hover:bg-white"
              >
                Browse templates
              </a>
            </div>
          </div>

          <div className="landing-float relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden>
            <div className="landing-sheet absolute -right-2 top-6 h-[78%] w-[78%] rotate-6 rounded-sm bg-[#d7e3ec]/70 shadow-lg" />
            <div className="landing-sheet relative overflow-hidden rounded-sm border border-white/60 bg-[#f7fafc] shadow-[0_28px_60px_rgba(7,24,37,0.22)]">
              <div className="h-14 bg-[#0f4c81] px-5 py-3 text-white">
                <div className="h-3 w-28 rounded-sm bg-white/90" />
                <div className="mt-2 h-2 w-40 rounded-sm bg-white/45" />
              </div>
              <div className="space-y-3 px-5 py-5">
                <div className="h-2 w-16 rounded-sm bg-[#0f4c81]/80" />
                <div className="h-2 w-full rounded-sm bg-slate-200" />
                <div className="h-2 w-[92%] rounded-sm bg-slate-200" />
                <div className="h-2 w-14 rounded-sm bg-[#0f4c81]/80 pt-2" />
                <div className="grid grid-cols-[0.9fr_1.1fr] gap-3 pt-1">
                  <div className="space-y-2 rounded-sm bg-[#115e59] p-3">
                    <div className="h-2 w-12 rounded-sm bg-white/70" />
                    <div className="h-1.5 w-full rounded-sm bg-white/35" />
                    <div className="h-1.5 w-[80%] rounded-sm bg-white/35" />
                  </div>
                  <div className="space-y-2 py-1">
                    <div className="h-1.5 w-full rounded-sm bg-slate-200" />
                    <div className="h-1.5 w-[88%] rounded-sm bg-slate-200" />
                    <div className="h-1.5 w-[70%] rounded-sm bg-slate-200" />
                    <div className="h-1.5 w-full rounded-sm bg-slate-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--land-line)] bg-white/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--land-ink)] sm:text-4xl">
            Built for tech applications
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--land-muted)]">
            One focused path from blank page to PDF—no dashboard clutter, just the
            steps that matter for software résumés.
          </p>
          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Choose a layout",
                copy: "Start from ten professional designs tuned for engineering and product roles.",
              },
              {
                step: "02",
                title: "Fill and refine",
                copy: "Enter your story, lock fields with Edit/Done, then polish lines with Refine with AI.",
              },
              {
                step: "03",
                title: "Download the PDF",
                copy: "Export only the live preview sheet—templates and controls stay off the page.",
              },
            ].map((item) => (
              <li key={item.step} className="landing-rise-delay border-t border-[var(--land-line)] pt-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-[var(--land-accent)]">
                  {item.step}
                </p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--land-ink)]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--land-muted)]">
                  {item.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="templates" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--land-ink)] sm:text-4xl">
              Available Templates
            </h2>
            <p className="mt-3 text-[var(--land-muted)]">
              Select a design to open the builder with that template ready in the
              live preview.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CV_TEMPLATES.map((template) => (
              <Link
                key={template.id}
                href={`/builder?template=${template.id}`}
                className="group rounded-xl border border-[var(--land-line)] bg-white/80 p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--land-accent)]/40 hover:shadow-[0_16px_40px_rgba(7,24,37,0.1)]"
              >
                <div
                  className="mb-3 overflow-hidden rounded-lg border border-black/5"
                  style={{ backgroundColor: template.previewBars[2] }}
                >
                  <div
                    className="h-4 w-full transition group-hover:brightness-110"
                    style={{ backgroundColor: template.previewBars[0] }}
                  />
                  <div className="space-y-1.5 p-2.5">
                    <div
                      className="h-1.5 w-12 rounded-sm"
                      style={{ backgroundColor: template.previewBars[0] }}
                    />
                    <div
                      className="h-1.5 w-full rounded-sm"
                      style={{ backgroundColor: template.previewBars[1] }}
                    />
                    <div
                      className="h-1.5 w-[75%] rounded-sm"
                      style={{ backgroundColor: template.previewBars[1] }}
                    />
                    <div className="flex gap-1.5 pt-1">
                      <div
                        className="h-8 w-1/3 rounded-sm"
                        style={{
                          backgroundColor: template.previewBars[0],
                          opacity: 0.28,
                        }}
                      />
                      <div className="flex-1 space-y-1.5">
                        <div
                          className="h-1.5 w-full rounded-sm"
                          style={{ backgroundColor: template.previewBars[1] }}
                        />
                        <div
                          className="h-1.5 w-[65%] rounded-sm"
                          style={{ backgroundColor: template.previewBars[1] }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-sm font-semibold text-[var(--land-ink)]">
                  {template.name}
                </p>
                <p className="mt-1 text-xs leading-snug text-[var(--land-muted)]">
                  {template.blurb}
                </p>
                <p className="mt-3 text-xs font-semibold text-[var(--land-accent)]">
                  Use this template →
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/builder"
              className="inline-flex rounded-md border border-[var(--land-line)] bg-white px-5 py-3 text-sm font-semibold text-[var(--land-ink)] transition hover:border-[var(--land-accent)]/50"
            >
              Open builder without a preset
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--land-line)] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 text-sm text-[var(--land-muted)] sm:px-8">
          <p className="font-[family-name:var(--font-display)] font-semibold text-[var(--land-ink)]">
            Tech CV Builder
          </p>
          <p>Drafts stay in your browser. PDF exports the preview only.</p>
        </div>
      </footer>
    </div>
  );
}
