"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { MockupVideo, SkeletonScreen } from "@/components/WorkCard";

export function WorkTile({
  project,
  className = "",
  aspectClassName = "aspect-[16/10]",
}: {
  project: typeof PROJECTS[number];
  className?: string;
  aspectClassName?: string;
}) {
  const categories = Array.isArray(project.category) ? project.category : [project.category];
  const isVideo = /\.(mov|mp4|webm)$/i.test(project.mockup);
  const isPhone = "mockupFit" in project && project.mockupFit === "phone";
  const external = "external" in project && project.external;

  return (
    <Link
      href={project.href || "#"}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group block focus-visible:outline-none ${className}`}
    >
      <div
        className={`relative ${aspectClassName} overflow-hidden rounded-[1.5rem] dark:rounded-[1rem] bg-[var(--tile)] dark:bg-[var(--tile-dark)] group-focus-visible:ring-2 group-focus-visible:ring-[#090F05] group-focus-visible:ring-offset-2 dark:group-focus-visible:ring-white`}
        style={{
          ["--tile" as string]: `color-mix(in srgb, ${project.pastel} 60%, #FFFFFF)`,
          ["--tile-dark" as string]: `color-mix(in srgb, ${project.accent} 12%, #0A0A0A)`,
        }}
      >
        <div
          className={`absolute ${isPhone ? "inset-x-[8%] inset-y-[7%]" : "inset-x-[8%] inset-y-[10%]"} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
        >
          {project.mockup && isVideo ? (
            <MockupVideo src={project.mockup} className="h-full w-full object-contain" />
          ) : project.mockup ? (
            <Image
              src={project.mockup}
              alt={`${project.title} interface preview`}
              fill
              sizes="(max-width: 768px) 90vw, 1000px"
              className="object-contain drop-shadow-[0_16px_32px_rgba(9,15,5,0.14)] dark:drop-shadow-[0_16px_32px_rgba(0,0,0,0.6)]"
            />
          ) : (
            <div className="mx-auto h-full max-w-[320px] overflow-hidden rounded-2xl">
              <SkeletonScreen accent={project.accent} tint={project.pastel} />
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="flex items-center gap-1.5 text-lg md:text-xl font-medium tracking-tight text-[#090F05] dark:text-white">
            {project.title}
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 opacity-0 -translate-x-1 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0 motion-reduce:transition-none"
            />
          </h3>
          <p className="mt-1 text-sm text-[var(--muted)]">{project.description}</p>
        </div>
        <span className="hidden sm:block shrink-0 pt-1 text-sm text-[var(--muted)]">{categories.join(" · ")}</span>
      </div>
    </Link>
  );
}
