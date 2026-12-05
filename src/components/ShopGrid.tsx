"use client";

import { useState } from "react";
import { categories, products, type Category } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function ShopGrid() {
  const [active, setActive] = useState<Category | "all">("all");
  const shown = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by category">
        {categories.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={active === c.id}
            onClick={() => setActive(c.id)}
            className={`rounded-full px-5 py-2 text-sm transition ${
              active === c.id ? "bg-forest text-ivory" : "border border-forest/20 text-forest hover:border-forest"
            }`}
          >
            {c.label}
          </button>
        ))}
        <span className="ml-auto text-sm text-muted">
          {shown.length} {shown.length === 1 ? "product" : "products"}
        </span>
      </div>
      <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
