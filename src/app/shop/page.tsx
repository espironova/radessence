import type { Metadata } from "next";
import { ShopGrid } from "@/components/ShopGrid";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop the Radessence collection: cleanser, toner, serums, moisturiser and lip balm. Order on WhatsApp.",
};

export default function ShopPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-14">
      <p className="eyebrow">Shop</p>
      <h1 className="mt-3 font-display text-5xl text-forest sm:text-6xl">The collection</h1>
      <p className="mt-4 max-w-xl text-muted">
        Six essentials, from cleansing to lip care. Add what you need to your cart and send your order on WhatsApp.
      </p>
      <ShopGrid />
    </section>
  );
}
