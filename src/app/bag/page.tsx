import type { Metadata } from "next";
import { BagView } from "@/components/BagView";

export const metadata: Metadata = { title: "Your bag", robots: { index: false } };

export default function BagPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-14">
      <p className="eyebrow">Your bag</p>
      <h1 className="mt-3 font-display text-5xl text-forest">Ready when you are</h1>
      <BagView />
    </section>
  );
}
