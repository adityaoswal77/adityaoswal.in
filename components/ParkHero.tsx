"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { ParkScene } from "@/components/park/ParkScene";

const ART = "object-cover object-[60%_50%] lg:landscape:object-[62%_60%]";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

export function ParkHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const night = resolvedTheme === "dark";

  return (
    <section className="relative isolate min-h-[max(100svh,40rem)] w-full overflow-hidden bg-[#0B2413] dark:bg-black">
      <div
        ref={stageRef}
        className="absolute inset-x-0 top-0 h-[66%] [mask-image:linear-gradient(#000_84%,transparent)] lg:landscape:h-full lg:landscape:[mask-image:none]"
      >
        <Image
          data-scene="day"
          src="/assets/hero/park-day.webp"
          alt="A painted park in early morning light. A kid in an orange shirt sits under a large old tree, sketching, with a dog beside them."
          fill
          priority
          sizes="(min-width: 1024px) 110vw, 250vw"
          className={`${ART} dark:hidden`}
        />
        <Image
          data-scene="night"
          src="/assets/hero/park-night.webp"
          alt="The same park at night. The kid sketches beside a small lantern under the tree, with a dog beside them."
          fill
          sizes="(min-width: 1024px) 110vw, 250vw"
          className={`${ART} hidden dark:block`}
        />
        {mounted && <ParkScene key={night ? "night" : "day"} stageRef={stageRef} night={night} />}
      </div>

      <div className="pointer-events-none absolute inset-x-5 bottom-9 sm:inset-x-6 text-[#F1F8E8] lg:landscape:inset-x-auto lg:landscape:bottom-auto lg:landscape:left-[clamp(2.5rem,5vw,6rem)] lg:landscape:top-[45%] lg:landscape:text-[#0B1F12] lg:landscape:dark:text-[#EEF5F0]">
        <h1 className="text-[clamp(2.25rem,10vw,4.5rem)] leading-[1.08] lg:landscape:text-[clamp(2.625rem,4.5vw,5.375rem)] lg:landscape:leading-[1.04] dark:lg:landscape:text-[clamp(3rem,5.4vw,6.5rem)] dark:lg:landscape:leading-[0.95]">
          I&rsquo;m Aditya, a product <br className="hidden lg:landscape:block" />
          designer and engineer
        </h1>
        <p className="mb-6 mt-4 text-base text-[#C9DCC4] dark:text-[#B9CCC9] lg:landscape:mt-5 lg:landscape:text-lg lg:landscape:text-[#1E3A27] lg:landscape:dark:text-[#DCE8E4]">
          Based in Bangalore. Open to full-time and freelance work.
        </p>
        <div className="pointer-events-auto flex w-fit items-center gap-[clamp(0.75rem,4vw,1.75rem)]">
          <Link
            href="/#work"
            className={`inline-flex min-h-12 items-center rounded-[10px] bg-[#F1F8E8] px-[clamp(0.75rem,3.6vw,1.5rem)] font-medium text-[#0B1F12] transition-colors hover:bg-white lg:landscape:bg-[#0F2C19] lg:landscape:text-[#F1F8E8] lg:landscape:hover:bg-[#183F26] lg:landscape:dark:bg-[#EEF5F0] lg:landscape:dark:text-[#07131A] lg:landscape:dark:hover:bg-white ${FOCUS}`}
          >
            View my projects
          </Link>
          <Link
            href="https://www.linkedin.com/in/oswaladitya/"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-12 items-center font-medium underline decoration-1 underline-offset-[5px] transition-[text-underline-offset] hover:underline-offset-8 ${FOCUS}`}
          >
            Contact me
          </Link>
        </div>
      </div>
    </section>
  );
}
