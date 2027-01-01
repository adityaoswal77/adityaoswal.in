"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ThermalLayer } from "@/components/ThermalLayer";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.1 -.1'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E\")";

const LEAD = "block text-xl leading-snug sm:text-2xl lg:landscape:text-[clamp(1.125rem,1.7vw,2rem)]";
const WORD = "block text-[length:var(--word)] leading-[1.04] lg:landscape:leading-[0.95]";
const ENTER = "motion-safe:animate-[hero-enter_1.1s_cubic-bezier(0.16,1,0.3,1)_both]";
const BUTTON =
  "pointer-events-auto inline-flex min-h-12 items-center justify-center rounded-full px-5 text-base sm:px-6 font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function CreatureHero() {
  const imageRef = useRef<HTMLImageElement>(null);

  return (
    <section className="relative isolate min-h-[max(100svh,38rem)] w-full overflow-hidden text-white [--creature:min(80vw,42svh)] [--word:min(17vw,7.5rem)] lg:landscape:[--creature:min(60svh,46vw)] lg:landscape:[--ratio:4.1] dark:lg:landscape:[--ratio:3.05] lg:landscape:[--word:min(calc((50vw-var(--creature)*0.42-2.5rem)/var(--ratio)),15rem)]">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#6E0A1C_0%,#B30D33_28%,#D6123E_58%,#E63A32_84%,#F2762E_100%)] dark:hidden lg:landscape:bg-[linear-gradient(180deg,#6E0A1C_0%,#B80E34_26%,#D6123E_52%,#EE4A30_74%,#F8AE3C_100%)]" />
      <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(180deg,#1E1B45_0%,#4A1030_22%,#8E0F18_46%,#4A0708_72%,#000000_100%)] dark:block" />
      <div className="absolute inset-0 -z-10 opacity-30 mix-blend-overlay" style={{ backgroundImage: GRAIN }} />

      <div className="pointer-events-none absolute left-1/2 top-[max(5.25rem,calc(100svh-11.5rem-var(--word)*2.08-var(--creature)))] z-10 h-[var(--creature)] w-[var(--creature)] -translate-x-1/2 [mask-image:linear-gradient(#000_72%,transparent)] lg:landscape:bottom-0 lg:landscape:top-auto lg:landscape:[mask-image:none]">
        <Image
          ref={imageRef}
          src="/assets/hero/loris.webp"
          alt="A loris facing the camera. Its left half is fur with an amber eye, its right half is circuit boards with a camera lens for an eye, and black cables hang around its neck."
          width={1536}
          height={1536}
          priority
          sizes="(min-width: 1024px) 46vw, 80vw"
          className="h-full w-full select-none"
        />
        <ThermalLayer imageRef={imageRef} />
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end px-6 pb-8 lg:landscape:z-0 lg:landscape:justify-center lg:landscape:px-10 lg:landscape:pb-[11svh]">
        <h1 className="flex flex-col lg:landscape:flex-row lg:landscape:justify-between">
          <span className={`${ENTER} [--enter:translateY(1.5rem)] lg:landscape:[--enter:translateX(60%)]`}>
            <span className={LEAD}>I&rsquo;m Aditya, a product </span>
            <span className={WORD}>designer </span>
          </span>
          <span className={`flex items-baseline gap-3 lg:landscape:block lg:landscape:w-[calc(var(--word)*var(--ratio))] ${ENTER} [--enter:translateY(1.5rem)] lg:landscape:[--enter:translateX(-60%)]`}>
            <span className={LEAD}>and </span>
            <span className={WORD}>engineer</span>
          </span>
        </h1>

        <div className="mt-6 flex flex-wrap gap-3 lg:landscape:justify-between">
          <Link href="/#work" className={`${BUTTON} bg-white text-[#1C0309] hover:bg-[#FFE3D6]`}>
            View my projects
          </Link>
          <div className="lg:landscape:w-[calc(var(--word)*var(--ratio))]">
            <Link
              href="https://www.linkedin.com/in/oswaladitya/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${BUTTON} bg-[#1C0309] text-white hover:bg-[#3A0814] dark:bg-white/15 dark:hover:bg-white/25`}
            >
              Contact me
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-1 pr-16 text-[15px] text-[#1C0309] dark:text-white/80 lg:landscape:absolute lg:landscape:inset-x-10 lg:landscape:bottom-8 lg:landscape:mt-0 lg:landscape:flex-row lg:landscape:justify-between lg:landscape:pr-0 lg:landscape:text-base">
          <p className="m-0 text-[length:inherit] text-inherit lg:landscape:max-w-[min(11.5rem,calc(50vw-var(--creature)*0.5-3rem))]">Based in Bangalore, working globally</p>
          <p className="m-0 text-[length:inherit] text-inherit lg:landscape:max-w-[min(11.5rem,calc(50vw-var(--creature)*0.5-3rem))]">Open to full-time and freelance work</p>
        </div>
      </div>
    </section>
  );
}
