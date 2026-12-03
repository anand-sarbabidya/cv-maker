import Link from "next/link";
import { CV_TEMPLATES } from "@/lib/templates";

export function LandingPage() {
  return (
    <div className="landing relative min-h-screen overflow-x-hidden text-[var(--land-ink)]">
      <div aria-hidden className="landing-grain absolute inset-0 z-0" />

      <header className="absolute inset-x-0 top-0 z-30">
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <p className="font-[family-name:var(--font-display)] text-lg tracking-tight text-[var(--land-ink)] sm:text-xl">
            Tech CV Builder
          </p>
          <div className="flex items-center gap-5">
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

      {/* Split-atelier hero: copy left, edge-to-edge CV plane right */}
      <section className="relative isolate min-h-screen lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="landing-hero-copy relative z-10 flex flex-col justify-center px-5 pb-14 pt-28 sm:px-8 lg:px-10 lg:pb-20 lg:pt-24 xl:pl-16">
          <div className="landing-rise max-w-xl">
            <p className="font-[family-name:var(--font-display)] text-[3.6rem] leading-[0.9] tracking-[-0.035em] text-[var(--land-ink)] sm:text-6xl lg:text-[5.25rem] xl:text-[5.75rem]">
              Tech CV Builder
            </p>
            <p className="mt-7 max-w-md text-base leading-relaxed text-[var(--land-muted)] sm:text-lg">
              Shape a sharp tech résumé in minutes—pick a layout, refine with AI,
              export a clean A4 PDF.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/builder"
                className="rounded-lg bg-[var(--land-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--land-accent-deep)]"
              >
                Start building
              </Link>
              <a
                href="#templates"
                className="rounded-lg border border-[var(--land-line)] bg-white/60 px-5 py-3 text-sm font-semibold text-[var(--land-ink)] backdrop-blur transition hover:bg-white"
              >
                Browse templates
              </a>
            </div>
          </div>
        </div>

        <div
          className="landing-hero-stage relative min-h-[58vh] overflow-hidden lg:min-h-screen"
          aria-hidden
        >
          <div className="landing-hero-plane absolute inset-0" />
          <div className="landing-sheet-pan absolute inset-y-0 right-0 w-[118%] max-w-none sm:w-[108%] lg:w-[115%]">
            <div className="landing-sheet absolute inset-4 overflow-hidden rounded-sm bg-[#fbfbfa] sm:inset-6 lg:inset-y-10 lg:right-0 lg:left-8 xl:left-12">
              <div className="flex h-full min-h-[420px] flex-col lg:min-h-0">
                <div className="flex items-end justify-between bg-[#141518] px-6 py-5 text-white sm:px-8 sm:py-7">
                  <div>
                    <div className="h-4 w-40 rounded-sm bg-white/95 sm:h-5 sm:w-48" />
                    <div className="mt-3 h-2.5 w-56 rounded-sm bg-[#c4a574]/70 sm:w-64" />
                  </div>
                  <div className="h-14 w-14 rounded-md border border-[#c4a574]/45 bg-[#c4a574]/15 sm:h-16 sm:w-16" />
                </div>
                <div className="grid flex-1 grid-cols-[0.34fr_0.66fr] gap-0">
                  <div className="space-y-4 bg-[#1a1b1f] px-4 py-5 sm:px-5 sm:py-7">
                    <div className="h-2 w-16 rounded-sm bg-[#c4a574]" />
                    <div className="space-y-2">
                      <div className="h-1.5 w-full rounded-sm bg-white/25" />
                      <div className="h-1.5 w-[88%] rounded-sm bg-white/25" />
                      <div className="h-1.5 w-[70%] rounded-sm bg-white/25" />
                    </div>
                    <div className="h-2 w-14 rounded-sm bg-[#c4a574] pt-2" />
                    <div className="space-y-2">
                      <div className="h-1.5 w-full rounded-sm bg-white/22" />
                      <div className="h-1.5 w-[78%] rounded-sm bg-white/22" />
                      <div className="h-1.5 w-[92%] rounded-sm bg-white/22" />
                      <div className="h-1.5 w-[64%] rounded-sm bg-white/22" />
                    </div>
                    <div className="h-2 w-16 rounded-sm bg-[#c4a574]" />
                    <div className="space-y-2">
                      <div className="h-1.5 w-full rounded-sm bg-white/22" />
                      <div className="h-1.5 w-[84%] rounded-sm bg-white/22" />
                    </div>
                  </div>
                  <div className="space-y-5 bg-[#f7f6f3] px-4 py-5 sm:px-6 sm:py-7">
                    <div>
                      <div className="h-2 w-24 rounded-sm bg-[#8f6b3d]" />
                      <div className="mt-3 space-y-2">
                        <div className="h-1.5 w-full rounded-sm bg-neutral-300/80" />
                        <div className="h-1.5 w-[94%] rounded-sm bg-neutral-300/80" />
                        <div className="h-1.5 w-[86%] rounded-sm bg-neutral-300/80" />
                      </div>
                    </div>
                    <div>
                      <div className="h-2 w-28 rounded-sm bg-[#8f6b3d]" />
                      <div className="mt-3 space-y-3">
                        <div className="space-y-2 border-l-2 border-[#8f6b3d]/35 pl-3">
                          <div className="h-1.5 w-40 rounded-sm bg-neutral-400/70" />
                          <div className="h-1.5 w-full rounded-sm bg-neutral-300/75" />
                          <div className="h-1.5 w-[90%] rounded-sm bg-neutral-300/75" />
                        </div>
                        <div className="space-y-2 border-l-2 border-[#8f6b3d]/35 pl-3">
                          <div className="h-1.5 w-36 rounded-sm bg-neutral-400/70" />
                          <div className="h-1.5 w-[96%] rounded-sm bg-neutral-300/75" />
                          <div className="h-1.5 w-[80%] rounded-sm bg-neutral-300/75" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="h-2 w-20 rounded-sm bg-[#8f6b3d]" />
                      <div className="mt-3 space-y-2">
                        <div className="h-1.5 w-full rounded-sm bg-neutral-300/80" />
                        <div className="h-1.5 w-[72%] rounded-sm bg-neutral-300/80" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-y border-[var(--land-line)] bg-[#fafaf9] py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--land-ink)] sm:text-5xl">
              Built for tech applications
            </h2>
            <p className="mt-4 text-[var(--land-muted)]">
              One focused path from blank page to PDF—no dashboard clutter, just the
              steps that matter for software résumés.
            </p>
          </div>

          <ol className="landing-rise-delay mt-14 divide-y divide-[var(--land-line)] border-y border-[var(--land-line)]">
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
              <li
                key={item.step}
                className="grid gap-3 py-8 sm:grid-cols-[5rem_minmax(0,0.85fr)_minmax(0,1.2fr)] sm:items-baseline sm:gap-8"
              >
                <p className="font-[family-name:var(--font-display)] text-3xl text-[var(--land-accent)]">
                  {item.step}
                </p>
                <p className="font-[family-name:var(--font-display)] text-2xl tracking-tight text-[var(--land-ink)] sm:text-3xl">
                  {item.title}
                </p>
                <p className="text-sm leading-relaxed text-[var(--land-muted)] sm:text-base">
                  {item.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="templates" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="landing-rise-late flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--land-ink)] sm:text-5xl">
                Available Templates
              </h2>
              <p className="mt-4 text-[var(--land-muted)]">
                Select a design to open the builder with that template ready in the
                live preview.
              </p>
            </div>
            <Link
              href="/builder"
              className="text-sm font-semibold text-[var(--land-accent)] transition hover:text-[var(--land-accent-deep)]"
            >
              Open builder without a preset →
            </Link>
          </div>
        </div>

        <div className="landing-runway mt-12 overflow-x-auto pb-4">
          <div className="mx-auto flex w-max gap-5 px-5 sm:gap-6 sm:px-8 lg:px-10">
            {CV_TEMPLATES.map((template) => (
              <Link
                key={template.id}
                href={`/builder?template=${template.id}`}
                className="group block w-[220px] shrink-0 sm:w-[240px]"
              >
                <div
                  className="landing-template-sheet aspect-[210/297] overflow-hidden border border-[var(--land-line)] bg-white transition duration-300 group-hover:-translate-y-1.5 group-hover:border-[var(--land-accent)]/40"
                  style={{ backgroundColor: template.previewBars[2] }}
                >
                  <div
                    className="h-[14%] w-full transition group-hover:brightness-110"
                    style={{ backgroundColor: template.previewBars[0] }}
                  />
                  <div className="space-y-2 p-4">
                    <div
                      className="h-1.5 w-14 rounded-sm"
                      style={{ backgroundColor: template.previewBars[0] }}
                    />
                    <div
                      className="h-1.5 w-full rounded-sm"
                      style={{ backgroundColor: template.previewBars[1] }}
                    />
                    <div
                      className="h-1.5 w-[78%] rounded-sm"
                      style={{ backgroundColor: template.previewBars[1] }}
                    />
                    <div className="flex gap-2 pt-3">
                      <div
                        className="h-16 w-[32%] rounded-sm"
                        style={{
                          backgroundColor: template.previewBars[0],
                          opacity: 0.28,
                        }}
                      />
                      <div className="flex-1 space-y-2 pt-1">
                        <div
                          className="h-1.5 w-full rounded-sm"
                          style={{ backgroundColor: template.previewBars[1] }}
                        />
                        <div
                          className="h-1.5 w-[90%] rounded-sm"
                          style={{ backgroundColor: template.previewBars[1] }}
                        />
                        <div
                          className="h-1.5 w-[70%] rounded-sm"
                          style={{ backgroundColor: template.previewBars[1] }}
                        />
                        <div
                          className="h-1.5 w-full rounded-sm"
                          style={{ backgroundColor: template.previewBars[1] }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm font-semibold text-[var(--land-ink)]">
                  {template.name}
                </p>
                <p className="mt-1 text-xs leading-snug text-[var(--land-muted)]">
                  {template.blurb}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--land-line)] bg-[#141518] px-5 py-16 text-[#f5f4f1] sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-[family-name:var(--font-display)] text-4xl tracking-tight sm:text-5xl">
              Ready when you are
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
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

      <footer className="border-t border-[var(--land-line)] bg-[#fafaf9] py-8">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 text-sm text-[var(--land-muted)] sm:px-8 lg:px-10">
          <p className="font-[family-name:var(--font-display)] text-lg tracking-tight text-[var(--land-ink)]">
            Tech CV Builder
          </p>
          <p>Built for software résumés that need to look finished fast.</p>
        </div>
      </footer>
    </div>
  );
}
