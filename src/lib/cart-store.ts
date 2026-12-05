"use client";

import { useSyncExternalStore } from "react";

export type CartLine = { slug: string; qty: number };

const KEY = "radessence-cart";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cached: CartLine[] = EMPTY;

function read(): CartLine[] {
  const raw = localStorage.getItem(KEY);
  if (raw === cachedRaw) return cached;
  cachedRaw = raw;
  try {
    const parsed = raw ? (JSON.parse(raw) as CartLine[]) : EMPTY;
    cached = Array.isArray(parsed) ? parsed.filter((l) => l.qty > 0) : EMPTY;
  } catch {
    cached = EMPTY;
  }
  return cached;
}

function write(lines: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(lines));
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export const cart = {
  add(slug: string, qty = 1) {
    const lines = read();
    const existing = lines.find((l) => l.slug === slug);
    write(
      existing
        ? lines.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l))
        : [...lines, { slug, qty }],
    );
  },
  setQty(slug: string, qty: number) {
    write(
      read()
        .map((l) => (l.slug === slug ? { ...l, qty } : l))
        .filter((l) => l.qty > 0),
    );
  },
  clear() {
    write([]);
  },
};
