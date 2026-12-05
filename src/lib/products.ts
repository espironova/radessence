export type Category = "cleanse" | "tone" | "treat" | "moisturise" | "lips";

export type Product = {
  slug: string;
  name: string;
  /** Short line shown under the name, taken from the label. */
  descriptor: string;
  size: string;
  /** KES. PLACEHOLDER values until the client confirms pricing. */
  price: number;
  category: Category;
  step: number;
  image: string;
  /** Claims printed on the label. Keep website copy within these until the client supplies more. */
  benefits: string[];
  summary: string;
  howToUse: string;
  /** Full INCI list, supplied by the client. Empty until then. */
  ingredients: string;
  badge?: string;
  pairsWith: string[];
};

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cleanse", label: "Cleanse" },
  { id: "tone", label: "Tone" },
  { id: "treat", label: "Serums" },
  { id: "moisturise", label: "Moisturise" },
  { id: "lips", label: "Lips" },
];

export const products: Product[] = [
  {
    slug: "gentle-face-cleanser",
    name: "Gentle Face Cleanser",
    descriptor: "Cleanses · Hydrates · Refreshes",
    size: "150 ml",
    price: 1200,
    category: "cleanse",
    step: 1,
    image: "/products/gentle-face-cleanser.jpg",
    benefits: ["Cleanses", "Hydrates", "Refreshes"],
    summary:
      "A gentle daily cleanser that lifts away the day without leaving skin tight. The first step of a routine that feels considered.",
    howToUse:
      "Morning and evening, pump a small amount onto damp hands. Massage over damp face and neck, then rinse with lukewarm water and pat dry.",
    ingredients: "",
    badge: "Step 1",
    pairsWith: ["hydra-infusion-toner", "radessence-moisturiser"],
  },
  {
    slug: "hydra-infusion-toner",
    name: "Hydra Infusion Hydrating Face Toner",
    descriptor: "Hydrating face toner",
    size: "150 ml",
    price: 1100,
    category: "tone",
    step: 2,
    image: "/products/hydra-infusion-toner.jpg",
    benefits: ["Hydrates", "Preps skin for serum"],
    summary:
      "A hydrating toner that refreshes freshly cleansed skin and readies it for what comes next.",
    howToUse:
      "After cleansing, mist over the face or press in with your palms. Follow with serum while skin is still slightly damp.",
    ingredients: "",
    pairsWith: ["gentle-face-cleanser", "illumine-radiance-serum"],
  },
  {
    slug: "elixir-5-in-1-serum",
    name: "Elixir 5-in-1 Serum",
    descriptor: "Five benefits, one bottle",
    size: "30 ml",
    price: 1800,
    category: "treat",
    step: 3,
    image: "/products/elixir-serum.jpg",
    benefits: ["5-in-1 formula"],
    summary:
      "Our multi-tasking serum: one considered step that does the work of several.",
    howToUse:
      "Apply 2–3 drops to clean, toned skin. Press gently into face and neck, then follow with moisturiser.",
    ingredients: "",
    badge: "Signature",
    pairsWith: ["hydra-infusion-toner", "radessence-moisturiser"],
  },
  {
    slug: "illumine-radiance-serum",
    name: "Illumine Radiance Face Serum",
    descriptor: "Radiance face serum",
    size: "30 ml",
    price: 1800,
    category: "treat",
    step: 3,
    image: "/products/illumine-serum.jpg",
    benefits: ["Radiance"],
    summary:
      "A serum made for glow. Light on the skin, built for a brighter-looking, more even complexion.",
    howToUse:
      "Apply 2–3 drops to clean, toned skin. Press gently into face and neck, then follow with moisturiser.",
    ingredients: "",
    pairsWith: ["hydra-infusion-toner", "radessence-moisturiser"],
  },
  {
    slug: "radessence-moisturiser",
    name: "Radessence Moisturiser",
    descriptor: "Deep hydration & skin barrier support",
    size: "50 g",
    price: 1500,
    category: "moisturise",
    step: 4,
    image: "/products/moisturiser.jpg",
    benefits: ["Deep hydration", "Skin barrier support"],
    summary:
      "A rich daily moisturiser for deep hydration and a comfortable, supported skin barrier.",
    howToUse:
      "Morning and evening, warm a small amount between fingertips and smooth over face and neck as the last step of your routine.",
    ingredients: "",
    badge: "Bestseller",
    pairsWith: ["elixir-5-in-1-serum", "gentle-face-cleanser"],
  },
  {
    slug: "radessence-lip-balm",
    name: "Radessence Lip Balm",
    descriptor: "Nourish · Hydrate · Protect",
    size: "5 g",
    price: 450,
    category: "lips",
    step: 5,
    image: "/products/lip-balm.jpg",
    benefits: ["Nourishes", "Hydrates", "Protects"],
    summary:
      "The finishing touch. A balm that keeps lips soft, nourished and comfortable through the day.",
    howToUse: "Glide over lips whenever they need it, and before bed.",
    ingredients: "",
    pairsWith: ["radessence-moisturiser", "elixir-5-in-1-serum"],
  },
];

