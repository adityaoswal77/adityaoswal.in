'use client';

import { useState, useMemo, useLayoutEffect, useRef } from 'react';
import { PROJECTS } from '@/lib/data';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WorkTile } from '@/components/WorkTile';

gsap.registerPlugin(ScrollTrigger);

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (!headingRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = headingRef.current.querySelectorAll<HTMLElement>(".word-reveal");
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 90%",
        end: "top 40%",
        scrub: 1,
      },
    });
    words.forEach((word, i) => {
      tl.fromTo(word, { y: "140%" }, { y: "0%", ease: "power3.out", duration: 0.5 }, i * 0.25);
    });
    return () => { tl.kill(); };
  }, []);

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(PROJECTS.flatMap(p => Array.isArray(p.category) ? p.category : [p.category])))];
  }, []);

  const filteredProjects = useMemo(() => {
    return selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter(p => (Array.isArray(p.category) ? p.category : [p.category]).includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[#B2EB76] selection:text-[#090F05] dark:selection:bg-indigo-500 dark:selection:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 pt-36 md:pt-44 pb-32 relative z-10">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <h1
              ref={headingRef}
              className="text-4xl md:text-6xl font-normal tracking-tight leading-[1.05] text-[var(--foreground)]"
            >
              <span className="overflow-hidden inline-block align-bottom pb-[0.2em] -mb-[0.2em]">
                <span className="word-reveal inline-block">Selected</span>
              </span>
              <br />
              <span className="overflow-hidden inline-block align-bottom pb-[0.2em] -mb-[0.2em]">
                <span className="word-reveal inline-block">projects</span>
              </span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-[var(--muted)] max-w-md">
              From first concepts to shipped products.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full border text-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#090F05] dark:focus-visible:ring-white ${selectedCategory === category
                  ? "border-[#090F05] bg-[#090F05] text-[#FFFFFF] dark:border-white dark:bg-white dark:text-black"
                  : "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[#090F05]/30 dark:hover:border-white/30"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-16 md:gap-y-24"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <WorkTile project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
