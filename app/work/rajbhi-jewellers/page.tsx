"use client";

import React, { useRef, useLayoutEffect } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Section, Lead, List, Shot, Cover, FULL_WIDTH_SIZES, type ListItem } from "@/components/CaseStudy";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ASSET_DIR = "/assets/rajbhi-jewellers";
const LIVE_URL = "https://rajbhijewellers.com";

const SHOTS = {
  hero: {
    src: `${ASSET_DIR}/hero.webp`,
    width: 1440,
    height: 792,
    alt: "Website hero: a deep maroon panel with the Rajbhi Jewellers name in gold serif type, Visit Store and WhatsApp buttons, and a photo of a gold necklace on a display bust.",
  },
  collections: {
    src: `${ASSET_DIR}/collections.webp`,
    width: 1440,
    height: 1641,
    alt: "Our Collections section: four image cards for gold jewellery, chains and pendants, bridal sets and gold and gemstone rings, each with a short description.",
  },
  madeToOrder: {
    src: `${ASSET_DIR}/made-to-order.webp`,
    width: 1440,
    height: 956,
    alt: "Made to order section: a photo of a layered gold necklace beside text about custom pieces, a short checklist and an Enquire on WhatsApp button.",
  },
  instagram: {
    src: `${ASSET_DIR}/instagram.webp`,
    width: 1440,
    height: 1407,
    alt: "Instagram section: a heading with the store's handle above a grid of six jewellery photos and a Follow on Instagram link.",
  },
  visit: {
    src: `${ASSET_DIR}/visit.webp`,
    width: 1440,
    height: 1706,
    alt: "Visit Us section: a photo of gold bangles beside the address, opening hours, phone and WhatsApp details, with a maroon map banner below.",
  },
  mobileHero: {
    src: `${ASSET_DIR}/mobile-hero.webp`,
    width: 390,
    height: 776,
    alt: "The website hero on a phone: necklace photo behind the store name, the English and Marathi switch, and full-width Visit Store and WhatsApp buttons.",
  },
};

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.2 } });
      tl.from(metaRef.current, { y: 30, opacity: 0, duration: 0.8 })
        .from(titleRef.current, { y: 100, skewY: 5, opacity: 0 }, "-=0.6")
        .from(descriptionRef.current, { y: 30, opacity: 0 }, "-=0.8");
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Project hero section"
      className="relative flex min-h-screen w-full flex-col justify-center px-6 pt-32 pb-12 overflow-hidden bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300"
    >
      <div className="atmospheric-glow opacity-50" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 mb-16 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors font-mono text-[14px] uppercase tracking-widest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Work</span>
        </Link>

        <div className="space-y-12">
          <div ref={metaRef} className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--muted)]" />
              <span className="text-[14px] uppercase tracking-[0.2em] font-bold text-[var(--muted)]">
                Web Design
              </span>
            </div>
            <div className="h-px w-8 bg-[var(--border)]" />
            <span className="text-[14px] uppercase tracking-[0.2em] font-bold text-[var(--muted)]">
              Client Work
            </span>
          </div>

          <h1
            ref={titleRef}
            className="text-[2.5rem] sm:text-6xl md:text-8xl lg:text-[9.5rem] font-bold leading-[0.85] tracking-normal uppercase text-[var(--foreground)]"
          >
            Rajbhi
            <br />
            <span className="italic font-light text-[var(--muted)]">Jewellers</span>
          </h1>

          <p
            ref={descriptionRef}
            className="text-lg md:text-2xl font-medium leading-relaxed text-[var(--muted)] max-w-3xl"
          >
            A website for a family jewellery store in Saswad, near Pune. I designed and built it, made the graphics and images on it, and helped the store get it set up.
          </p>

          <a
            href={LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#18280E] text-[#B2EB76] font-mono font-medium text-[15px] tracking-tight rounded-lg px-6 py-3 hover:bg-[#090F05] dark:bg-[var(--foreground)] dark:text-[var(--background)] dark:font-sans dark:font-bold dark:uppercase dark:text-[14px] dark:tracking-wider dark:rounded-2xl dark:hover:opacity-90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18280E] focus-visible:ring-offset-2 dark:focus-visible:ring-white"
          >
            Visit rajbhijewellers.com
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pt-16 border-t border-[var(--border)]">
            <div>
              <dt className="text-[14px] uppercase tracking-[0.2em] font-bold text-[var(--muted)] mb-3">Client</dt>
              <dd className="text-xl font-bold text-[var(--foreground)]">Family jewellery store</dd>
            </div>
            <div>
              <dt className="text-[14px] uppercase tracking-[0.2em] font-bold text-[var(--muted)] mb-3">Platform</dt>
              <dd className="text-xl font-bold text-[var(--foreground)]">Responsive web</dd>
            </div>
            <div>
              <dt className="text-[14px] uppercase tracking-[0.2em] font-bold text-[var(--muted)] mb-3">Scope</dt>
              <dd className="text-xl font-bold text-[var(--foreground)]">Design, build, graphics and images</dd>
            </div>
            <div>
              <dt className="text-[14px] uppercase tracking-[0.2em] font-bold text-[var(--muted)] mb-3">Status</dt>
              <dd className="text-xl font-bold text-[var(--foreground)]">
                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline underline-offset-4 decoration-[var(--border)] hover:decoration-[var(--foreground)] transition-colors"
                >
                  Live
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div aria-hidden="true" className="absolute -bottom-20 -right-20 pointer-events-none opacity-[0.02] select-none">
        <span className="text-[25rem] font-black leading-none tracking-tighter italic uppercase">
          Rajbhi
        </span>
      </div>
    </section>
  );
};

