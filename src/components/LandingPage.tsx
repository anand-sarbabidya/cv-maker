import Link from "next/link";
import { CV_TEMPLATES } from "@/lib/templates";

export function LandingPage() {
  return (
    <div className="landing relative min-h-screen overflow-x-hidden text-[var(--land-ink)]">
      <div aria-hidden className="landing-grain absolute inset-0 z-0" />

      <nav className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <p className="font-[family-name:var(--font-display)] text-xl tracking-tight text-[var(--land-ink)] sm:text-2xl">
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
            className="rounded-lg bg-[var(--land-accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--land-accent-deep)]"
            style={{
              boxShadow:
                "0 1px 0 rgba(255,255,255,0.14) inset, 0 10px 24px rgba(111,82,46,0.28)",
            }}
          >
            Open builder
          </Link>
        </div>
      </nav>

      <section className="relative isolate min-h-[calc(100vh-4.75rem)] overflow-hidden">
        <div aria-hidden className="landing-hero-plane absolute inset-0 -z-10" />
        <div
          aria-hidden
          className="landing-glow absolute -right-24 top-16 -z-10 h-[420px] w-[420px] rounded-[40%] bg-[radial-gradient(circle,rgba(143,107,61,0.2),transparent_68%)] blur-2xl"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24 lg:pt-10">
          <div className="landing-rise relative z-10 max-w-xl">
            <p className="font-[family-name:var(--font-display)] text-[3.35rem] leading-[0.92] tracking-[-0.03em] text-[var(--land-ink)] sm:text-6xl lg:text-[4.75rem]">
              Tech CV Builder
            </p>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--land-muted)] sm:text-lg">
              Shape a sharp tech résumé in minutes—pick a layout, refine with AI,
              export a clean A4 PDF.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/builder"
                className="rounded-lg bg-[var(--land-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--land-accent-deep)]"
                style={{
                  boxShadow:
                    "0 1px 0 rgba(255,255,255,0.14) inset, 0 14px 32px rgba(111,82,46,0.3)",
                }}
              >
                Start building
              </Link>
              <a
                href="#templates"
                className="rounded-lg border border-[var(--land-line)] bg-[var(--land-surface)] px-5 py-3 text-sm font-semibold text-[var(--land-ink)] backdrop-blur-md transition hover:bg-white"
              >
                Browse templates
              </a>
            </div>
          </div>

          <div
            className="landing-float relative mx-auto w-full max-w-md lg:max-w-none"
            aria-hidden
          >
            <div className="landing-sheet absolute -right-3 top-8 h-[76%] w-[78%] rotate-[7deg] rounded-md bg-[#ddd6cb]/55" />
            <div
              className="landing-sheet relative overflow-hidden rounded-md border border-white/70 bg-[#fafafa]"
              style={{ boxShadow: "0 28px 64px rgba(16,17,20,0.18)" }}
            >
              <div className="flex items-end justify-between bg-[#17181c] px-5 py-4 text-white">
                <div>
                  <div className="h-3.5 w-32 rounded-sm bg-white/95" />
                  <div className="mt-2 h-2 w-44 rounded-sm bg-white/40" />
                </div>
                <div className="h-12 w-12 rounded-md border-2 border-[#c4a574]/55 bg-[#c4a574]/20" />
              </div>
              <div className="space-y-3.5 px-5 py-5">
                <div className="h-2 w-20 rounded-sm bg-[#8f6b3d]/90" />
                <div className="h-2 w-full rounded-sm bg-neutral-200/90" />
                <div className="h-2 w-[94%] rounded-sm bg-neutral-200/90" />
                <div className="h-2 w-16 rounded-sm bg-[#8f6b3d]/90 pt-1" />
                <div className="grid grid-cols-[0.85fr_1.15fr] gap-3 pt-1">
                  <div className="space-y-2 rounded-md bg-[#1a1b1f] p-3.5">
                    <div className="h-2 w-14 rounded-sm bg-[#c4a574]/85" />
                    <div className="h-1.5 w-full rounded-sm bg-white/30" />
                    <div className="h-1.5 w-[82%] rounded-sm bg-white/30" />
                    <div className="mt-2 h-1.5 w-full rounded-sm bg-white/25" />
                    <div className="h-1.5 w-[70%] rounded-sm bg-white/25" />
                  </div>
                  <div className="space-y-2 py-1">
                    <div className="h-1.5 w-full rounded-sm bg-neutral-200" />
                    <div className="h-1.5 w-[90%] rounded-sm bg-neutral-200" />
                    <div className="h-1.5 w-[72%] rounded-sm bg-neutral-200" />
                    <div className="h-1.5 w-full rounded-sm bg-neutral-200" />
                    <div className="h-1.5 w-[84%] rounded-sm bg-neutral-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-y border-[var(--land-line)]/80 bg-white/50 py-16 backdrop-blur-sm sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--land-ink)] sm:text-4xl">
            Built for tech applications
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--land-muted)]">
            One focused path from blank page to PDF—no dashboard clutter, just the
            steps that matter for software résumés.
          </p>
          <ol className="mt-12 grid gap-10 sm:grid-cols-3">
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
                className="landing-rise-delay border-t border-[var(--land-line)] pt-6"
              >
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--land-accent)]">
                  {item.step}
                </p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-2xl tracking-tight text-[var(--land-ink)]">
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
          <div className="landing-rise-late max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--land-ink)] sm:text-4xl">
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
                className="group rounded-xl border border-[var(--land-line)] bg-white/75 p-3 transition duration-300 hover:-translate-y-1 hover:border-[var(--land-accent)]/35 hover:bg-white"
                style={{ boxShadow: "0 10px 28px rgba(11,18,32,0.05)" }}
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
                <p className="mt-3 text-xs font-semibold text-[var(--land-accent)] transition group-hover:translate-x-0.5">
                  Use this template →
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/builder"
              className="inline-flex rounded-lg border border-[var(--land-line)] bg-white/80 px-5 py-3 text-sm font-semibold text-[var(--land-ink)] backdrop-blur transition hover:border-[var(--land-accent)]/45 hover:bg-white"
            >
              Open builder without a preset
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--land-line)]/80 py-9">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 text-sm text-[var(--land-muted)] sm:px-8">
          <p className="font-[family-name:var(--font-display)] text-lg tracking-tight text-[var(--land-ink)]">
            Tech CV Builder
          </p>
          <p>Drafts stay in your browser. PDF exports the preview only.</p>
        </div>
      </footer>
    </div>
  );
}
