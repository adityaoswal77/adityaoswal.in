import type { Metadata } from "next";
import { DeckOdyssey } from "@/components/career-odyssey/DeckOdyssey";

export const metadata: Metadata = {
  title: "Career Odyssey · Deck",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <DeckOdyssey />;
}
