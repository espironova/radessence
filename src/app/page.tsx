import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { getProduct, products, routine } from "@/lib/products";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-2 md:pt-16">
        <div>
          <p className="eyebrow">Kenyan skincare · First collection</p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] text-forest sm:text-6xl lg:text-7xl">
            Beauty, <em className="text-gold-ink">thoughtfully</em> refined.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Caring for your skin should feel special, without costing a fortune. Six essentials, from cleanser to lip balm,
            made to turn an everyday routine into something more intentional.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="rounded-full bg-forest px-7 py-3.5 text-sm font-medium tracking-wide text-ivory hover:bg-forest-deep">
              Shop the collection
            </Link>
            <Link href="/#ritual" className="rounded-full border border-forest/30 px-7 py-3.5 text-sm text-forest hover:border-forest">
              Discover the ritual
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cream">
            <Image
              src="/products/elixir-serum.jpg"
              alt="Radessence Elixir 5-in-1 Serum, 30 ml amber dropper bottle"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 hidden w-40 overflow-hidden rounded-2xl border-4 border-ivory shadow-lg sm:block">
            <Image src="/products/illumine-serum.jpg" alt="" width={320} height={320} className="aspect-square object-cover" />
          </div>
        </div>
      </section>

      {/* Values strip */}
      <section className="border-y border-linen bg-cream/60">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 text-center sm:grid-cols-3">
          {["Thoughtful skincare", "Refined experiences", "Accessible luxury"].map((v) => (
            <p key={v} className="font-display text-2xl italic text-forest">
              {v}
            </p>
          ))}
        </div>
      </section>

      {/* Ritual */}
      <section id="ritual" className="mx-auto max-w-6xl scroll-mt-32 px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">The Radessence ritual</p>
          <h2 className="mt-4 font-display text-4xl text-forest sm:text-5xl">Five steps. Every day.</h2>
          <div className="gold-rule mx-auto mt-6 max-w-xs text-xs">◆</div>
        </div>
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {routine.map((r) => {
            const p = getProduct(r.slug)!;
            return (
              <li key={r.step}>
                <Link href={`/products/${p.slug}`} className="group block">
                  <div className="relative aspect-square overflow-hidden rounded-full border border-gold/40 bg-cream">
                    <Image src={p.image} alt="" fill sizes="200px" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <p className="mt-5 font-mark text-xs tracking-[0.2em] text-gold-ink">Step {r.step}</p>
                  <h3 className="mt-1 font-display text-2xl text-forest">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted">{r.text}</p>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Collection */}
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">The collection</p>
            <h2 className="mt-3 font-display text-4xl text-forest sm:text-5xl">Our first essentials</h2>
          </div>
          <Link href="/shop" className="hidden text-sm text-gold-ink underline underline-offset-4 sm:block">
            View all
          </Link>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Ordering */}
      <section id="ordering" className="mx-auto mt-16 max-w-6xl scroll-mt-32 px-5">
        <div className="overflow-hidden rounded-[2rem] bg-forest px-6 py-14 text-ivory sm:px-14">
          <p className="eyebrow !text-gold-soft">How ordering works</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl sm:text-5xl">Simple, personal, on WhatsApp.</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              ["Fill your cart", "Choose your products and quantities here on the site. No account needed."],
              ["Send on WhatsApp", "Your order is written out for you. Just tap send and we'll reply."],
              ["We confirm & deliver", "We confirm the total and delivery fee, you pay, and your order is on its way."],
            ].map(([t, d], i) => (
              <li key={t}>
                <span className="font-display text-5xl text-gold-soft">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-medium">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-ivory/70">{site.delivery.detail}</p>
        </div>
      </section>

      {/* Story teaser */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-24 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-cream">
          <Image src="/products/hydra-infusion-toner.jpg" alt="Hydra Infusion toner in soft light" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 font-display text-4xl text-forest sm:text-5xl">Honest products, clearly explained.</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Every detail, from the label to the way we talk about our products, is meant to make your routine feel a little more
            special. And we tell you exactly what you&apos;re putting on your skin.
          </p>
          <Link href="/about" className="mt-6 inline-block text-sm text-gold-ink underline underline-offset-4">
            Read our story →
          </Link>
        </div>
      </section>
    </>
  );
}
