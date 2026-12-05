import type { Metadata } from "next";
import { PartnerForm } from "@/components/PartnerForm";

export const metadata: Metadata = {
  title: "Stockists & partners",
  description: "Stock Radessence in your salon, spa, pharmacy or store. Get in touch about retail and distribution.",
};

export default function PartnersPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 pt-16 md:grid-cols-2">
      <div>
        <p className="eyebrow">Stockists & partners</p>
        <h1 className="mt-4 font-display text-5xl leading-tight text-forest">Bring Radessence to your customers.</h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          We&apos;re growing carefully, with trusted retail and distribution partners who share our care for detail. Salons, spas,
          pharmacies, boutiques and distributors are all welcome to get in touch.
        </p>
        <ul className="mt-8 space-y-3 text-muted">
          {["A focused, easy-to-explain range of six essentials", "Premium presentation that looks good on the shelf", "Clear product information for your team and customers"].map((t) => (
            <li key={t} className="flex gap-3">
              <span className="text-gold">◆</span>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <PartnerForm />
    </section>
  );
}
