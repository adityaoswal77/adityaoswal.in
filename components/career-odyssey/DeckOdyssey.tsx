"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { gsap } from "gsap";
import { ArrowUpRight, Move } from "lucide-react";
import { CHAPTERS, type Chapter } from "@/lib/career";
import {
  ChapterListStatic,
  DirectionSwitcher,
  KIND_ICON,
  KindBadge,
  OdysseyOutro,
  scrollToProgress,
  useIsDark,
  usePrefersReducedMotion,
} from "./shared";

const N = CHAPTERS.length;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function Photos({ chapter, isDark }: { chapter: Chapter; isDark: boolean }) {
  const area = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState(() => chapter.images.map((_, k) => k));
  const Icon = KIND_ICON[chapter.kind];
  const font = isDark ? "'Instrument Serif', serif" : "'Faculty Glyphic', serif";

  return (
    <div
      ref={area}
      className="relative h-full overflow-hidden bg-[#F4FAED] dark:bg-zinc-900/60"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:linear-gradient(to_right,#18280E12_1px,transparent_1px),linear-gradient(to_bottom,#18280E12_1px,transparent_1px)] [background-size:32px_32px] dark:[background-image:linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)]"
      />
      {chapter.images.length > 0 ? (
        <>
          {chapter.images.map((img, k) => {
            const portrait = img.w < img.h;
            const count = chapter.images.length;
            const spread = count > 1 ? (k / (count - 1) - 0.5) * 2 : 0;
            return (
              <motion.div
                key={img.src}
                drag
                dragConstraints={area}
                dragElastic={0.15}
                dragMomentum={false}
                onPointerDown={() => setOrder((o) => [...o.filter((x) => x !== k), k])}
                whileHover={{ scale: 1.03 }}
                whileDrag={{ scale: 1.06, rotate: 0 }}
                initial={false}
                className="absolute left-1/2 top-1/2 cursor-grab touch-none bg-white p-2 pb-8 shadow-[0_24px_50px_-20px_rgba(9,15,5,0.45)] active:cursor-grabbing dark:bg-zinc-100"
                style={{
                  width: portrait ? "38%" : "78%",
                  x: "-50%",
                  y: "-50%",
                  translateX: `${spread * (portrait ? 34 : 14)}%`,
                  translateY: `${spread * 6}%`,
                  rotate: spread * 6 + (k % 2 ? 1.5 : -2),
                  zIndex: order.indexOf(k) + 1,
                }}
              >
                <div className="relative w-full overflow-hidden bg-zinc-100" style={{ aspectRatio: portrait ? "9 / 16" : `${img.w} / ${img.h}` }}>
                  <Image src={img.src} alt={img.alt} fill draggable={false} sizes="(min-width: 768px) 30vw, 60vw" className="pointer-events-none object-cover object-top" />
                </div>
                <p className="absolute inset-x-2 bottom-2 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A5B38]">{img.alt}</p>
              </motion.div>
            );
          })}
          <p className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A5B38] dark:text-zinc-400">
            <Move aria-hidden="true" className="h-3 w-3" /> Drag the photos
          </p>
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
          <Icon aria-hidden="true" strokeWidth={1} className="h-16 w-16 text-[#18280E] md:h-20 md:w-20 dark:text-violet-300" />
          <p
            aria-hidden="true"
            className="-mb-[0.18em] text-[7rem] leading-none text-transparent md:text-[11rem]"
            style={{ fontFamily: font, WebkitTextStroke: isDark ? "1px rgba(255,255,255,0.45)" : "1.5px #18280E" }}
          >
            {chapter.year}
          </p>
        </div>
      )}
    </div>
  );
}

