# Radessence storefront

Next.js 16 (App Router, Cache Components) + Tailwind CSS v4. Built by EspiraNova.

Customers fill a cart on the site and send the order on WhatsApp. There are no accounts, no online payment and no database.

## Run

```bash
cp .env.example .env.local   # set the real WhatsApp number
npm install
npm run dev                  # http://localhost:3000
```

## Where things live

| What | File |
| --- | --- |
| Products, prices, copy, routine steps | `src/lib/products.ts` |
| WhatsApp number, email, socials, delivery copy | `src/lib/site.ts` + `.env.local` |
| Cart (saved in the browser's localStorage) | `src/lib/cart-store.ts` |
| WhatsApp order message | `buildMessage` in `src/components/CartView.tsx` |
| Brand colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |

Pages: `/`, `/shop`, `/products/[slug]`, `/cart`, `/about`, `/partners` (stockist enquiry, also sent on WhatsApp).

## Waiting on the client

- [ ] Real prices. The current values are placeholders.
- [ ] Orders WhatsApp number (`NEXT_PUBLIC_WHATSAPP_NUMBER`), email, Instagram and TikTok links
- [ ] Full ingredient list (INCI) for each product (`ingredients` field)
- [ ] What "5-in-1" means for Elixir, and the key actives for each product
- [ ] Toner name: the brief says "Hydra Fusion" but the label says "Hydra Infusion". The site currently uses the label name.
- [ ] Delivery zones and fees, and the pickup location
- [ ] A transparent or vector logo file. The clover is currently cut out of a JPG.
- [ ] Domain (`NEXT_PUBLIC_SITE_URL`)
