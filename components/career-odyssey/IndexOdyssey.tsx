"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Plus } from "lucide-react";
import { CHAPTERS, type Chapter, type ChapterKind } from "@/lib/career";
import { LineCard } from "@/components/LineGraphics";
import { DirectionSwitcher, KIND_ICON, KindBadge, OdysseyOutro, useIsDark, usePrefersReducedMotion } from "./shared";

gsap.registerPlugin(ScrollTrigger);

const FILTERS: { id: string; label: string; kinds: ChapterKind[] }[] = [
  { id: "all", label: "All", kinds: ["study", "work", "win", "teach", "side", "now"] },
  { id: "jobs", label: "Jobs", kinds: ["work", "now"] },
  { id: "learning", label: "Learning & teaching", kinds: ["study", "teach", "win"] },
  { id: "side", label: "Side projects", kinds: ["side"] },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function Odometer({ value, isDark, reduce }: { value: string; isDark: boolean; reduce: boolean }) {
  const font = isDark ? "'Instrument Serif', serif" : "'Faculty Glyphic', serif";
  const isYear = /^\d{4}$/.test(value);
  return (
    <div aria-hidden="true" className="relative h-[1em] overflow-hidden leading-none" style={{ fontFamily: font }}>
      <AnimatePresence mode="popLayout" initial={false}>
        {isYear ? (
          <motion.div
            key="digits"
            className="flex"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
          >
            {value.split("").map((d, i) => (
              <span key={i} className="relative inline-block h-[1em] w-[0.6em] overflow-hidden text-center">
                <motion.span
                  className="absolute inset-x-0 top-0 flex flex-col"
                  animate={{ y: `${-Number(d)}em` }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 20, delay: (3 - i) * 0.04 }}
                >
                  {Array.from({ length: 10 }, (_, n) => (
                    <span key={n} className="block h-[1em] leading-none">
                      {n}
                    </span>
                  ))}
                </motion.span>
              </span>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={value}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
          >
            {value}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Stage({ chapter, reduce }: { chapter: Chapter; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const Icon = KIND_ICON[chapter.kind];

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative min-h-0 flex-1 overflow-hidden border border-[#18280E]/15 bg-[#F4FAED] [perspective:1200px] dark:border-white/15 dark:bg-zinc-950"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,#18280E14_1px,transparent_1px),linear-gradient(to_bottom,#18280E14_1px,transparent_1px)] [background-size:40px_40px] dark:[background-image:linear-gradient(to_right,#ffffff0f_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0f_1px,transparent_1px)]"
      />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={chapter.id}
          initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0% 0% 0%)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.65, ease: EASE }}
          className="absolute inset-0 flex items-center justify-center gap-4 p-8"
          style={{
            transform: `rotateY(${tilt.x * 10}deg) rotateX(${-tilt.y * 8}deg)`,
            transition: "transform 0.3s ease-out",
          }}
        >
          {chapter.images.length > 0 ? (
            chapter.images.map((img, k) => {
              const portrait = img.w < img.h;
              return (
                <div
                  key={img.src}
                  className={`relative overflow-hidden rounded-[0.75rem] border border-[#18280E]/15 bg-white shadow-[0_30px_60px_-30px_rgba(9,15,5,0.45)] dark:border-white/15 dark:bg-black ${
                    portrait ? "h-[88%]" : "w-full"
                  }`}
                  style={{
                    aspectRatio: `${img.w} / ${img.h}`,
                    transform: `translateZ(${k * 30}px) rotate(${k % 2 ? 2.5 : -1.5}deg)`,
                    maxWidth: portrait ? "48%" : "100%",
                  }}
                >
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover object-top" />
                </div>
              );
            })
          ) : (
            <div className="relative flex w-full max-w-sm flex-col items-start gap-6">
              <Icon aria-hidden="true" strokeWidth={1} className="h-24 w-24 text-[#18280E] dark:text-violet-300" />
              <LineCard label={chapter.period} value={chapter.org} className="w-full" />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Ruler({
  progress,
  activeIndex,
  onScrub,
  onJump,
}: {
  progress: ReturnType<typeof useSpring>;
  activeIndex: number;
  onScrub: (f: number) => void;
  onJump: (i: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const left = useTransform(progress, (v) => `${Math.min(1, Math.max(0, v)) * 100}%`);
  const dragging = useRef(false);

  const fromEvent = (clientX: number) => {
    if (!track.current) return;
    const r = track.current.getBoundingClientRect();
    onScrub(Math.min(1, Math.max(0, (clientX - r.left) / r.width)));
  };

  return (
    <div className="select-none">
      <div
        ref={track}
        role="slider"
        tabIndex={0}
        aria-label="Scrub through the timeline"
        aria-valuemin={1}
        aria-valuemax={CHAPTERS.length}
        aria-valuenow={activeIndex + 1}
        aria-valuetext={`${CHAPTERS[activeIndex].period}, ${CHAPTERS[activeIndex].role}`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowDown") {
            e.preventDefault();
            onJump(Math.min(CHAPTERS.length - 1, activeIndex + 1));
          }
          if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            e.preventDefault();
            onJump(Math.max(0, activeIndex - 1));
          }
        }}
        onPointerDown={(e) => {
          dragging.current = true;
          (e.target as HTMLElement).setPointerCapture(e.pointerId);
          fromEvent(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && fromEvent(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        className="relative h-10 cursor-ew-resize touch-none outline-none focus-visible:ring-2 focus-visible:ring-[#18280E] dark:focus-visible:ring-white"
        style={{ backgroundImage: "repeating-linear-gradient(to right, currentColor 0 1px, transparent 1px 8px)", backgroundSize: "100% 30%", backgroundRepeat: "no-repeat", backgroundPosition: "bottom" }}
      >
        <div className="absolute inset-x-0 bottom-0 h-px bg-current opacity-40" />
        {CHAPTERS.map((c, i) => (
          <span
            key={c.id}
            aria-hidden="true"
            className={`absolute bottom-0 w-px transition-all ${i === activeIndex ? "h-full bg-[#18280E] dark:bg-violet-300" : "h-[65%] bg-current opacity-50"}`}
            style={{ left: `${(i / (CHAPTERS.length - 1)) * 100}%` }}
          />
        ))}
        <motion.span
          aria-hidden="true"
          className="absolute -bottom-1 h-3 w-3 -translate-x-1/2 rotate-45 border border-[#18280E] bg-[#B2EB76] dark:border-white dark:bg-violet-400"
          style={{ left }}
        />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] opacity-70">
        <span>{CHAPTERS[0].year}</span>
        <span>Drag to scrub</span>
        <span>{CHAPTERS[CHAPTERS.length - 1].year}</span>
      </div>
    </div>
  );
}

function Row({
  chapter,
  index,
  active,
  dimmed,
  open,
  onToggle,
  register,
}: {
  chapter: Chapter;
  index: number;
  active: boolean;
  dimmed: boolean;
  open: boolean;
  onToggle: () => void;
  register: (i: number, el: HTMLLIElement | null) => void;
}) {
  const id = `row-${chapter.id}`;
  return (
    <li
      ref={(el) => register(index, el)}
      data-index={index}
      className={`group border-t border-[#18280E]/15 transition-opacity duration-500 dark:border-white/15 ${
        dimmed ? "opacity-25" : active ? "opacity-100" : "md:opacity-40 md:hover:opacity-100"
      }`}
    >
      <div className="row-inner">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="grid w-full grid-cols-[4.5rem,1fr,auto] items-start gap-4 py-7 text-left md:grid-cols-[6rem,1fr,auto] md:py-9"
        >
          <span className="pt-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#4A5B38] md:text-sm dark:text-zinc-400">{chapter.year}</span>
          <span>
            <span className="block text-2xl font-semibold leading-tight tracking-tight text-[#090F05] md:text-[2.25rem] dark:text-white">
              {chapter.role}
            </span>
            <span className="mt-1 block text-[15px] text-[#4A5B38] dark:text-zinc-400">
              {chapter.org !== chapter.role ? `${chapter.org} · ` : ""}
              {chapter.period}
            </span>
            <span className="mt-3 block max-w-xl text-[15px] leading-relaxed text-[#090F05]/75 dark:text-zinc-300">{chapter.summary}</span>
          </span>
          <span
            aria-hidden="true"
            className={`mt-1 flex h-9 w-9 items-center justify-center rounded-full border border-[#18280E]/20 transition-all duration-300 group-hover:bg-[#18280E] group-hover:text-[#B2EB76] dark:border-white/20 dark:group-hover:bg-white dark:group-hover:text-black ${
              open ? "rotate-45 bg-[#18280E] text-[#B2EB76] dark:bg-white dark:text-black" : ""
            }`}
          >
            <Plus className="h-4 w-4" />
          </span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={id}
              key="body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="pb-9 pl-[5.5rem] md:pl-[7rem]">
                <KindBadge kind={chapter.kind} />
                {chapter.points.length > 0 && (
                  <ul className="mt-3 divide-y divide-[#18280E]/10 border-y border-[#18280E]/10 dark:divide-white/10 dark:border-white/10">
                    {chapter.points.map((p) => (
                      <li key={p} className="py-2.5 text-[15px] leading-relaxed text-[#090F05]/80 dark:text-zinc-300">
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
                {chapter.images.length > 0 && (
                  <div className="mt-5 flex gap-3 overflow-x-auto md:hidden">
                    {chapter.images.map((img) => (
                      <div
                        key={img.src}
                        className="relative h-52 shrink-0 overflow-hidden rounded-lg border border-[#18280E]/15 dark:border-white/15"
                        style={{ aspectRatio: `${img.w} / ${img.h}` }}
                      >
                        <Image src={img.src} alt={img.alt} fill sizes="300px" className="object-cover object-top" />
                      </div>
                    ))}
                  </div>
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
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}

export function IndexOdyssey() {
  const reduce = usePrefersReducedMotion();
  const isDark = useIsDark();
  const heroRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLElement>(null);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const [filter, setFilter] = useState("all");
  const kinds = FILTERS.find((f) => f.id === filter)!.kinds;

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start center", "end center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const [pct, setPct] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setPct(Math.round(Math.min(1, Math.max(0, v)) * 100)));

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    rows.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-word", { y: "140%", duration: 1.1, ease: "power4.out", stagger: 0.08 });
      gsap.from(".hero-fade", { y: 24, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.35, stagger: 0.08 });
      gsap.utils.toArray<HTMLElement>(".row-inner").forEach((el) => {
        gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" },
        });
      });
    }, heroRef.current?.parentElement ?? undefined);
    return () => ctx.revert();
  }, [reduce]);

  const jump = (i: number) => rows.current[i]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  const scrub = (f: number) => {
    const el = listRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top - window.innerHeight / 2 + el.offsetHeight * f });
  };

  const chapter = CHAPTERS[active];
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <main className="bg-[var(--background)] text-[var(--foreground)] selection:bg-[#B2EB76] selection:text-[#090F05] dark:selection:bg-violet-500 dark:selection:text-white">
      <section ref={heroRef} className="relative mx-auto max-w-7xl px-6 pb-16 pt-36 md:pb-24 md:pt-44">
        <p className="hero-fade font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5B38] dark:text-violet-300/80">2018 → now</p>
        <h1 className="mt-5 text-6xl leading-[0.95] text-[#090F05] sm:text-7xl md:text-[8.5rem] dark:text-white">
          {["Career", "Odyssey"].map((w) => (
            <span key={w} className="mr-[0.2em] inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-top">
              <span className="hero-word inline-block">{w}</span>
            </span>
          ))}
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[1fr,auto] md:items-end">
          <p className="hero-fade max-w-xl text-lg leading-relaxed text-[#4A5B38] md:text-xl dark:text-zinc-400">
            Everything I’ve done since 2018: study, jobs, teaching and side projects. Scroll through it, or open any row for the details.
          </p>
          <div className="hero-fade grid grid-cols-2 gap-3 sm:flex">
            <LineCard tone={isDark ? "dark" : "light"} label="Since" value="2018" />
            <LineCard tone={isDark ? "dark" : "light"} label="Stops" value={String(CHAPTERS.length)} />
            <LineCard tone={isDark ? "dark" : "light"} label="Status" value="Open to work" />
            <LineCard tone={isDark ? "dark" : "light"} label="Based" value="Bangalore" />
          </div>
        </div>
      </section>

      <div className="sticky top-20 z-20 mx-auto max-w-7xl px-6 md:hidden">
        <div className="flex items-center justify-between border border-[#18280E]/15 bg-[var(--background)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] dark:border-white/15">
          <span className="text-[#090F05] dark:text-white">{chapter.year}</span>
          <span className="truncate pl-4 text-[#4A5B38] dark:text-zinc-400">{chapter.org}</span>
        </div>
      </div>

      <section ref={listRef} aria-label="Timeline" className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-32 md:grid-cols-[minmax(0,5fr),minmax(0,7fr)] md:gap-16">
        <aside className="sticky top-24 hidden h-[calc(100svh-8rem)] flex-col gap-5 text-[#090F05] md:flex dark:text-white">
          <div className="flex items-end justify-between gap-4">
            <div className="text-[7.5rem] lg:text-[9.5rem]">
              <Odometer value={chapter.year} isDark={isDark} reduce={reduce} />
            </div>
            <div className="pb-3 text-right font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A5B38] dark:text-zinc-400">
              <p>
                {String(active + 1).padStart(2, "0")} / {CHAPTERS.length}
              </p>
              <p className="mt-1 tabular-nums">{pct}% read</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 border-y border-[#18280E]/15 py-2 dark:border-white/15">
            <KindBadge kind={chapter.kind} />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A5B38] dark:text-zinc-400">{chapter.period}</span>
          </div>
          <Stage chapter={chapter} reduce={reduce} />
          <div className="text-[#18280E] dark:text-zinc-400">
            <Ruler progress={progress} activeIndex={active} onScrub={scrub} onJump={jump} />
          </div>
        </aside>

        <div>
          <div role="group" aria-label="Filter the timeline" className="mb-6 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  filter === f.id
                    ? "border-[#18280E] bg-[#18280E] text-[#B2EB76] dark:border-white dark:bg-white dark:text-black"
                    : "border-[#18280E]/20 text-[#090F05] hover:bg-[#18280E]/[0.05] dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white/10"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <ol>
            {CHAPTERS.map((c, i) => (
              <Row
                key={c.id}
                chapter={c}
                index={i}
                active={i === active}
                dimmed={!kinds.includes(c.kind)}
                open={open.has(c.id)}
                onToggle={() => toggle(c.id)}
                register={(idx, el) => {
                  rows.current[idx] = el;
                }}
              />
            ))}
          </ol>
        </div>
      </section>
      <OdysseyOutro />
      <DirectionSwitcher />
    </main>
  );
}
