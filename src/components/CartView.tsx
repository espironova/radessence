"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cart, useCart } from "@/lib/cart-store";
import { formatKES, getProduct, type Product } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

type Line = { product: Product; qty: number };

export function CartView() {
  const raw = useCart();
  const lines: Line[] = raw.flatMap((l) => {
    const product = getProduct(l.slug);
    return product ? [{ product, qty: l.qty }] : [];
  });
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState<"delivery" | "pickup">("delivery");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  if (lines.length === 0) {
    return (
      <div className="mt-12 rounded-[2rem] bg-cream/60 px-6 py-16 text-center">
        <p className="font-display text-3xl text-forest">Your cart is empty.</p>
        <p className="mt-2 text-muted">Start with the essentials and build your routine.</p>
        <Link href="/shop" className="mt-8 inline-block rounded-full bg-forest px-7 py-3.5 text-sm text-ivory hover:bg-forest-deep">
          Shop the collection
        </Link>
      </div>
    );
  }

  const message = buildMessage({ lines, subtotal, name, phone, method, location, notes });
  const ready = name.trim() && phone.trim() && (method === "pickup" || location.trim());

  return (
    <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
      <ul className="divide-y divide-linen border-y border-linen">
        {lines.map(({ product: p, qty }) => (
          <li key={p.slug} className="flex gap-4 py-5">
            <Link href={`/products/${p.slug}`} className="warm-photo relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-cream ring-1 ring-gold/30">
              <Image src={p.image} alt={p.name} fill sizes="96px" className="object-cover" />
            </Link>
            <div className="flex flex-1 flex-col">
              <div className="flex justify-between gap-4">
                <div>
                  <Link href={`/products/${p.slug}`} className="font-display text-xl leading-tight text-forest">
                    {p.name}
                  </Link>
                  <p className="text-sm text-muted">{p.size} · {formatKES(p.price)}</p>
                </div>
                <p className="whitespace-nowrap font-medium">{formatKES(p.price * qty)}</p>
              </div>
              <div className="mt-auto flex items-center gap-4 pt-3">
                <div className="flex items-center rounded-full border border-forest/25 text-sm">
                  <button type="button" className="h-9 w-9" onClick={() => cart.setQty(p.slug, qty - 1)} aria-label={`Decrease ${p.name}`}>−</button>
                  <span className="w-6 text-center tabular-nums">{qty}</span>
                  <button type="button" className="h-9 w-9" onClick={() => cart.setQty(p.slug, qty + 1)} aria-label={`Increase ${p.name}`}>+</button>
                </div>
                <button type="button" onClick={() => cart.setQty(p.slug, 0)} className="text-sm text-muted underline underline-offset-4 hover:text-ink">
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <form
        className="h-fit space-y-5 rounded-[2rem] bg-cream/70 p-6 sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          if (!ready) return;
          window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
        }}
      >
        <h2 className="font-display text-3xl text-forest">Your details</h2>
        <Field label="Full name" value={name} onChange={setName} autoComplete="name" required />
        <Field label="Phone (M-Pesa)" value={phone} onChange={setPhone} type="tel" autoComplete="tel" placeholder="07XX XXX XXX" required />

        <fieldset>
          <legend className="text-sm text-ink">How would you like to receive it?</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["delivery", "pickup"] as const).map((m) => (
              <label
                key={m}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-sm ${method === m ? "border-forest bg-ivory text-forest" : "border-linen text-muted"}`}
              >
                <input type="radio" name="method" value={m} checked={method === m} onChange={() => setMethod(m)} className="sr-only" />
                {m === "delivery" ? "Delivery" : "Pick up"}
              </label>
            ))}
          </div>
        </fieldset>

        {method === "delivery" && (
          <Field label="Delivery area / town" value={location} onChange={setLocation} placeholder="e.g. Kilimani, Nairobi" required />
        )}

        <label className="block">
          <span className="text-sm text-ink">Notes (optional)</span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            className="mt-1.5 w-full rounded-xl border border-linen bg-ivory px-4 py-3 outline-none focus:border-forest"
          />
        </label>

        <div className="space-y-2 border-t border-linen pt-5 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span className="font-medium">{formatKES(subtotal)}</span></div>
          <div className="flex justify-between text-muted"><span>{method === "pickup" ? "Pick up" : "Delivery"}</span><span>{method === "pickup" ? "Free" : "Confirmed on WhatsApp"}</span></div>
        </div>

        <button
          type="submit"
          disabled={!ready}
          className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#1f8a4c] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#177040] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <WhatsAppIcon /> Send order on WhatsApp
        </button>
        <p className="text-center text-xs text-muted">No payment now. We&apos;ll confirm your total and delivery on WhatsApp.</p>
      </form>
    </div>
  );
}

function Field(props: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm text-ink">{props.label}</span>
      <input
        type={props.type ?? "text"}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        placeholder={props.placeholder}
        autoComplete={props.autoComplete}
        required={props.required}
        className="mt-1.5 w-full rounded-xl border border-linen bg-ivory px-4 py-3 outline-none focus:border-forest"
      />
    </label>
  );
}

function buildMessage(o: {
  lines: Line[];
  subtotal: number;
  name: string;
  phone: string;
  method: "delivery" | "pickup";
  location: string;
  notes: string;
}) {
  const items = o.lines.map(({ product: p, qty }) => `• ${qty} × ${p.name} (${p.size}): ${formatKES(p.price * qty)}`);
  return [
    "Hello Radessence, I'd like to place an order:",
    "",
    ...items,
    "",
    `Subtotal: ${formatKES(o.subtotal)}`,
    o.method === "pickup" ? "Collection: Pick up" : `Delivery to: ${o.location.trim()}`,
    "",
    `Name: ${o.name.trim()}`,
    `Phone: ${o.phone.trim()}`,
    ...(o.notes.trim() ? [`Notes: ${o.notes.trim()}`] : []),
  ].join("\n");
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3Z" />
    </svg>
  );
}
