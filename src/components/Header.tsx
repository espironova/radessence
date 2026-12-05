"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useCart } from "@/lib/cart-store";
import { Logo } from "./Logo";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/#routine", label: "The Routine" },
  { href: "/about", label: "Our Story" },
  { href: "/partners", label: "Stockists" },
];

const subscribeScroll = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};
const useScrolled = (threshold: number) =>
  useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > threshold,
    () => false,
  );

/**
 * Site header. With `overlay` (home page) it floats over the hero, transparent at the top
 * of the page, and turns solid ivory once the visitor scrolls.
 */
export function Header({ overlay = false }: { overlay?: boolean }) {
  const lines = useCart();
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const scrolled = useScrolled(60);
  const floating = overlay && !scrolled;

  return (
    <header
      className={`${overlay ? "fixed inset-x-0" : "sticky"} top-0 z-[60] transition-[background-color,border-color] duration-500 ${
        floating ? "border-b border-transparent bg-transparent" : "border-b border-gold/30 bg-ivory/90 backdrop-blur"
      }`}
    >
      <div className="bg-forest-deep px-4 py-2 text-center text-xs tracking-[0.12em] text-gold-soft">
        Order on WhatsApp · Delivery across Kenya<span className="hidden sm:inline"> · Pay on confirmation</span>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
        <Logo tone={floating ? "overlay" : "default"} />
        <nav
          className={`hidden items-center gap-8 rounded-full border px-7 py-2.5 text-sm transition-colors duration-500 md:flex ${
            floating ? "border-gold/30 bg-forest-deep/80 text-ivory backdrop-blur-md" : "border-transparent text-ink"
          }`}
        >
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={`transition-colors ${floating ? "hover:text-gold-soft" : "hover:text-gold-ink"}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/cart"
          className={`relative flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2 text-sm transition ${
            floating ? "bg-forest text-ivory shadow-[0_6px_20px_rgba(12,42,26,0.25)] hover:bg-forest-deep" : "text-forest hover:border-forest"
          }`}
        >
          <CartIcon />
          <span>Cart</span>
          {count > 0 && (
            <span
              className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-medium ${
                floating ? "bg-gold text-forest-deep" : "bg-forest text-ivory"
              }`}
            >
              {count}
            </span>
          )}
        </Link>
      </div>
      <nav className={`flex justify-center gap-6 py-2.5 text-sm md:hidden ${floating ? "" : "border-t border-linen/60"}`}>
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="text-ink hover:text-gold-ink">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function CartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2" />
      <circle cx="9.5" cy="19.5" r="1.2" />
      <circle cx="17" cy="19.5" r="1.2" />
    </svg>
  );
}
