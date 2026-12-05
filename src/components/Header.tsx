"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { Logo } from "./Logo";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/#routine", label: "The Routine" },
  { href: "/about", label: "Our Story" },
  { href: "/partners", label: "Stockists" },
];

export function Header() {
  const lines = useCart();
  const count = lines.reduce((n, l) => n + l.qty, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/30 bg-ivory/90 backdrop-blur">
      <div className="bg-forest-deep px-4 py-2 text-center text-xs tracking-[0.12em] text-gold-soft">
        Order on WhatsApp · Delivery across Kenya<span className="hidden sm:inline"> · Pay on confirmation</span>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-ink transition-colors hover:text-gold-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/cart"
          className="relative flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2 text-sm text-forest transition hover:border-forest"
        >
          <CartIcon />
          <span>Cart</span>
          {count > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-forest px-1.5 text-[11px] font-medium text-ivory">
              {count}
            </span>
          )}
        </Link>
      </div>
      <nav className="flex justify-center gap-6 border-t border-linen/60 py-2.5 text-sm md:hidden">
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
