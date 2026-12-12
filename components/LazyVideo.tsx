"use client";

import { useEffect, useRef } from "react";

// `autoPlay` fetches and decodes the whole file on page load even when the video sits below the fold,
// and keeps decoding once scrolled past. Fetch and run it only while on screen; under reduced motion
// it stays paused on its first frame (or poster).
export function LazyVideo({ src, className, poster }: { src: string; className: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.preload = "metadata";
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <video ref={ref} src={src} poster={poster} className={className} preload="none" loop muted playsInline />;
}