function Card({
  chapter,
  index,
  s,
  px,
  py,
  vh,
  isDark,
  isActive,
}: {
  chapter: Chapter;
  index: number;
  isActive: boolean;
  s: MotionValue<number>;
  px: MotionValue<number>;
  py: MotionValue<number>;
  vh: number;
  isDark: boolean;
}) {
  const transform = useTransform([s, px, py], ([sv, x, y]: number[]) => {
    const d = sv - index;
    let ty = 0;
    let rx = 0;
    let rz = 0;
    let sc = 1;
    if (d < 0) {
      const u = easeOut(clamp(d + 1, 0, 1));
      ty = (1 - u) * vh * 1.08;
      rx = (1 - u) * -26;
      rz = (1 - u) * (index % 2 ? 7 : -7);
    } else {
      const k = Math.min(d, 3.2);
      ty = -k * 26;
      sc = 1 - k * 0.055;
    }
    const focus = clamp(1 - Math.abs(d) * 2, 0, 1);
    const ry = x * 7 * focus;
    rx += -y * 5 * focus;
    return `translate3d(0, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
  });
  const shade = useTransform(s, (sv) => clamp((sv - index) * 0.22, 0, 0.7));
  const opacity = useTransform(s, (sv) => {
    const d = sv - index;
    if (d < -1) return 0;
    if (d > 3) return clamp(1 - (d - 3) * 2, 0, 1);
    return 1;
  });
  const pointerEvents = useTransform(s, (sv) => (Math.abs(sv - index) < 0.5 ? "auto" : "none"));

  return (
    <motion.article
      inert={!isActive}
      className="absolute left-1/2 top-1/2 h-[min(640px,76svh)] w-[min(1040px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d]"
      style={{ zIndex: index + 1, opacity, pointerEvents }}
    >
      <motion.div
        className="relative grid h-full w-full grid-rows-[38%,1fr] overflow-hidden rounded-[1.5rem] bg-white shadow-[0_40px_80px_-40px_rgba(9,15,5,0.5)] ring-1 ring-[#18280E]/15 will-change-transform md:grid-cols-[minmax(0,5fr),minmax(0,6fr)] md:grid-rows-1 dark:rounded-[1rem] dark:bg-zinc-950 dark:shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] dark:ring-white/15"
        style={{ transform, transformOrigin: "50% 100%" }}
      >
        <div className="order-2 flex min-h-0 flex-col overflow-y-auto p-6 md:order-1 md:p-10">
          <div className="flex items-center justify-between gap-3 border-b border-[#18280E]/10 pb-3 dark:border-white/10">
            <KindBadge kind={chapter.kind} />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A5B38] dark:text-zinc-400">
              {String(index + 1).padStart(2, "0")} / {N}
            </span>
          </div>
          <h2 className="mt-5 text-5xl leading-none text-[#090F05] md:mt-8 md:text-7xl dark:text-white">{chapter.year}</h2>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A5B38] dark:text-zinc-400">{chapter.period}</p>
          <h3 className="mt-4 text-xl font-semibold leading-snug text-[#090F05] md:text-2xl dark:text-white">{chapter.role}</h3>
          {chapter.org !== chapter.role && <p className="text-[15px] text-[#4A5B38] dark:text-zinc-400">{chapter.org}</p>}
          <p className="mt-3 text-[15px] leading-relaxed text-[#090F05]/80 dark:text-zinc-300">{chapter.summary}</p>
          {chapter.points.length > 0 && (
            <ul className="mt-4 hidden divide-y divide-[#18280E]/10 border-t border-[#18280E]/10 md:block dark:divide-white/10 dark:border-white/10">
              {chapter.points.map((p) => (
                <li key={p} className="py-2 text-sm leading-relaxed text-[#090F05]/75 dark:text-zinc-400">
                  {p}
                </li>
              ))}
            </ul>
          )}
          {chapter.href && (
            <Link
              href={chapter.href}
              className="mt-auto inline-flex w-fit items-center gap-1.5 self-start bg-[#18280E] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B2EB76] transition-transform hover:-translate-y-0.5 md:mt-6 dark:bg-white dark:text-black"
            >
              {chapter.linkLabel ?? "Read more"}
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
        <div className="order-1 min-h-0 border-b border-[#18280E]/10 md:order-2 md:border-b-0 md:border-l dark:border-white/10">
          <Photos chapter={chapter} isDark={isDark} />
        </div>
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#F4FAED] dark:bg-black" style={{ opacity: shade }} />
      </motion.div>
    </motion.article>
  );
}

export function DeckOdyssey() {
  const reduce = usePrefersReducedMotion();
  const isDark = useIsDark();
  const heroRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLElement>(null);
  const [vh, setVh] = useState(800);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: deckRef, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, (t) => t * (N - 1));
  const s = useSpring(raw, { stiffness: 140, damping: 28, mass: 0.6 });
  useMotionValueEvent(s, "change", (v) => {
    const i = clamp(Math.round(v), 0, N - 1);
    setActive((p) => (p === i ? p : i));
  });

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 80, damping: 18 });
  const py = useSpring(rawY, { stiffness: 80, damping: 18 });

  useEffect(() => {
    const onResize = () => setVh(window.innerHeight);
    onResize();
    window.addEventListener("resize", onResize);
    if (reduce) return () => window.removeEventListener("resize", onResize);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduce, rawX, rawY]);

  useLayoutEffect(() => {
    if (reduce || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".deck-word", { y: "140%", duration: 1.1, ease: "power4.out", stagger: 0.08 });
      gsap.from(".deck-fan > *", { y: 120, rotate: 0, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.07, delay: 0.2 });
    }, heroRef);
    return () => ctx.revert();
  }, [reduce]);

  if (reduce) {
    return (
      <main className="bg-[var(--background)] pt-32">
        <header className="mx-auto max-w-3xl px-6 pb-8">
          <h1 className="text-5xl text-[var(--foreground)] md:text-7xl">Career Odyssey</h1>
          <p className="mt-4 text-lg text-[var(--muted)]">From 2018 to now, one card at a time.</p>
        </header>
        <ChapterListStatic />
        <DirectionSwitcher />
      </main>
    );
  }

  const fan = CHAPTERS.filter((c) => c.images.length).slice(0, 4);

  return (
    <main className="bg-[var(--background)] text-[var(--foreground)] selection:bg-[#B2EB76] selection:text-[#090F05] dark:selection:bg-violet-500 dark:selection:text-white">
      <section ref={heroRef} className="relative mx-auto flex min-h-[90svh] max-w-7xl flex-col justify-center gap-12 overflow-hidden px-6 pb-16 pt-36 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5B38] dark:text-violet-300/80">{N} cards · 2018 → now</p>
          <h1 className="mt-5 text-6xl leading-[0.95] text-[#090F05] sm:text-7xl md:text-8xl dark:text-white">
            {["Career", "Odyssey"].map((w) => (
              <span key={w} className="mr-[0.2em] inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-top">
                <span className="deck-word inline-block">{w}</span>
              </span>
            ))}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#4A5B38] dark:text-zinc-400">
            Every stop since 2018, one card at a time. Scroll to deal the next one. Grab the photos and move them around.
          </p>
        </div>
        <div aria-hidden="true" className="deck-fan relative mx-auto h-[300px] w-[300px] shrink-0 md:mx-0 md:h-[380px] md:w-[380px]">
          {fan.map((c, k) => {
            const img = c.images[0];
            return (
              <div
                key={c.id}
                className="absolute left-1/2 top-1/2 w-[48%] bg-white p-2 pb-7 shadow-[0_24px_50px_-20px_rgba(9,15,5,0.4)] ring-1 ring-[#18280E]/10 transition-transform duration-500 hover:-translate-y-[60%] dark:bg-zinc-100"
                style={{ transform: `translate(-50%, -50%) translateX(${(k - 1.5) * 38}%) rotate(${(k - 1.5) * 9}deg)`, zIndex: k }}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100">
                  <Image src={img.src} alt="" fill sizes="200px" className="object-cover object-top" />
                </div>
                <p className="absolute inset-x-2 bottom-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A5B38]">{c.year}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section ref={deckRef} aria-label="Timeline cards" className="relative" style={{ height: `${N * 85 + 60}vh` }}>
        <ChapterListStatic srOnly />
        <div className="sticky top-0 h-[100svh] overflow-hidden [perspective:1600px]">
          {CHAPTERS.map((c, i) => (
            <Card key={c.id} chapter={c} index={i} isActive={i === active} s={s} px={px} py={py} vh={vh} isDark={isDark} />
          ))}

          <nav aria-label="Jump to a card" className="absolute right-3 top-1/2 z-[100] hidden -translate-y-1/2 lg:block xl:right-6">
            <ol className="flex flex-col gap-1.5">
              {CHAPTERS.map((c, i) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => scrollToProgress(deckRef.current, i / (N - 1))}
                    aria-label={`${c.period}: ${c.role}`}
                    aria-current={i === active ? "step" : undefined}
                    className="group flex items-center justify-end gap-2"
                  >
                    <span
                      className={`font-mono text-[10px] tracking-[0.08em] transition-opacity ${
                        i === active ? "text-[#090F05] opacity-100 dark:text-white" : "text-[#4A5B38] opacity-0 group-hover:opacity-100 dark:text-zinc-400"
                      }`}
                    >
                      {c.year}
                    </span>
                    <span
                      className={`block h-px transition-all duration-300 ${
                        i === active ? "w-8 bg-[#18280E] dark:bg-violet-300" : i < active ? "w-4 bg-[#18280E]/60 dark:bg-white/60" : "w-3 bg-[#18280E]/25 dark:bg-white/25"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>
      <OdysseyOutro />
      <DirectionSwitcher />
    </main>
  );
}
