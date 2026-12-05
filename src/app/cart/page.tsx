import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = { title: "Your cart", robots: { index: false } };

export default function CartPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-14">
      <p className="eyebrow">Your cart</p>
      <h1 className="mt-3 font-display text-5xl text-forest">Ready when you are</h1>
      <CartView />
    </section>
  );
}
