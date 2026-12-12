"use client";

import React, { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ZoomableImage } from "@/components/ZoomableImage";
import { PROJECTS } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export type ListItem = { label: string; desc: string };
export type ShotImage = { src: string; width: number; height: number; alt: string };

export const FULL_WIDTH_SIZES = "(min-width: 1200px) 1152px, calc(100vw - 48px)";

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const Section = ({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const id = title ? `section-${slugify(title)}` : undefined;

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const elementsToAnimate = [titleRef.current, contentRef.current].filter(Boolean);
      if (elementsToAnimate.length > 0) {
        gsap.fromTo(
          elementsToAnimate,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none reverse" },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={id}
      className={`px-6 py-16 md:py-32 bg-[var(--background)] border-t border-[var(--border)] transition-colors duration-300 ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {title && (
          <h2
            id={id}
            ref={titleRef}
            className="text-5xl md:text-7xl font-black uppercase tracking-[0.01em] text-[var(--foreground)] mb-12 md:mb-20 leading-[0.9]"
          >
            {title}
          </h2>
        )}
        <div ref={contentRef}>{children}</div>
      </div>
    </section>
  );
};

export const Lead = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xl md:text-2xl text-[var(--foreground)] opacity-80 leading-relaxed font-medium max-w-[66ch]">
    {children}
  </p>
);

export const List = ({ items }: { items: ListItem[] }) => (
  <ul className="list-disc pl-5 divide-y divide-[var(--border)] marker:text-[var(--muted)] text-lg max-w-[66ch]">
    {items.map((item) => (
      <li key={item.label} className="py-4 first:pt-0 last:pb-0 leading-relaxed text-[var(--muted)] font-medium">
        <span className="font-bold text-[var(--foreground)]">{item.label}.</span> {item.desc}
      </li>
    ))}
  </ul>
);

export const Shot = ({
  shot,
  sizes,
  label,
  caption,
  className = "",
  frameClassName = "rounded-2xl",
}: {
  shot: ShotImage;
  sizes: string;
  label: string;
  caption: string;
  className?: string;
  frameClassName?: string;
}) => (
  <figure className={`space-y-4 ${className}`}>
    <div
      className={`overflow-hidden border border-[#090F05]/10 bg-white shadow-sm dark:border-white/15 dark:bg-zinc-900 dark:shadow-none ${frameClassName}`}
    >
      <ZoomableImage
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        loading="lazy"
        className="h-auto w-full"
        wrapperClassName="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#18280E] dark:focus-visible:ring-white"
      />
    </div>
    <figcaption className="text-base leading-relaxed text-[var(--muted)] font-medium max-w-[66ch]">
      <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]">{label}.</span> {caption}
    </figcaption>
  </figure>
);

type CoverLink = { label: string; href: string };

// The finished work, right under the hero, so a skim of the page shows the result before the process.
// Tinted like the /work tile for the same project. `phone` overlaps the right edge of a desktop shot.
export const Cover = ({
  href,
  image,
  phone,
  caption,
  links = [],
}: {
  href: string;
  image: ShotImage;
  phone?: ShotImage;
  caption?: string;
  links?: CoverLink[];
}) => {
  const project = PROJECTS.find((p) => p.href === href);
  const pastel = project?.pastel ?? "#D6EBC4";
  const accent = project?.accent ?? "#18280E";
  const portrait = image.height > image.width;
  const imageBox = portrait
    ? "inset-x-[10%] inset-y-[7%]"
    : phone
      ? "inset-[5%] sm:left-[6%] sm:right-[18%] sm:inset-y-[10%]"
      : "inset-[5%] md:inset-x-[7%] md:inset-y-[9%]";

  return (
    <section aria-label="Final design" className="px-6 pb-16 md:pb-24 bg-[var(--background)] transition-colors duration-300">
      <figure className="max-w-7xl mx-auto space-y-5">
        <div
          className="relative aspect-[4/3] md:aspect-[16/9] overflow-hidden rounded-[1.5rem] dark:rounded-[1rem] bg-[var(--tile)] dark:bg-[var(--tile-dark)]"
          style={{
            ["--tile" as string]: `color-mix(in srgb, ${pastel} 60%, #FFFFFF)`,
            ["--tile-dark" as string]: `color-mix(in srgb, ${accent} 12%, #0A0A0A)`,
          }}
        >
          <div className={`absolute ${imageBox}`}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1280px) 1100px, 90vw"
              className={`object-contain ${phone ? "sm:object-left" : ""} drop-shadow-[0_20px_40px_rgba(9,15,5,0.16)] dark:drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]`}
            />
          </div>
          {phone && (
            <div className="absolute right-[5%] bottom-[7%] h-[74%] hidden sm:block">
              <Image
                src={phone.src}
                alt={phone.alt}
                width={phone.width}
                height={phone.height}
                sizes="(min-width: 1280px) 280px, 22vw"
                className="h-full w-auto rounded-[1.4rem] border-[5px] border-[#090F05] dark:border-zinc-700 shadow-[0_24px_48px_-12px_rgba(9,15,5,0.35)] dark:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)]"
              />
            </div>
          )}
        </div>
        {(caption || links.length > 0) && (
          <figcaption className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {caption && <span className="text-base leading-relaxed text-[var(--muted)] font-medium max-w-[66ch]">{caption}</span>}
            {links.length > 0 && (
              <span className="flex flex-wrap gap-x-8 gap-y-3">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-[14px] uppercase tracking-widest text-[var(--foreground)] underline underline-offset-4 decoration-[var(--border)] hover:decoration-[var(--foreground)] transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </span>
            )}
          </figcaption>
        )}
      </figure>
    </section>
  );
};
