"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { BookOpen, Briefcase, GraduationCap, Rocket, Sparkles, Trophy, type LucideIcon } from "lucide-react";
import { CHAPTERS, KIND_LABEL, type ChapterKind } from "@/lib/career";

export const KIND_ICON: Record<ChapterKind, LucideIcon> = {
  study: GraduationCap,
  work: Briefcase,
  win: Trophy,
  teach: BookOpen,
  side: Rocket,
  now: Sparkles,
};

export function useIsDark() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && resolvedTheme === "dark";
}

export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduce;
}

export function scrollToProgress(el: HTMLElement | null, progress: number) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  const distance = el.offsetHeight - window.innerHeight;
  window.scrollTo({ top: top + distance * progress, behavior: "smooth" });
}

const DIRECTIONS = [
  { href: "/career-odyssey/heartbeat", key: "A", label: "Heartbeat" },
  { href: "/career-odyssey/list", key: "B", label: "Index" },
  { href: "/career-odyssey/deck", key: "C", label: "Deck" },
];

export function DirectionSwitcher() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Career Odyssey directions"
      className="fixed bottom-4 left-4 z-[60] flex items-center gap-1 rounded-full border border-[#18280E]/15 bg-white/90 p-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#090F05] shadow-sm backdrop-blur dark:border-white/15 dark:bg-black/70 dark:text-zinc-200"
    >
      <span className="hidden px-2 text-[#4A5B38] sm:inline dark:text-zinc-500">Preview</span>
      {DIRECTIONS.map((d) => {
        const active = pathname === d.href;
        return (
          <Link
            key={d.href}
            href={d.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-3 py-1.5 transition-colors ${
              active
                ? "bg-[#18280E] text-[#B2EB76] dark:bg-white dark:text-black"
                : "hover:bg-[#18280E]/[0.06] dark:hover:bg-white/10"
            }`}
          >
            <span className="sm:hidden">{d.key}</span>
            <span className="hidden sm:inline">
              {d.key} · {d.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export function KindBadge({ kind, className = "" }: { kind: ChapterKind; className?: string }) {
  const Icon = KIND_ICON[kind];
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A5B38] dark:text-violet-300/80 ${className}`}
    >
      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
      {KIND_LABEL[kind]}
    </span>
  );
}

export function ChapterListStatic({ srOnly = false }: { srOnly?: boolean }) {
  return (
    <ol className={srOnly ? "sr-only" : "mx-auto max-w-3xl divide-y divide-[var(--border)] px-6 pb-24"}>
      {CHAPTERS.map((c) => (
        <li key={c.id} className={srOnly ? "" : "grid gap-4 py-10 md:grid-cols-[8rem,1fr]"}>
          <p className={srOnly ? "" : "font-mono text-sm text-[var(--muted)]"}>{c.period}</p>
          <div>
            <h3 className={srOnly ? "" : "text-2xl font-semibold text-[var(--foreground)]"}>
              {c.role}
              {c.org !== c.role && <span className={srOnly ? "" : "font-normal text-[var(--muted)]"}> · {c.org}</span>}
            </h3>
            <p className={srOnly ? "" : "mt-2 text-[var(--muted)]"}>{c.summary}</p>
            {c.points.length > 0 && (
              <ul className={srOnly ? "" : "mt-4 space-y-2 text-[var(--foreground)]/80"}>
                {c.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            {!srOnly && c.images.length > 0 && (
              <div className="mt-6 flex gap-3 overflow-x-auto">
                {c.images.map((img) => (
                  <div key={img.src} className="relative h-48 shrink-0 overflow-hidden rounded-lg border border-[var(--border)]" style={{ aspectRatio: `${img.w} / ${img.h}` }}>
                    <Image src={img.src} alt={img.alt} fill sizes="300px" className="object-cover object-top" />
                  </div>
                ))}
              </div>
            )}
            {!srOnly && c.href && (
              <Link href={c.href} className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.12em] text-[var(--foreground)] underline underline-offset-4">
                {c.linkLabel ?? "Read more"} →
              </Link>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function OdysseyOutro() {
  return (
    <section className="relative border-t border-[var(--border)] bg-[var(--background)] px-6 py-24 md:py-32">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <KindBadge kind="now" />
          <h2 className="mt-4 text-5xl leading-[0.95] text-[var(--foreground)] md:text-7xl">Next chapter?</h2>
          <p className="mt-4 max-w-md text-lg text-[var(--muted)]">
            I’m open to full-time roles and freelance work. Say hi if you’re building something.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:oswaluxd@gmail.com"
            className="rounded-full bg-[#18280E] px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#B2EB76] transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-black"
          >
            Email me
          </a>
          <a
            href="/r"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#18280E]/25 px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#090F05] transition-colors hover:bg-[#18280E]/[0.05] dark:border-white/25 dark:text-white dark:hover:bg-white/10"
          >
            Resume
          </a>
          <Link
            href="/work"
            className="rounded-full border border-[#18280E]/25 px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#090F05] transition-colors hover:bg-[#18280E]/[0.05] dark:border-white/25 dark:text-white dark:hover:bg-white/10"
          >
            Work
          </Link>
        </div>
      </div>
    </section>
  );
}
