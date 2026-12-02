"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { ErrorBoundary } from "react-error-boundary";
import { ArrowUpRight } from "lucide-react";
import { CHAPTERS } from "@/lib/career";
import { LineCard } from "@/components/LineGraphics";
import {
  ChapterListStatic,
  DirectionSwitcher,
  KindBadge,
  OdysseyOutro,
  scrollToProgress,
  useIsDark,
  usePrefersReducedMotion,
} from "./shared";

const HeartbeatScene = dynamic(() => import("./HeartbeatScene").then((m) => m.HeartbeatScene), { ssr: false });

const N = CHAPTERS.length;
const INTRO = 0.7;

function Corners() {
  const base = "absolute h-2.5 w-2.5 border-[#18280E]/60 dark:border-white/50";
  return (
    <>
      <span aria-hidden="true" className={`${base} -left-px -top-px border-l border-t`} />
      <span aria-hidden="true" className={`${base} -right-px -top-px border-r border-t`} />
      <span aria-hidden="true" className={`${base} -bottom-px -left-px border-b border-l`} />
      <span aria-hidden="true" className={`${base} -bottom-px -right-px border-b border-r`} />
    </>
  );
}

function StaticPage() {
  return (
    <main className="bg-[var(--background)] pt-32">
      <header className="mx-auto max-w-3xl px-6 pb-8">
        <h1 className="text-5xl text-[var(--foreground)] md:text-7xl">Career Odyssey</h1>
        <p className="mt-4 text-lg text-[var(--muted)]">From 2018 to now, one step at a time.</p>
      </header>
      <ChapterListStatic />
    </main>
  );
}

