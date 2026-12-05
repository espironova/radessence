import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our story",
  description: "Radessence is a Kenyan skincare brand built on a simple belief: caring for your skin should feel special, without costing a fortune.",
};

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-5 pt-16 text-center">
        <p className="eyebrow">Our story</p>
        <h1 className="mt-4 font-display text-5xl leading-tight text-forest sm:text-6xl">
          Caring for your skin should feel <em className="text-gold-ink">special</em>.
        </h1>
        <div className="gold-rule mx-auto mt-8 max-w-xs text-xs">◆</div>
        <p className="mt-8 text-lg leading-relaxed text-muted">
          Radessence is a Kenyan skincare brand built on a simple belief: caring for your skin should feel special, without costing a
          fortune. Every detail, from the packaging to the way we talk about our products, is meant to make your everyday routine feel
          a little more intentional.
        </p>
      </section>

      <section className="mx-auto mt-16 grid max-w-6xl gap-4 px-5 sm:grid-cols-3">
        {["/products/gentle-face-cleanser.jpg", "/products/moisturiser.jpg", "/products/lip-balm.jpg"].map((src) => (
          <div key={src} className="warm-photo relative aspect-square overflow-hidden rounded-[2rem] bg-cream ring-1 ring-gold/30">
            <Image src={src} alt="" fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
          </div>
        ))}
      </section>

      <section className="mx-auto mt-20 grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        {[
          ["Thoughtful skincare", "A focused first collection that covers the essentials, from cleansing to lip care. Nothing you don't need."],
          ["Refined experiences", "Warm ivory, deep green and a touch of gold. The same care on the label, online and on social."],
          ["Accessible luxury", "Products that feel special in your hands, priced so they can be part of every day."],
        ].map(([t, d]) => (
          <div key={t} className="border-t border-gold/50 pt-6">
            <h2 className="font-display text-3xl text-forest">{t}</h2>
            <p className="mt-3 leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-20 max-w-3xl px-5 text-center">
        <h2 className="font-display text-4xl text-forest">Honest, clear, and Kenyan</h2>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          We&apos;re starting in Kenya, selling directly to you and sharing clear, honest product information so you know exactly what
          you&apos;re using. As we grow, we hope to reach you through trusted retail and distribution partners too.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="rounded-full bg-forest px-7 py-3.5 text-sm text-ivory hover:bg-forest-deep">Shop the collection</Link>
          <Link href="/partners" className="rounded-full border border-forest/30 px-7 py-3.5 text-sm text-forest hover:border-forest">Become a stockist</Link>
        </div>
      </section>
    </>
  );
}
