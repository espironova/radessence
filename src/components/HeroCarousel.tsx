"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { formatKES, getProduct, heroSlides, type Product } from "@/lib/products";
import { QuickAdd } from "./AddToCart";

const DURATION_MS = 6500;

type Slide = (typeof heroSlides)[number] & { product: Product };

const slides: Slide[] = heroSlides.flatMap((s) => {
  const product = getProduct(s.slug);
  return product ? [{ ...s, product }] : [];
});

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
      <div className="grid">
        {slides.map((slide, i) => (
          <SlideView key={slide.slug} slide={slide} index={i} active={i === index} />
        ))}
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-gold/25 bg-forest-deep/70 backdrop-blur-sm">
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
          <div className="ml-auto flex flex-1 items-center justify-end gap-3 md:max-w-xl md:gap-6">
            {slides.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}: ${s.product.name}`}
                aria-current={i === index}
                className="group relative flex-1 py-2 text-left"
              >
                <span className={`hidden text-xs tracking-wide transition sm:block ${i === index ? "text-ivory" : "text-ivory/50 group-hover:text-ivory/80"}`}>
                  {s.short}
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

function SlideView({ slide, index, active }: { slide: Slide; index: number; active: boolean }) {
  const p = slide.product;
  const Heading = index === 0 ? "h1" : "h2";

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${slides.length}: ${p.name}`}
      aria-hidden={!active}
      inert={!active}
      className={`relative col-start-1 row-start-1 transition-opacity duration-1000 ease-out md:h-[min(calc(100svh-6.5rem),820px)] md:min-h-[620px] ${
        active ? "z-10 opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Product image: full width on mobile, right ~two-thirds edge to edge on desktop. */}
      <div className={`warm-photo relative aspect-square w-full overflow-hidden ${slide.fit === "contain" ? "bg-white" : ""} sm:aspect-[4/3] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[64%]`}>
        <Image
          src={p.image}
          alt={`${p.name}, ${p.size}`}
          fill
          priority={index === 0}
          sizes="(min-width: 768px) 64vw, 100vw"
          className={`${slide.fit === "contain" ? "object-contain p-10 md:py-28 md:pl-[24%] md:pr-12" : "object-cover md:object-[center_72%]"} transition-transform duration-[8000ms] ease-out ${active ? "scale-100" : "scale-110"}`}
        />
        {/* Blend into the green: from the left on desktop, from the bottom on mobile. */}
        <div aria-hidden className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-deep via-forest-deep/10 to-transparent md:bg-gradient-to-r md:from-forest-deep md:via-forest-deep/5 md:via-30% md:to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 z-[1] hidden h-40 bg-gradient-to-t from-forest-deep/80 to-transparent md:block" />
        {/* Gold frame */}
        <div aria-hidden className="absolute inset-5 z-[2] hidden rounded-t-[12rem] border border-gold/50 md:left-[22%] md:block md:bottom-24" />
      </div>

      {/* Copy */}
      <div className="relative z-10 mx-auto -mt-10 flex max-w-6xl px-5 pb-36 md:mt-0 md:h-full md:items-center md:pb-24">
        <div className={`max-w-lg ${active ? "hero-rise" : ""}`}>
          <p className="eyebrow !text-gold-soft">{slide.kicker}</p>
          <Heading className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            {slide.lead} <em className="text-gold-soft">{slide.accent}</em> {slide.tail}
          </Heading>
          <div className="gold-rule mt-7 max-w-56 text-[10px]">◆</div>
          <p className="mt-6 font-display text-2xl text-ivory">{p.name}</p>
          <p className="mt-1 text-sm uppercase tracking-[0.16em] text-ivory/60">
            {p.size} · {formatKES(p.price)}
          </p>
          <p className="mt-5 max-w-md leading-relaxed text-ivory/80">{slide.body ?? p.summary}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <QuickAdd slug={p.slug} name={p.name} tone="dark" />
            <Link
              href={`/products/${p.slug}`}
              className="rounded-full border border-ivory/30 px-7 py-3.5 text-sm text-ivory transition hover:border-gold-soft hover:text-gold-soft"
            >
              Discover
            </Link>
          </div>
        </div>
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