export function HeartbeatOdyssey() {
  const reduce = usePrefersReducedMotion();
  const isDark = useIsDark();
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, (t) => t * (N - 1 + INTRO) - INTRO);
  const progress = useSpring(raw, { stiffness: 90, damping: 26, mass: 0.7 });
  const [active, setActive] = useState(0);
  const [intro, setIntro] = useState(true);

  useMotionValueEvent(progress, "change", (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.round(v)));
    setActive((prev) => (prev === i ? prev : i));
    const isIntro = v < -0.35;
    setIntro((prev) => (prev === isIntro ? prev : isIntro));
  });

  const jumpTo = (i: number) => scrollToProgress(sectionRef.current, (i + INTRO) / (N - 1 + INTRO));
  const onOpen = (i: number) => {
    const href = CHAPTERS[i].href;
    if (href) router.push(href);
  };

  if (reduce) {
    return (
      <>
        <StaticPage />
        <DirectionSwitcher />
      </>
    );
  }

  const chapter = CHAPTERS[active];

  return (
    <>
      <section ref={sectionRef} aria-label="Career Odyssey" className="relative" style={{ height: `${(N + 1) * 100}vh` }}>
        <h1 className="sr-only">Career Odyssey</h1>
        <ChapterListStatic srOnly />

        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#F4FAED] dark:bg-black">
          <ErrorBoundary fallback={<div className="absolute inset-0 overflow-y-auto pt-28"><ChapterListStatic /></div>}>
            <HeartbeatScene progress={progress} isDark={isDark} onOpen={onOpen} />
          </ErrorBoundary>

          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#F4FAED] to-transparent dark:from-black" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#F4FAED] to-transparent dark:from-black" />

          <div className="pointer-events-none absolute right-4 top-24 hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5B38] sm:block md:right-8 dark:text-zinc-400">
            <LineCard
              tone={isDark ? "dark" : "light"}
              label={intro ? "Ready" : `Beat ${String(active + 1).padStart(2, "0")} / ${N}`}
              value={intro ? "Scroll to start" : chapter.period}
            />
          </div>

          <AnimatePresence>
            {intro && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30, transition: { duration: 0.4 } }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute left-6 top-1/2 max-w-xl -translate-y-1/2 md:left-12"
              >
                <KindBadge kind="now" className="!text-[#4A5B38] dark:!text-violet-300/80" />
                <h2 className="mt-4 text-6xl leading-[0.92] text-[#090F05] md:text-8xl dark:text-white">
                  Career
                  <br />
                  Odyssey
                </h2>
                <p className="mt-6 max-w-sm text-lg text-[#4A5B38] dark:text-zinc-400">
                  From 2018 to now, one beat at a time. Scroll to follow the line.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {!intro && (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, x: -24, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: 16, filter: "blur(6px)", transition: { duration: 0.2 } }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                aria-live="polite"
                className="absolute inset-x-4 bottom-20 max-h-[46svh] overflow-y-auto border border-[#18280E]/20 bg-white/85 p-5 backdrop-blur-[3px] md:inset-x-auto md:bottom-auto md:left-10 md:top-1/2 md:max-h-[70svh] md:w-[400px] md:-translate-y-1/2 md:p-7 dark:border-white/20 dark:bg-black/60 dark:backdrop-blur"
              >
                <Corners />
                <div className="flex items-center justify-between gap-3">
                  <KindBadge kind={chapter.kind} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A5B38] dark:text-zinc-400">{chapter.period}</span>
                </div>
                <h2 className="mt-4 text-6xl leading-none text-[#090F05] md:text-7xl dark:text-white">{chapter.year}</h2>
                <h3 className="mt-4 text-xl font-semibold leading-snug text-[#090F05] dark:text-white">{chapter.role}</h3>
                {chapter.org !== chapter.role && <p className="text-[15px] text-[#4A5B38] dark:text-zinc-400">{chapter.org}</p>}
                <p className="mt-3 text-[15px] leading-relaxed text-[#090F05]/80 dark:text-zinc-300">{chapter.summary}</p>
                {chapter.points.length > 0 && (
                  <ul className="mt-4 hidden divide-y divide-[#18280E]/10 border-t border-[#18280E]/10 sm:block dark:divide-white/10 dark:border-white/10">
                    {chapter.points.map((pt) => (
                      <li key={pt} className="py-2 text-sm leading-relaxed text-[#090F05]/75 dark:text-zinc-400">
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
                {chapter.href && (
                  <Link
                    href={chapter.href}
                    className="mt-5 inline-flex items-center gap-1.5 bg-[#18280E] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B2EB76] transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-black"
                  >
                    {chapter.linkLabel ?? "Read more"}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                )}
              </motion.article>
            )}
          </AnimatePresence>

          <nav aria-label="Jump to a year" className="absolute inset-x-0 bottom-6 flex justify-center px-4">
            <ol className="flex max-w-full items-end gap-1 overflow-x-auto rounded-full border border-[#18280E]/15 bg-white/80 px-3 py-2 backdrop-blur dark:border-white/15 dark:bg-black/60">
              {CHAPTERS.map((c, i) => {
                const isActive = !intro && i === active;
                const passed = !intro && i < active;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => jumpTo(i)}
                      aria-label={`${c.period}: ${c.role}`}
                      aria-current={isActive ? "step" : undefined}
                      className="group flex flex-col items-center gap-1 px-1.5"
                    >
                      <span
                        className={`block w-px transition-all duration-300 ${
                          isActive
                            ? "h-5 bg-[#18280E] dark:bg-violet-300"
                            : passed
                              ? "h-3 bg-[#18280E]/60 dark:bg-white/60"
                              : "h-2 bg-[#18280E]/25 group-hover:h-3 dark:bg-white/25"
                        }`}
                      />
                      <span
                        className={`hidden font-mono text-[10px] tracking-[0.08em] md:block ${
                          isActive ? "text-[#090F05] dark:text-white" : "text-[#4A5B38]/70 dark:text-zinc-500"
                        }`}
                      >
                        {c.year}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </section>
      <OdysseyOutro />
      <DirectionSwitcher />
    </>
  );
}
