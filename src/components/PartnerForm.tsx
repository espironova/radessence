"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";

const types = ["Salon / spa", "Pharmacy", "Boutique / store", "Distributor", "Other"];

export function PartnerForm() {
  const [form, setForm] = useState({ name: "", business: "", type: types[0], town: "", phone: "", message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const input = "mt-1.5 w-full rounded-xl border border-linen bg-ivory px-4 py-3 outline-none focus:border-forest";

  return (
    <form
      className="h-fit space-y-4 rounded-[2rem] bg-cream/70 p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const msg = [
          "Hello Radessence, I'm interested in stocking your products.",
          "",
          `Name: ${form.name}`,
          `Business: ${form.business} (${form.type})`,
          `Town: ${form.town}`,
          `Phone: ${form.phone}`,
          ...(form.message ? ["", form.message] : []),
        ].join("\n");
        window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
      }}
    >
      <h2 className="font-display text-3xl text-forest">Partner enquiry</h2>
      <label className="block"><span className="text-sm">Your name</span><input required value={form.name} onChange={set("name")} className={input} autoComplete="name" /></label>
      <label className="block"><span className="text-sm">Business name</span><input required value={form.business} onChange={set("business")} className={input} autoComplete="organization" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm">Business type</span>
          <select value={form.type} onChange={set("type")} className={input}>
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="block"><span className="text-sm">Town</span><input required value={form.town} onChange={set("town")} className={input} /></label>
      </div>
      <label className="block"><span className="text-sm">Phone</span><input required type="tel" value={form.phone} onChange={set("phone")} className={input} autoComplete="tel" /></label>
      <label className="block"><span className="text-sm">Anything else? (optional)</span><textarea rows={3} value={form.message} onChange={set("message")} className={input} /></label>
      <button type="submit" className="w-full rounded-full bg-forest px-6 py-4 text-sm font-medium text-ivory hover:bg-forest-deep">
        Send enquiry on WhatsApp
      </button>
    </form>
  );
}
