import type { Metadata } from "next";
import { linkPreview } from "@/lib/link-previews/metadata";
import { ThemeController } from "@/components/ThemeController";
import { ScrollProgress } from "@/components/ScrollProgress";

const title = "Playground";
const description = "Design experiments and interactive components";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://adityaoswal.in/playground" },
  ...linkPreview("/playground", { title: "Playground | Aditya Oswal", description }),
};

export default function PlaygroundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ScrollProgress />
      {children}
      <ThemeController />
    </>
  );
}

