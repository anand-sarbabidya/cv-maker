import Link from "next/link";
import { TcbLogo } from "@/components/TcbLogo";

type Props = {
  variant?: "landing" | "builder";
};

export function SiteHeader({ variant = "landing" }: Props) {
  return (
    <header className="site-header relative z-30 border-b border-[var(--line)] bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5"
          aria-label="TCB home — Tech CV Builder"
        >
          <TcbLogo className="h-9 w-9 transition group-hover:opacity-90" />
          <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.14em] text-[var(--ink)]">
            TCB
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          {variant === "landing" ? (
            <>
              <a
                href="#templates"
                className="hidden text-sm font-medium text-[var(--muted)] transition hover:text-[var(--ink)] sm:inline"
              >
                Templates
              </a>
              <Link
                href="/builder"
                className="rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)]"
              >
                Open builder
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/"
                className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--ink)]"
              >
                Home
              </Link>
              <Link
                href="/#templates"
                className="hidden text-sm font-medium text-[var(--muted)] transition hover:text-[var(--ink)] sm:inline"
              >
                Templates
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
