import Link from "next/link";
import { CV_TEMPLATES } from "@/lib/templates";

export function LandingPage() {
  const runway = [...CV_TEMPLATES, ...CV_TEMPLATES];

  return (
    <div className="landing relative min-h-screen overflow-x-hidden text-[var(--land-ink)]">
      <div aria-hidden className="landing-grain absolute inset-0 z-0" />

      <header className="relative z-20 border-b border-[var(--land-line)]/70 bg-white/75 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <p className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight sm:text-xl">
            Tech CV Builder
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#templates"
              className="hidden text-sm font-medium text-[var(--land-muted)] transition hover:text-[var(--land-ink)] sm:inline"
            >
              Templates
            </a>
            <Link
              href="/builder"
              className="rounded-lg bg-[var(--land-ink)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-black"
            >
              Open builder
            </Link>
          </div>
        </nav>
      </header>

      {/* Type-led cinematic hero + full-bleed CV plane */}
      <section className="landing-mesh relative isolate overflow-hidden">
        <div
          aria-hidden
          className="landing-grid-fade absolute inset-0 -z-10 opacity-70"
        />

        <div className="mx-auto flex min-h-[58vh] max-w-6xl flex-col justify-end px-5 pb-10 pt-16 sm:min-h-[52vh] sm:px-8 sm:pb-12 sm:pt-20 lg:pt-24">
          <div className="landing-rise max-w-3xl">
            <p className="font-[family-name:var(--font-display)] text-5xl font-semibold leading-[0.92] tracking-[-0.04em] text-[var(--land-ink)] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              Tech CV Builder
            </p>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--land-muted)] sm:text-lg">
              Shape a sharp tech résumé in minutes—pick a layout, refine with AI,
              export a clean A4 PDF.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/builder"
                className="rounded-lg bg-[var(--land-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--land-accent-deep)]"
              >
                Start building
              </Link>
              <a
                href="#templates"
                className="rounded-lg border border-[var(--land-line)] bg-white px-5 py-3 text-sm font-semibold text-[var(--land-ink)] transition hover:border-[var(--land-accent)]/40"
              >
                Browse templates
              </a>
            </div>
          </div>
        </div>

        <div className="landing-hero-visual relative mx-auto max-w-6xl px-5 pb-0 sm:px-8">
          <div className="relative h-[38vh] min-h-[280px] overflow-hidden sm:h-[42vh]">
            <div
              aria-hidden
              className="landing-sheet absolute left-1/2 top-6 w-[min(92%,720px)] -translate-x-1/2 overflow-hidden rounded-t-md border border-[var(--land-line)] bg-white sm:top-4"
            >
              <div className="flex items-end justify-between bg-[#0b1220] px-6 py-5 text-white sm:px-8 sm:py-6">
                <div>
                  <div className="h-4 w-40 rounded-sm bg-white/95 sm:h-[18px] sm:w-48" />
                  <div className="mt-2.5 h-2 w-52 rounded-sm bg-[#60a5fa]/70 sm:w-60" />
                </div>
                <div className="h-12 w-12 rounded-md border border-white/25 bg-[#2563eb]/35 sm:h-14 sm:w-14" />
              </div>
              <div className="grid grid-cols-[0.32fr_0.68fr]">
                <div className="space-y-3 bg-[#111827] px-4 py-5 sm:px-5">
                  <div className="h-2 w-14 rounded-sm bg-[#60a5fa]" />
                  <div className="h-1.5 w-full rounded-sm bg-white/25" />
                  <div className="h-1.5 w-[85%] rounded-sm bg-white/25" />
                  <div className="h-1.5 w-[70%] rounded-sm bg-white/25" />
                  <div className="mt-2 h-2 w-12 rounded-sm bg-[#60a5fa]" />
                  <div className="h-1.5 w-full rounded-sm bg-white/20" />
                  <div className="h-1.5 w-[78%] rounded-sm bg-white/20" />
                </div>
                <div className="space-y-4 bg-[#f8fafc] px-4 py-5 sm:px-6">
                  <div className="h-2 w-24 rounded-sm bg-[#2563eb]" />
                  <div className="h-1.5 w-full rounded-sm bg-slate-200" />
                  <div className="h-1.5 w-[92%] rounded-sm bg-slate-200" />
                  <div className="h-1.5 w-[80%] rounded-sm bg-slate-200" />
                  <div className="h-2 w-28 rounded-sm bg-[#2563eb]" />
                  <div className="h-1.5 w-full rounded-sm bg-slate-200" />
                  <div className="h-1.5 w-[88%] rounded-sm bg-slate-200" />
                  <div className="h-1.5 w-[70%] rounded-sm bg-slate-200" />
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--land-line)] bg-[#f8fafc] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Built for tech applications
            </h2>
            <p className="mt-4 text-[var(--land-muted)]">
              One focused path from blank page to PDF—no dashboard clutter, just the
              steps that matter for software résumés.
            </p>
          </div>

          <div className="landing-rise-delay mt-14 grid gap-0 md:grid-cols-3">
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
            ].map((item, index) => (
              <div
                key={item.step}
                className={`px-0 py-8 md:px-6 md:py-0 ${
                  index > 0 ? "border-t border-[var(--land-line)] md:border-l md:border-t-0" : ""
                }`}
              >
                <p className="text-xs font-semibold tracking-[0.22em] text-[var(--land-accent)]">
                  {item.step}
                </p>
                <p className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
                  {item.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--land-muted)]">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="templates" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="landing-rise-late flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Available Templates
              </h2>
              <p className="mt-4 text-[var(--land-muted)]">
                Select a design to open the builder with that template ready in the
                live preview.
              </p>
            </div>
            <Link
              href="/builder"
              className="text-sm font-semibold text-[var(--land-accent)] hover:text-[var(--land-accent-deep)]"
            >
              Open without a preset →
            </Link>
          </div>
        </div>

        <div className="landing-marquee-wrap relative mt-12 overflow-hidden">
          <div className="landing-marquee flex w-max gap-5 px-5 sm:gap-6">
            {runway.map((template, index) => (
              <Link
                key={`${template.id}-${index}`}
                href={`/builder?template=${template.id}`}
                className="group block w-[200px] shrink-0 sm:w-[220px]"
                tabIndex={index >= CV_TEMPLATES.length ? -1 : undefined}
                aria-hidden={index >= CV_TEMPLATES.length ? true : undefined}
              >
                <div
                  className="aspect-[210/297] overflow-hidden border border-[var(--land-line)] bg-white transition duration-300 group-hover:-translate-y-1 group-hover:border-[var(--land-accent)]/45"
                  style={{ backgroundColor: template.previewBars[2] }}
                >
                  <div
                    className="h-[13%] w-full"
                    style={{ backgroundColor: template.previewBars[0] }}
                  />
                  <div className="space-y-2 p-3.5">
                    <div
                      className="h-1.5 w-12 rounded-sm"
                      style={{ backgroundColor: template.previewBars[0] }}
                    />
                    <div
                      className="h-1.5 w-full rounded-sm"
                      style={{ backgroundColor: template.previewBars[1] }}
                    />
                    <div
                      className="h-1.5 w-[76%] rounded-sm"
                      style={{ backgroundColor: template.previewBars[1] }}
                    />
                    <div className="flex gap-2 pt-2">
                      <div
                        className="h-14 w-1/3 rounded-sm"
                        style={{
                          backgroundColor: template.previewBars[0],
                          opacity: 0.28,
                        }}
                      />
                      <div className="flex-1 space-y-1.5 pt-1">
                        <div
                          className="h-1.5 w-full rounded-sm"
                          style={{ backgroundColor: template.previewBars[1] }}
                        />
                        <div
                          className="h-1.5 w-[85%] rounded-sm"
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
                <p className="mt-3 text-sm font-semibold">{template.name}</p>
                <p className="mt-1 text-xs text-[var(--land-muted)]">{template.blurb}</p>
              </Link>
            ))}
          </div>
        </div>

      </section>

      <section className="border-t border-[var(--land-line)] bg-[var(--land-ink)] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
              Ship a cleaner CV today
            </p>
            <p className="mt-3 text-sm text-white/60 sm:text-base">
              Drafts stay in your browser. PDF exports the preview only.
            </p>
          </div>
          <Link
            href="/builder"
            className="rounded-lg bg-[var(--land-accent)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--land-accent-deep)]"
          >
            Start building
          </Link>
        </div>
      </section>

      <footer className="border-t border-[var(--land-line)] bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 text-sm text-[var(--land-muted)] sm:px-8">
          <p className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--land-ink)]">
            Tech CV Builder
          </p>
          <p>Modern templates for software résumés.</p>
        </div>
      </footer>
    </div>
  );
}
