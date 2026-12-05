"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { formatKES, getProduct, heroSlides, type Product } from "@/lib/products";
import { QuickAdd } from "./AddToCart";

const DURATION_MS = 6500;

type Slide = { kind: "brand" } | { kind: "product"; product: Product; short: string; kicker: string; lead: string; accent: string; tail: string };

const slides: Slide[] = [
  { kind: "brand" },
  ...heroSlides.flatMap((s) => {
    const product = getProduct(s.slug);
    return product ? [{ kind: "product" as const, product, ...s }] : [];
  }),
];

const tabLabel = (s: Slide) => (s.kind === "brand" ? "The Collection" : s.short);

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const startX = useRef<number | null>(null);

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), []);
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured products"
      className="relative overflow-hidden bg-forest-deep text-ivory"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
      }}
    >
      {/* Atmosphere: warm gold glow and a faint clover watermark. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(195,154,58,0.22),transparent_55%),radial-gradient(ellipse_at_10%_110%,rgba(47,122,62,0.35),transparent_50%)]" />
      <Image aria-hidden src="/brand/clover.png" alt="" width={236} height={186} className="pointer-events-none absolute -left-24 top-10 w-[34rem] opacity-[0.04] grayscale" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />

      <div className="grid">
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!active}
              inert={!active}
              className={`col-start-1 row-start-1 transition-opacity duration-1000 ease-out ${active ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-40 pt-10 md:min-h-[min(calc(100svh-6.5rem),820px)] md:grid-cols-[1.05fr_1fr] md:gap-16 md:pb-32 md:pt-16">
                {slide.kind === "brand" ? <BrandSlide active={active} /> : <ProductSlide slide={slide} active={active} />}
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 border-t border-gold/25 bg-forest-deep/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-5 px-5 py-4">
          <p className="font-mark text-sm tracking-[0.2em] text-gold-soft tabular-nums">
            {String(index + 1).padStart(2, "0")}
            <span className="mx-2 text-ivory/40">/</span>
            <span className="text-ivory/50">{String(slides.length).padStart(2, "0")}</span>
          </p>
          <div className="flex gap-2">
            <ArrowButton dir="prev" onClick={prev} />
            <ArrowButton dir="next" onClick={next} />
          </div>

          <div className="ml-auto flex flex-1 items-center justify-end gap-2 md:gap-6">
            {slides.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}: ${tabLabel(s)}`}
                aria-current={i === index}
                className="group relative flex-1 py-2 text-left md:max-w-36"
              >
                <span className={`hidden text-xs tracking-wide transition md:block ${i === index ? "text-ivory" : "text-ivory/50 group-hover:text-ivory/80"}`}>
                  {tabLabel(s)}
                </span>
                <span className="mt-2 block h-[2px] overflow-hidden rounded-full bg-ivory/15">
                  {i === index && (
                    <span
                      key={index}
                      className="hero-progress block h-full bg-gold"
                      style={{ ["--hero-duration" as string]: `${DURATION_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                      onAnimationEnd={next}
                    />
                  )}
                  {i < index && <span className="block h-full bg-gold/60" />}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BrandSlide({ active }: { active: boolean }) {
  return (
    <>
      <div className={active ? "hero-rise" : ""}>
        <p className="eyebrow !text-gold-soft">Kenyan skincare · First collection</p>
        <h1 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
          Beauty, <em className="text-gold-soft">thoughtfully</em> refined.
        </h1>
        <div className="gold-rule mt-7 max-w-56 text-[10px]">◆</div>
        <p className="mt-7 max-w-md text-lg leading-relaxed text-ivory/75">
          Caring for your skin should feel special, without costing a fortune. Six essentials, from cleanser to lip balm.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/shop" className="rounded-full bg-gold px-7 py-3.5 text-sm font-medium tracking-wide text-forest-deep transition hover:bg-gold-soft">
            Shop the collection
          </Link>
          <Link href="/#ritual" className="rounded-full border border-ivory/30 px-7 py-3.5 text-sm text-ivory transition hover:border-gold-soft hover:text-gold-soft">
            Discover the ritual
          </Link>
        </div>
      </div>
      <div className="relative mx-auto flex w-full max-w-lg items-end justify-center gap-3 sm:gap-5">
        <Arch src="/products/illumine-serum.jpg" className="w-[28%] translate-y-6" active={active} delay={150} />
        <Arch src="/products/elixir-serum.jpg" className="w-[40%]" active={active} priority />
        <Arch src="/products/moisturiser.jpg" className="w-[28%] translate-y-6" active={active} delay={300} />
      </div>
    </>
  );
}

function ProductSlide({ slide, active }: { slide: Extract<Slide, { kind: "product" }>; active: boolean }) {
  const p = slide.product;
  return (
    <>
      <div className={`order-2 md:order-1 ${active ? "hero-rise" : ""}`}>
        <p className="eyebrow !text-gold-soft">
          Step {p.step} · {slide.kicker}
        </p>
        <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
          {slide.lead} <em className="text-gold-soft">{slide.accent}</em> {slide.tail}
        </h2>
        <div className="gold-rule mt-7 max-w-56 text-[10px]">◆</div>
        <p className="mt-6 font-display text-2xl text-ivory">{p.name}</p>
        <p className="mt-1 text-sm uppercase tracking-[0.16em] text-ivory/60">
          {p.size} · {formatKES(p.price)}
        </p>
        <p className="mt-5 max-w-md leading-relaxed text-ivory/75">{p.summary}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <QuickAdd slug={p.slug} name={p.name} tone="dark" />
          <Link href={`/products/${p.slug}`} className="rounded-full border border-ivory/30 px-7 py-3.5 text-sm text-ivory transition hover:border-gold-soft hover:text-gold-soft">
            Discover
          </Link>
        </div>
      </div>
      <div className="order-1 mx-auto w-full max-w-[16rem] sm:max-w-xs md:order-2 md:max-w-sm">
        <Arch src={p.image} alt={`${p.name}, ${p.size}`} className="w-full" active={active} />
      </div>
    </>
  );
}

function Arch({
  src,
  alt = "",
  className = "",
  active,
  priority,
  delay = 0,
}: {
  src: string;
  alt?: string;
  className?: string;
  active: boolean;
  priority?: boolean;
  delay?: number;
}) {
  return (
    <div className={`rounded-t-full border border-gold/50 p-1.5 sm:p-2 ${className}`}>
      <div className="warm-photo relative aspect-[3/4] overflow-hidden rounded-t-full bg-cream">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 28vw, 60vw"
          style={{ transitionDelay: `${delay}ms` }}
          className={`object-cover transition-transform duration-[7000ms] ease-out ${active ? "scale-100" : "scale-110"}`}
        />
      </div>
    </div>
  );
}

function ArrowButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous slide" : "Next slide"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold-soft transition hover:bg-gold hover:text-forest-deep"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className={dir === "prev" ? "rotate-180" : ""}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
