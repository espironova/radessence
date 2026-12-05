import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { ProductCard } from "@/components/ProductCard";
import { categories, formatKES, getProduct, products } from "@/lib/products";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    openGraph: { title: `${p.name} | Radessence`, description: p.summary, images: [p.image] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const categoryLabel = categories.find((c) => c.id === product.category)?.label;
  const pairs = product.pairsWith.map(getProduct).filter((p) => p !== undefined);

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pt-8 md:grid-cols-2 md:gap-16 md:pt-12">
        <div className="warm-photo relative aspect-square overflow-hidden rounded-[2rem] bg-cream ring-1 ring-gold/30 md:sticky md:top-32 md:self-start">
          <Image src={product.image} alt={`${product.name}, ${product.size}`} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>

        <div>
          <nav className="text-sm text-muted" aria-label="Breadcrumb">
            <Link href="/shop" className="hover:text-gold-ink">Shop</Link>
            <span className="mx-2">/</span>
            <span>Step {product.step} · {categoryLabel}</span>
          </nav>
          <h1 className="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">{product.name}</h1>
          <p className="mt-2 text-sm uppercase tracking-[0.16em] text-muted">{product.descriptor}</p>

          <p className="mt-6 text-2xl">
            {formatKES(product.price)} <span className="text-base text-muted">· {product.size}</span>
          </p>
          <p className="mt-1 text-sm text-leaf">● In stock</p>

          <p className="mt-6 text-lg leading-relaxed text-muted">{product.summary}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {product.benefits.map((b) => (
              <li key={b} className="rounded-full border border-gold/50 bg-cream/60 px-4 py-1.5 text-sm text-forest">
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <AddToCart slug={product.slug} />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-muted">
            <p className="rounded-xl bg-cream/70 px-4 py-3">📦 {site.delivery.headline}</p>
            <p className="rounded-xl bg-cream/70 px-4 py-3">💬 Order & pay via WhatsApp</p>
          </div>

          <div className="mt-10 divide-y divide-linen border-y border-linen">
            <Detail title="How to use" open>
              {product.howToUse}
            </Detail>
            <Detail title="Full ingredients">
              {product.ingredients || "The full ingredient list is printed on the pack. Message us on WhatsApp and we'll share it right away."}
            </Detail>
            <Detail title="Delivery & payment">
              {site.delivery.detail} Payment is made once your order is confirmed on WhatsApp.
            </Detail>
            <Detail title="Good to know">
              New to a product? Patch test on a small area of skin 24 hours before first use. Avoid contact with eyes. Discontinue use if
              irritation occurs.
            </Detail>
          </div>
        </div>
      </section>

      {pairs.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-24">
          <p className="eyebrow">Complete the ritual</p>
          <h2 className="mt-3 font-display text-4xl text-forest">Pairs beautifully with</h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {pairs.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function Detail({ title, children, open }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="group py-5" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between font-display text-xl text-forest">
        {title}
        <span className="text-gold transition group-open:rotate-45">+</span>
      </summary>
      <p className="mt-3 leading-relaxed text-muted">{children}</p>
    </details>
  );
}
