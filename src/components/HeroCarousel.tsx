"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatKES, getProduct, heroSlides, type HeroSlide, type Product } from "@/lib/products";
import { QuickAdd } from "./AddToCart";
import { GoldDust } from "./GoldDust";

/**
 * "The Golden Drop" hero.
 * Changing slide: a gold drop falls into the pool under the product, gold ripples spread
 * from the impact point, and the next slide is revealed by a circle growing from that point.
 */

const DURATION_MS = 7000; // time on each slide
const FALL_MS = 620; // matches .drop-fall
const REVEAL_MS = 1150;

type Slide = HeroSlide & { product: Product };
type Phase = "idle" | "fall" | "reveal";
type Impact = { x: number; y: number; r: number };

const slides: Slide[] = heroSlides.flatMap((s) => {
  const product = getProduct(s.slug);
  return product ? [{ ...s, product }] : [];
});

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [incoming, setIncoming] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [impact, setImpact] = useState<Impact>({ x: 0, y: 0, r: 0 });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const poolRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const startX = useRef<number | null>(null);
  const raf = useRef(0);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const goTo = useCallback(
    (target: number) => {
      const i = (target + slides.length) % slides.length;
      if (phase !== "idle" || i === current) return;

      const section = sectionRef.current;
      const pool = poolRefs.current[i];
      if (!section || !pool || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCurrent(i);
        return;
      }

      // Impact point = centre of the incoming slide's pool, relative to the hero.
      const s = section.getBoundingClientRect();
      const p = pool.getBoundingClientRect();
      const x = p.left + p.width / 2 - s.left;
      const y = p.top + p.height / 2 - s.top;
      const r = Math.hypot(Math.max(x, s.width - x), Math.max(y, s.height - y));

      setImpact({ x, y, r });
      setIncoming(i);
      setPhase("fall");
      timers.current.push(
        setTimeout(() => setPhase("reveal"), FALL_MS),
        setTimeout(() => {
          setCurrent(i);
          setIncoming(null);
          setPhase("idle");
        }, FALL_MS + REVEAL_MS),
      );
    },
    [phase, current],
  );

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);
  const paused = hovered || focused || phase !== "idle";
  const shown = incoming ?? current;

  // Gentle pointer parallax (mouse only), written to CSS variables to avoid re-renders.
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = sectionRef.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", (((clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      el.style.setProperty("--py", (((clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Featured products"
      className="relative overflow-hidden bg-forest-deep text-ivory"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerMove={onPointerMove}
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
        {slides.map((slide, i) => {
          const isCurrent = i === current;
          const isIncoming = i === incoming;
          const clip = isIncoming
            ? {
                clipPath: `circle(${phase === "reveal" ? impact.r : 0}px at ${impact.x}px ${impact.y}px)`,
                transition: phase === "reveal" ? `clip-path ${REVEAL_MS}ms cubic-bezier(0.6, 0, 0.3, 1)` : "none",
              }
            : undefined;
          return (
            <SlideView
              key={slide.slug}
              slide={slide}
              index={i}
              active={i === shown}
              layer={isIncoming ? "incoming" : isCurrent ? "current" : "hidden"}
              animateIn={(isCurrent && phase === "idle") || (isIncoming && phase === "reveal")}
              style={clip}
              poolRef={(el) => {
                poolRefs.current[i] = el;
              }}
            />
          );
        })}
      </div>

      {/* Gold dust floats above every slide. */}
      <GoldDust className="absolute inset-0 z-30 h-full w-full" />

      {/* The drop and its ripples. */}
      {phase === "fall" && (
        <div aria-hidden className="drop-fall pointer-events-none absolute z-40" style={{ left: impact.x, ["--impact-y" as string]: `${impact.y}px` }}>
          <GoldenDropShape />
        </div>
      )}
      {phase === "reveal" && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-40">
          <span
            className="impact-flash absolute h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,230,160,0.9),rgba(214,168,62,0.35)_40%,transparent_70%)]"
            style={{ left: impact.x, top: impact.y }}
          />
          {[0, 220, 440].map((delay) => (
            <span
              key={delay}
              className="ripple absolute aspect-[1/0.32] w-[min(160vw,1900px)] rounded-[50%] border-[1.5px] border-gold/70"
              style={{ left: impact.x, top: impact.y, animationDelay: `${delay}ms` }}
            />
          ))}
        </div>
      )}

      {/* Controls */}
      {/* Slide indicators, sitting on the green under the copy. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-50 md:bottom-10">
        <div className="mx-auto max-w-6xl px-5">
          <div className="pointer-events-auto flex max-w-sm gap-4 md:gap-6">
            {slides.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show slide ${i + 1}: ${s.product.name}`}
                aria-current={i === shown}
                className="group relative flex-1 py-2 text-left"
              >
                <span className={`block text-xs tracking-wide transition ${i === shown ? "text-ivory" : "text-ivory/50 group-hover:text-ivory/80"}`}>
                  {s.short}
                </span>
                <span className="mt-2 block h-[2px] overflow-hidden rounded-full bg-ivory/20">
                  {i === current && phase === "idle" && (
                    <span
                      key={current}
                      className="hero-progress block h-full bg-gold"
                      style={{ ["--hero-duration" as string]: `${DURATION_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                      onAnimationEnd={next}
                    />
                  )}
                  {(i < shown || (i === current && phase !== "idle")) && <span className="block h-full bg-gold/60" />}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SlideView({
  slide,
  index,
  active,
  layer,
  animateIn,
  style,
  poolRef,
}: {
  slide: Slide;
  index: number;
  active: boolean;
  layer: "current" | "incoming" | "hidden";
  animateIn: boolean;
  style?: React.CSSProperties;
  poolRef: (el: HTMLDivElement | null) => void;
}) {
  const p = slide.product;
  const Heading = index === 0 ? "h1" : "h2";

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${slides.length}: ${p.name}`}
      aria-hidden={!active}
      inert={!active}
      style={{ ["--tone-bg" as string]: slide.tone.bg, ["--tone-ivory" as string]: slide.tone.ivory, ...style }}
      className={`hero-bg relative col-start-1 row-start-1 overflow-hidden md:h-[min(100svh,920px)] md:min-h-[720px] ${
        layer === "incoming" ? "z-20" : layer === "current" ? "z-10" : "invisible"
      }`}
    >
      {/* Atmosphere: drifting glow behind the product, a cooler green glow, faint clover. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 [transform:translate3d(calc(var(--px,0)*18px),calc(var(--py,0)*12px),0)]">
        <div
          className="glow-drift absolute left-[5%] top-[4%] h-[60%] w-[90%] rounded-full blur-3xl md:left-[48%] md:top-[6%] md:h-[88%] md:w-[52%]"
          style={{ background: `radial-gradient(closest-side, ${slide.tone.glow}, transparent)` }}
        />
        <div className="absolute -bottom-1/3 -left-1/4 h-[80%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(47,122,62,0.35),transparent)] blur-2xl" />
      </div>
      <Image aria-hidden src="/brand/clover.png" alt="" width={236} height={186} className="pointer-events-none absolute -left-24 top-8 hidden w-[30rem] opacity-[0.035] grayscale md:block" />

      <div className="relative mx-auto grid h-full max-w-6xl px-5 pt-36 md:grid-cols-[1fr_1fr] md:grid-rows-1 md:items-center md:pt-28">
        {/* Product stage */}
        <div className="relative flex h-[380px] items-end justify-center pb-10 sm:h-[460px] md:order-2 md:h-full md:pb-24">
          {/* Gold arch outline behind the product */}
          <div
            aria-hidden
            className="absolute bottom-[12%] left-1/2 h-[80%] w-[64%] -translate-x-1/2 rounded-t-full border border-gold/60 md:bottom-20 md:h-[80%] md:w-[66%]"
          />
          <div
            className="relative flex items-end justify-center [transform:translate3d(calc(var(--px,0)*-14px),calc(var(--py,0)*-8px),0)]"
            style={{ height: `${slide.scale * 100}%` }}
          >
            <div className="float-bob relative h-full">
              <Image
                src={slide.cutout.src}
                alt={`${p.name}, ${p.size}`}
                width={slide.cutout.width}
                height={slide.cutout.height}
                priority={index === 0}
                sizes="(min-width: 768px) 30vw, 60vw"
                className="relative z-10 h-full w-auto drop-shadow-[0_28px_32px_rgba(60,45,15,0.28)]"
              />
            </div>
            {/* The pool the drop falls into */}
            <div
              aria-hidden
              className="absolute bottom-0 left-1/2 h-10 w-[180%] min-w-56 -translate-x-1/2 translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(240,214,150,0.45),rgba(195,154,58,0.18)_45%,transparent)]"
            >
              {/* Where the drop lands: in the pool, just in front of and beside the product. */}
              <div ref={poolRef} className="absolute left-[16%] top-[62%] h-1 w-1" />
            </div>
            <div aria-hidden className="absolute bottom-0 left-1/2 h-4 w-[110%] -translate-x-1/2 translate-y-1/2 rounded-[50%] bg-[#3b2f12]/35 blur-md" />
          </div>
        </div>

        {/* Copy */}
        <div className={`relative z-10 pb-28 md:order-1 md:pb-20 ${animateIn ? "hero-rise" : ""}`}>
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

function GoldenDropShape() {
  return (
    <svg width="26" height="36" viewBox="0 0 26 36" className="drop-shadow-[0_0_12px_rgba(240,214,150,0.8)]">
      <defs>
        <radialGradient id="drop-fill" cx="38%" cy="62%" r="70%">
          <stop offset="0%" stopColor="#fff3c9" />
          <stop offset="45%" stopColor="#e2b74f" />
          <stop offset="100%" stopColor="#9a6c14" />
        </radialGradient>
      </defs>
      <path d="M13 0C13 0 1 15.5 1 23.5a12 12 0 0 0 24 0C25 15.5 13 0 13 0Z" fill="url(#drop-fill)" />
      <ellipse cx="9" cy="23" rx="2.4" ry="4" fill="#fffbe8" opacity="0.7" />
    </svg>
  );
}