export const routine = [
  { step: 1, title: "Cleanse", text: "Begin with a clean, calm canvas.", slug: "gentle-face-cleanser" },
  { step: 2, title: "Tone", text: "Rehydrate and prepare the skin.", slug: "hydra-infusion-toner" },
  { step: 3, title: "Treat", text: "Choose Elixir or Illumine, or layer both.", slug: "elixir-5-in-1-serum" },
  { step: 4, title: "Moisturise", text: "Seal in hydration, support the barrier.", slug: "radessence-moisturiser" },
  { step: 5, title: "Lips", text: "The final, finishing touch.", slug: "radessence-lip-balm" },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatKES(amount: number) {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

/** Hero ("The Golden Drop"): three product slides in display order. Headlines stay within label claims. */
export type HeroSlide = {
  slug: string;
  short: string;
  kicker: string;
  lead: string;
  accent: string;
  tail: string;
  body?: string;
  /** Transparent product cut-out and its pixel size. */
  cutout: { src: string; width: number; height: number };
  /** Product height as a share of the stage (bottles tall, jars shorter). */
  scale: number;
  /** Slide background and glow, so each ripple reveals a new atmosphere. */
  tone: { bg: string; ivory: string; glow: string };
};

export const heroSlides: HeroSlide[] = [
  {
    slug: "elixir-5-in-1-serum",
    short: "Elixir",
    kicker: "Kenyan skincare · Signature serum",
    lead: "Beauty,",
    accent: "thoughtfully",
    tail: "refined.",
    body: "Caring for your skin should feel special, without costing a fortune. Meet Elixir, our 5-in-1 signature serum.",
    cutout: { src: "/products/cutouts/elixir.png", width: 356, height: 1064 },
    scale: 0.92,
    tone: { bg: "#0c2a1a", ivory: "#f8f1e3", glow: "rgba(214,168,62,0.30)" },
  },
  {
    slug: "illumine-radiance-serum",
    short: "Illumine",
    kicker: "Radiance serum",
    lead: "Radiance,",
    accent: "thoughtfully",
    tail: "bottled.",
    cutout: { src: "/products/cutouts/illumine.png", width: 362, height: 1058 },
    scale: 0.92,
    tone: { bg: "#0e3020", ivory: "#faf3e6", glow: "rgba(226,190,100,0.30)" },
  },
  {
    slug: "radessence-moisturiser",
    short: "Moisturiser",
    kicker: "Moisturiser",
    lead: "Deep hydration,",
    accent: "every",
    tail: "day.",
    cutout: { src: "/products/cutouts/moisturiser.png", width: 1055, height: 907 },
    scale: 0.42,
    tone: { bg: "#113624", ivory: "#f6eee0", glow: "rgba(214,180,110,0.26)" },
  },
];
