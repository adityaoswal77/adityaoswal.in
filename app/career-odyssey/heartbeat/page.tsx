import type { Metadata } from "next";
import { HeartbeatOdyssey } from "@/components/career-odyssey/HeartbeatOdyssey";

export const metadata: Metadata = {
  title: "Career Odyssey · Heartbeat",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <HeartbeatOdyssey />;
}
