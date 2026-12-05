"use client";

import Link from "next/link";
import { useBag } from "@/lib/bag-store";
import { Logo } from "./Logo";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/#ritual", label: "The Ritual" },
  { href: "/about", label: "Our Story" },
  { href: "/partners", label: "Stockists" },
];

export function Header() {
  const lines = useBag();
  const count = lines.reduce((n, l) => n + l.qty, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-linen/80 bg-ivory/90 backdrop-blur">
      <div className="bg-forest px-4 py-2 text-center text-xs tracking-wide text-ivory">
        Order on WhatsApp · Delivery across Kenya · Pay on confirmation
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
          href="/bag"
          className="relative flex items-center gap-2 rounded-full border border-forest/20 px-4 py-2 text-sm text-forest transition hover:border-forest"
        >
          <BagIcon />
          <span>Bag</span>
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

function BagIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}
