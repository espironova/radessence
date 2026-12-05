export const site = {
  name: "Radessence",
  tagline: "Beauty, thoughtfully refined.",
  description:
    "Kenyan skincare that makes your everyday routine feel a little more intentional. Thoughtful skincare. Refined experiences. Accessible luxury.",
  /** International format without "+" — e.g. 254712345678. Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local. */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "254700000000",
  email: "hello@radessence.co.ke",
  instagram: "https://instagram.com/",
  tiktok: "https://tiktok.com/",
  delivery: {
    headline: "Delivered across Kenya",
    detail:
      "Nairobi delivery is priced by area. Outside Nairobi we send via courier. We confirm the fee with you on WhatsApp before dispatch.",
  },
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
