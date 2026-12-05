import Image from "next/image";
import Link from "next/link";
import { formatKES, type Product } from "@/lib/products";
import { QuickAdd } from "./AddToCart";

export function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.slug}`;
  return (
    <article className="group flex flex-col">
      <Link href={href} className="warm-photo relative block aspect-square overflow-hidden rounded-2xl bg-cream ring-1 ring-gold/30">
        <Image
          src={product.image}
          alt={`${product.name}, ${product.size}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-[1.03]"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 rounded-full border border-gold/40 bg-ivory/90 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-forest">
            {product.badge}
          </span>
        )}
      </Link>
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">{product.descriptor}</p>
        <h3 className="mt-1 font-display text-2xl leading-tight text-forest">
          <Link href={href}>{product.name}</Link>
        </h3>
        <div className="mt-auto flex items-center justify-between pt-4">
          <p className="text-sm">
            <span className="font-medium">{formatKES(product.price)}</span>
            <span className="text-muted"> · {product.size}</span>
          </p>
          <QuickAdd slug={product.slug} name={product.name} />
        </div>
      </div>
    </article>
  );
}
