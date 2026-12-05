import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getProduct, products, routine } from "@/lib/products";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <HeroCarousel />

      {/* Values strip */}
      <section className="border-b border-gold/30 bg-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-3 px-5 py-7 text-center sm:flex-row sm:gap-10">
          {["Thoughtful skincare", "Refined experiences", "Accessible luxury"].map((v, i) => (
            <p key={v} className="flex items-center gap-10 font-display text-2xl italic text-forest">
              {i > 0 && <span aria-hidden className="hidden text-xs not-italic text-gold sm:inline">◆</span>}
              {v}
            </p>
          ))}
        </div>
      </section>

      {/* Collection */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-24">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading eyebrow="The collection" title="Our first essentials" />
            <Link href="/shop" className="hidden text-sm text-gold-ink underline underline-offset-4 sm:block">
              View all
            </Link>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* The Refined Routine */}
      <section id="routine" className="scroll-mt-32 border-y border-gold/30 bg-cream/70">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <SectionHeading eyebrow="The Refined Routine" title="Five steps. Every day." center />
          <ol className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
            {routine.map((r) => {
              const p = getProduct(r.slug)!;
              return (
                <li key={r.step} className="text-center">
                  <Link href={`/products/${p.slug}`} className="group block">
                    <div className="mx-auto rounded-t-full border border-gold/50 p-1.5">
                      <div className="warm-photo relative aspect-[3/4] overflow-hidden rounded-t-full bg-cream">
                        <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 200px, 45vw" className="object-cover transition duration-700 group-hover:scale-105" />
                      </div>
                    </div>
                    <p className="mt-5 font-mark text-xs tracking-[0.2em] text-gold-ink">Step {r.step}</p>
                    <h3 className="mt-1 font-display text-2xl text-forest">{r.title}</h3>
                    <p className="mx-auto mt-1 max-w-[14rem] text-sm text-muted">{r.text}</p>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Ordering */}
      <section id="ordering" className="relative scroll-mt-32 overflow-hidden bg-forest text-ivory">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(195,154,58,0.2),transparent_50%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-24">
          <SectionHeading eyebrow="How ordering works" title="Simple, personal, on WhatsApp." dark />
          <ol className="mt-14 grid gap-10 sm:grid-cols-3">
            {[
              ["Fill your cart", "Choose your products and quantities here on the site. No account needed."],
              ["Send on WhatsApp", "Your order is written out for you. Just tap send and we'll reply."],
              ["We confirm & deliver", "We confirm the total and delivery fee, you pay, and your order is on its way."],
            ].map(([t, d], i) => (
              <li key={t} className="border-t border-gold/40 pt-6">
                <span className="font-display text-5xl text-gold-soft">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-medium">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 text-sm text-ivory/65">{site.delivery.detail}</p>
        </div>
      </section>

      {/* Story teaser */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2">
        <div className="mx-auto w-full max-w-md rounded-t-full border border-gold/50 p-2">
          <div className="warm-photo relative aspect-[4/5] overflow-hidden rounded-t-full bg-cream">
            <Image src="/products/hydra-infusion-toner.jpg" alt="Hydra Infusion toner in soft light" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Our story" title="Honest products, clearly explained." />
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Every detail, from the label to the way we talk about our products, is meant to make your routine feel a little more
            special. And we tell you exactly what you&apos;re putting on your skin.
          </p>
          <Link href="/about" className="mt-8 inline-block rounded-full border border-gold px-7 py-3.5 text-sm text-forest transition hover:bg-forest hover:text-ivory">
            Read our story
          </Link>
        </div>
      </section>
    </>
  );
}