// --- Sections ---

const ContextSection = () => (
  <Section title="Context">
    <div className="space-y-12">
      <Lead>
        Rajbhi Jewellers is a family-run jewellery store in Saswad, a town near Pune. The website shows what the store makes and points people to the store, the map and WhatsApp.
      </Lead>
      <List
        items={[
          { label: "The client", desc: "A local jeweller selling gold, silver, bridal sets and rings, and making pieces to order." },
          { label: "No online shop", desc: "Every button leads to the store, the map or a WhatsApp chat, not a checkout." },
          { label: "Two languages", desc: "The site works in English and Marathi, with a switch in the header." },
        ]}
      />
    </div>
  </Section>
);

const RoleSection = () => (
  <Section title="What I Did">
    <div className="space-y-12">
      <Lead>
        Here is what I worked on.
      </Lead>
      <List
        items={[
          { label: "Design", desc: "The page structure, the layout and the look: deep maroon, gold accents and a serif for the headings." },
          { label: "Development", desc: "Built the site as a responsive website that works on phones and desktops." },
          { label: "Graphics and images", desc: "Made the graphics and the jewellery images used across the page." },
          { label: "Setup", desc: "Helped the store get the website and its images set up and online." },
        ]}
      />
    </div>
  </Section>
);

const WebsiteSection = () => (
  <Section title="The Website">
    <div className="space-y-12">
      <Lead>
        One page, in the order a customer asks their questions: what do you sell, can you make something for me, and where are you.
      </Lead>
      <List
        items={[
          { label: "Hero", desc: "The store name, a large jewellery photo and two buttons: visit the store or message on WhatsApp." },
          { label: "Collections", desc: "Four cards for gold jewellery, chains and pendants, bridal sets and rings." },
          { label: "Made to order", desc: "How custom pieces work, with a button to ask about one on WhatsApp." },
          { label: "Instagram", desc: "A grid of recent pieces that links to the store's Instagram." },
          { label: "Visit us", desc: "Address, opening hours, phone and WhatsApp, with a link to the map." },
        ]}
      />

      <div className="space-y-12 pt-8">
        <Shot shot={SHOTS.hero} sizes={FULL_WIDTH_SIZES} label="Hero" caption="The top of the page." />
        <Shot shot={SHOTS.collections} sizes={FULL_WIDTH_SIZES} label="Collections" caption="Four collections, each with its own image." />
        <Shot shot={SHOTS.madeToOrder} sizes={FULL_WIDTH_SIZES} label="Made to order" caption="Custom pieces, with a WhatsApp button." />
        <Shot shot={SHOTS.instagram} sizes={FULL_WIDTH_SIZES} label="Instagram" caption="Recent pieces from the store's feed." />
        <Shot shot={SHOTS.visit} sizes={FULL_WIDTH_SIZES} label="Visit us" caption="Store details and the map." />
        <Shot
          shot={SHOTS.mobileHero}
          sizes="(min-width: 768px) 300px, 60vw"
          label="Mobile"
          caption="The same page on a phone."
          className="mx-auto max-w-[300px]"
          frameClassName="rounded-[1.75rem]"
        />
      </div>

      <a
        href={LIVE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-mono text-[14px] uppercase tracking-widest text-[var(--foreground)] underline underline-offset-4 decoration-[var(--border)] hover:decoration-[var(--foreground)] transition-colors"
      >
        Visit the live site
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  </Section>
);

const Closing = () => (
  <section className="px-6 py-24 bg-[var(--background)] border-t border-[var(--border)] transition-colors duration-300">
    <div className="max-w-6xl mx-auto">
      <Link
        href="/work"
        className="inline-flex items-center gap-3 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors font-mono text-[14px] uppercase tracking-widest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All work</span>
      </Link>
    </div>
  </section>
);

// --- Main ---

export default function RajbhiJewellers() {
  return (
    <div className="font-sans antialiased bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--foreground)] selection:text-[var(--background)] min-h-screen transition-colors duration-300">
      <div className="w-full relative">
        <Hero />
        <Cover
          href="/work/rajbhi-jewellers"
          image={SHOTS.hero}
          phone={SHOTS.mobileHero}
          caption="The live site on desktop and phone."
        />
        <ContextSection />
        <RoleSection />
        <WebsiteSection />
        <Closing />
      </div>
    </div>
  );
}
