import type { Metadata } from "next";
import { linkPreview } from "@/lib/link-previews/metadata";

const title = "Rajbhi Jewellers Website";
const description =
  "Client project: design, development and the graphics and images for the website of a family jewellery store in Saswad, Pune.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work/rajbhi-jewellers" },
  ...linkPreview("/work/rajbhi-jewellers", { title, description }),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
