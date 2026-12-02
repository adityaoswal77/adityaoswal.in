import type { Metadata } from "next";
import { IndexOdyssey } from "@/components/career-odyssey/IndexOdyssey";

export const metadata: Metadata = {
  title: "Career Odyssey · Index",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <IndexOdyssey />;
}
