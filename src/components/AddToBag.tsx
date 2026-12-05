"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { bag } from "@/lib/bag-store";

function useFlash() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    const t = setTimeout(() => setOn(false), 1800);
    return () => clearTimeout(t);
  }, [on]);
  return [on, () => setOn(true)] as const;
}

/** Small button for product cards. */
export function QuickAdd({ slug, name }: { slug: string; name: string }) {
  const [added, flash] = useFlash();
  return (
    <button
      type="button"
      onClick={() => {
        bag.add(slug);
        flash();
      }}
      aria-label={`Add ${name} to bag`}
      className="rounded-full border border-forest px-4 py-1.5 text-sm text-forest transition hover:bg-forest hover:text-ivory"
    >
      <span aria-live="polite">{added ? "Added ✓" : "Add"}</span>
    </button>
  );
}

/** Quantity stepper + add button for the product page. */
export function AddToBag({ slug }: { slug: string }) {
  const [qty, setQty] = useState(1);
  const [added, flash] = useFlash();

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-stretch gap-3">
        <div className="flex items-center rounded-full border border-forest/30">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-12 w-11 text-lg text-forest"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center tabular-nums" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="h-12 w-11 text-lg text-forest"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            bag.add(slug, qty);
            flash();
          }}
          className="h-12 flex-1 rounded-full bg-forest px-8 text-sm font-medium tracking-wide text-ivory transition hover:bg-forest-deep"
        >
          {added ? "Added to bag ✓" : "Add to bag"}
        </button>
      </div>
      {added && (
        <p className="text-sm text-muted">
          <Link href="/bag" className="text-gold-ink underline underline-offset-4">
            View bag and order on WhatsApp →
          </Link>
        </p>
      )}
    </div>
  );
}
