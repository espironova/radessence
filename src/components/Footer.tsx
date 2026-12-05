import Link from "next/link";
import { products } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 bg-forest-deep text-ivory/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-mark text-lg tracking-[0.08em] text-ivory">RADESSENCE</p>
          <p className="mt-3 font-display text-lg italic text-gold-soft">{site.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed">Thoughtful skincare. Refined experiences. Accessible luxury. Made for Kenya.</p>
        </div>
        <div>
          <p className="eyebrow !text-gold-soft">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="hover:text-ivory">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-gold-soft">Radessence</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-ivory">Our story</Link></li>
            <li><Link href="/#routine" className="hover:text-ivory">The Refined Routine</Link></li>
            <li><Link href="/#ordering" className="hover:text-ivory">How ordering works</Link></li>
            <li><Link href="/partners" className="hover:text-ivory">Become a stockist</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-gold-soft">Talk to us</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={whatsappLink("Hello Radessence, I have a question.")} className="hover:text-ivory" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            <li><a href={`mailto:${site.email}`} className="hover:text-ivory">{site.email}</a></li>
            <li><a href={site.instagram} className="hover:text-ivory" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={site.tiktok} className="hover:text-ivory" target="_blank" rel="noopener noreferrer">TikTok</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-5 text-xs text-ivory/60 sm:flex-row">
          <p>© Radessence. All rights reserved.</p>
          <p>
            Powered by{" "}
            <a href="https://espiranova.co.ke" className="hover:text-ivory" target="_blank" rel="noopener noreferrer">
              EspiraNova
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
