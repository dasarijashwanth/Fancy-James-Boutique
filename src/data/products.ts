import { productImagePool } from "@/lib/images";
import type { Product, ProductReview, ProductVariantColor } from "@/lib/types";

const COLOR_SWATCHES: Record<string, string> = {
  Black: "#111111",
  Ivory: "#F8F6F3",
  Gold: "#C8A96A",
  Blush: "#EBDDD4",
  Emerald: "#2F5D50",
  Burgundy: "#6E1F2A",
  Navy: "#1B2A4A",
  Champagne: "#E8D9B5",
  White: "#FFFFFF",
  "Dusty Rose": "#C9A0A5",
  Taupe: "#B8A99A",
  Cognac: "#7B4B2A",
};

function colors(names: string[]): ProductVariantColor[] {
  return names.map((name) => ({ name, hex: COLOR_SWATCHES[name] ?? "#111111" }));
}

const SAMPLE_REVIEW_AUTHORS = [
  "Sofia M.", "Isabella R.", "Ava T.", "Camila S.", "Olivia K.",
  "Emma D.", "Mia L.", "Chloe B.", "Grace P.", "Natalie W.",
];

function buildReviews(seed: number, count: number, rating: number): ProductReview[] {
  const titles = [
    "Absolutely stunning",
    "Exceeded my expectations",
    "Perfect fit and quality",
    "Get so many compliments",
    "Worth every penny",
    "My new favorite piece",
  ];
  const bodies = [
    "The quality is incredible and it fits like it was tailored for me. Fancy James never disappoints.",
    "Ordered for a special event and felt like the best-dressed woman in the room. Highly recommend.",
    "The fabric feels luxurious and the craftsmanship is obvious the moment you put it on.",
    "True to size and even more beautiful in person. Shipping was fast and packaging was gorgeous.",
    "This has become a staple in my closet. I already get compliments every time I wear it.",
  ];
  return Array.from({ length: count }, (_, i) => {
    const idx = (seed + i) % SAMPLE_REVIEW_AUTHORS.length;
    return {
      id: `rev-${seed}-${i}`,
      author: SAMPLE_REVIEW_AUTHORS[idx],
      rating: Math.max(4, Math.round(rating) - (i % 2)),
      date: new Date(2026, (seed + i) % 12, ((seed + i) % 27) + 1).toISOString(),
      title: titles[(seed + i) % titles.length],
      body: bodies[(seed + i) % bodies.length],
      verified: i % 3 !== 0,
    };
  });
}

type Seed = {
  name: string;
  brand: string;
  categorySlug: string;
  collectionSlugs: string[];
  price: number;
  compareAtPrice?: number;
  colorNames: string[];
  sizes: string[];
  description: string;
  fabricDetails: string[];
  careInstructions: string[];
  tags: string[];
  imageCount: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isEditorsPick?: boolean;
  stock?: number;
};

const APPAREL_SIZES = ["XS", "S", "M", "L", "XL"];
const SHOE_SIZES = ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10"];
const ONE_SIZE = ["One Size"];

const SEEDS: Seed[] = [
  {
    name: "Draped Satin Midi Dress",
    brand: "aria-noir",
    categorySlug: "dresses",
    collectionSlugs: ["new-arrivals", "luxury-dresses"],
    price: 328,
    colorNames: ["Emerald", "Black", "Champagne"],
    sizes: APPAREL_SIZES,
    description:
      "A fluid satin midi dress with a soft cowl neckline and bias-cut drape that skims the body with quiet confidence.",
    fabricDetails: ["100% silk-blend satin", "Fully lined", "Made in Italy"],
    careInstructions: ["Dry clean only", "Store on a padded hanger"],
    tags: ["dress", "midi", "silk", "occasion"],
    imageCount: 4,
    isNew: true,
    isEditorsPick: true,
  },
  {
    name: "Wrap Silk Slip Dress",
    brand: "maison-bloom",
    categorySlug: "dresses",
    collectionSlugs: ["luxury-dresses", "best-sellers"],
    price: 248,
    colorNames: ["Blush", "Black", "Ivory"],
    sizes: APPAREL_SIZES,
    description:
      "An effortless slip dress cut on the bias for a fluid, flattering drape. Wear alone or layered for day-to-night versatility.",
    fabricDetails: ["100% mulberry silk", "Adjustable straps", "French seams"],
    careInstructions: ["Hand wash cold", "Hang dry"],
    tags: ["dress", "slip", "silk"],
    imageCount: 4,
    isBestSeller: true,
  },
  {
    name: "Tailored Wool Sheath Dress",
    brand: "elan-studio",
    categorySlug: "dresses",
    collectionSlugs: ["luxury-dresses", "casual-chic"],
    price: 298,
    colorNames: ["Navy", "Black", "Taupe"],
    sizes: APPAREL_SIZES,
    description:
      "A structured sheath dress with a nipped waist and clean lines, designed for the boardroom and beyond.",
    fabricDetails: ["Virgin wool blend", "Stretch lining", "Concealed back zip"],
    careInstructions: ["Dry clean only"],
    tags: ["dress", "workwear", "tailored"],
    imageCount: 3,
  },
  {
    name: "Floral Chiffon Maxi Dress",
    brand: "rosalind",
    categorySlug: "dresses",
    collectionSlugs: ["new-arrivals", "seasonal-2026"],
    price: 268,
    colorNames: ["Blush", "Ivory"],
    sizes: APPAREL_SIZES,
    description:
      "A romantic tiered maxi dress in floating chiffon, printed with a hand-painted floral motif for warm-weather glamour.",
    fabricDetails: ["100% chiffon", "Fully lined bodice", "Adjustable tie waist"],
    careInstructions: ["Dry clean recommended"],
    tags: ["dress", "maxi", "floral", "resort"],
    imageCount: 4,
    isNew: true,
    isTrending: true,
  },
  {
    name: "Sequin Cocktail Dress",
    brand: "gilded-row",
    categorySlug: "evening-wear",
    collectionSlugs: ["evening-wear", "best-sellers"],
    price: 388,
    colorNames: ["Gold", "Black"],
    sizes: APPAREL_SIZES,
    description:
      "An all-over sequin cocktail dress with a flattering fit-and-flare silhouette that catches the light from every angle.",
    fabricDetails: ["Hand-applied sequins", "Stretch mesh base", "Fully lined"],
    careInstructions: ["Dry clean only", "Do not iron directly on sequins"],
    tags: ["evening", "sequin", "cocktail", "party"],
    imageCount: 4,
    isBestSeller: true,
  },
  {
    name: "One-Shoulder Gown",
    brand: "noor-atelier",
    categorySlug: "evening-wear",
    collectionSlugs: ["evening-wear"],
    price: 548,
    compareAtPrice: 648,
    colorNames: ["Burgundy", "Black", "Emerald"],
    sizes: APPAREL_SIZES,
    description:
      "A dramatic floor-length gown with a sculpted one-shoulder neckline and a thigh-high slit for evenings that demand attention.",
    fabricDetails: ["Crepe back satin", "Boned bodice", "Made in USA"],
    careInstructions: ["Dry clean only"],
    tags: ["gown", "evening", "formal"],
    imageCount: 4,
    isEditorsPick: true,
  },
  {
    name: "Beaded Halter Gown",
    brand: "lumiere",
    categorySlug: "evening-wear",
    collectionSlugs: ["evening-wear", "sale"],
    price: 468,
    compareAtPrice: 620,
    colorNames: ["Champagne", "Black"],
    sizes: APPAREL_SIZES,
    description:
      "An intricately beaded halter gown with an open back, designed to make a statement at any black-tie affair.",
    fabricDetails: ["Hand-beaded bodice", "Silk chiffon skirt", "Fully lined"],
    careInstructions: ["Dry clean only"],
    tags: ["gown", "evening", "beaded", "sale"],
    imageCount: 3,
  },
  {
    name: "Velvet Wrap Gown",
    brand: "vesper",
    categorySlug: "evening-wear",
    collectionSlugs: ["evening-wear", "seasonal-2026"],
    price: 398,
    colorNames: ["Emerald", "Burgundy", "Black"],
    sizes: APPAREL_SIZES,
    description:
      "A sumptuous velvet wrap gown with a plunging neckline and dramatic sleeves for cool-weather evenings.",
    fabricDetails: ["Stretch velvet", "Self-tie wrap closure"],
    careInstructions: ["Dry clean only"],
    tags: ["gown", "velvet", "evening"],
    imageCount: 3,
    isNew: true,
  },
  {
    name: "Silk Blouse & Trouser Set",
    brand: "elan-studio",
    categorySlug: "casual-chic",
    collectionSlugs: ["casual-chic", "new-arrivals"],
    price: 318,
    colorNames: ["Ivory", "Black"],
    sizes: APPAREL_SIZES,
    description:
      "A coordinated silk blouse and wide-leg trouser set, effortlessly elegant for the office or a long lunch.",
    fabricDetails: ["100% silk", "High-rise trouser", "Elastic back waist"],
    careInstructions: ["Dry clean only"],
    tags: ["separates", "silk", "set"],
    imageCount: 3,
    isNew: true,
  },
  {
    name: "Ribbed Knit Midi Skirt",
    brand: "cassia-co",
    categorySlug: "casual-chic",
    collectionSlugs: ["casual-chic", "best-sellers"],
    price: 148,
    colorNames: ["Taupe", "Black", "Ivory"],
    sizes: APPAREL_SIZES,
    description:
      "A body-skimming ribbed knit skirt that pairs effortlessly with everything from blazers to bodysuits.",
    fabricDetails: ["Viscose-rib knit", "High-rise elastic waist"],
    careInstructions: ["Machine wash cold, lay flat to dry"],
    tags: ["skirt", "knit", "casual"],
    imageCount: 3,
    isBestSeller: true,
  },
  {
    name: "Cashmere Wrap Sweater",
    brand: "marchetti",
    categorySlug: "casual-chic",
    collectionSlugs: ["casual-chic", "seasonal-2026"],
    price: 298,
    colorNames: ["Ivory", "Taupe", "Black"],
    sizes: APPAREL_SIZES,
    description:
      "An indulgently soft cashmere wrap sweater with a flattering front tie, perfect for elevated everyday layering.",
    fabricDetails: ["100% cashmere", "Ribbed trims"],
    careInstructions: ["Hand wash cold or dry clean", "Lay flat to dry"],
    tags: ["knitwear", "cashmere", "casual"],
    imageCount: 3,
  },
  {
    name: "Tailored Linen Blazer",
    brand: "gilded-row",
    categorySlug: "casual-chic",
    collectionSlugs: ["casual-chic", "trending"],
    price: 268,
    colorNames: ["Ivory", "Navy"],
    sizes: APPAREL_SIZES,
    description:
      "A relaxed yet tailored linen blazer, single-button closure, designed to be thrown over everything this season.",
    fabricDetails: ["100% linen", "Fully lined"],
    careInstructions: ["Dry clean recommended"],
    tags: ["blazer", "linen", "outerwear"],
    imageCount: 3,
    isTrending: true,
  },
  {
    name: "Belted Wool Trench Coat",
    brand: "marchetti",
    categorySlug: "outerwear",
    collectionSlugs: ["seasonal-2026"],
    price: 448,
    colorNames: ["Cognac", "Black"],
    sizes: APPAREL_SIZES,
    description:
      "A timeless wool-blend trench with a cinched belt and clean tailoring, the ultimate transitional layer.",
    fabricDetails: ["Wool-blend shell", "Satin lining"],
    careInstructions: ["Dry clean only"],
    tags: ["coat", "outerwear", "wool"],
    imageCount: 3,
    isNew: true,
  },
  {
    name: "Quilted Puffer Vest",
    brand: "vesper",
    categorySlug: "outerwear",
    collectionSlugs: ["casual-chic"],
    price: 188,
    colorNames: ["Black", "Ivory"],
    sizes: APPAREL_SIZES,
    description: "A cropped quilted vest that layers seamlessly over knitwear for effortless cold-weather style.",
    fabricDetails: ["Recycled fill", "Water-resistant shell"],
    careInstructions: ["Spot clean"],
    tags: ["vest", "outerwear"],
    imageCount: 2,
  },
  {
    name: "Faux Fur Statement Coat",
    brand: "lumiere",
    categorySlug: "outerwear",
    collectionSlugs: ["evening-wear", "seasonal-2026"],
    price: 398,
    colorNames: ["Ivory", "Champagne"],
    sizes: APPAREL_SIZES,
    description: "A show-stopping faux fur coat designed to be the last thing you take off — and the first thing noticed.",
    fabricDetails: ["High-pile faux fur", "Satin lining"],
    careInstructions: ["Professional clean only"],
    tags: ["coat", "faux fur", "statement"],
    imageCount: 3,
    isEditorsPick: true,
  },
  {
    name: "Quilted Chain Shoulder Bag",
    brand: "aria-noir",
    categorySlug: "handbags",
    collectionSlugs: ["handbags", "best-sellers"],
    price: 428,
    colorNames: ["Black", "Ivory", "Gold"],
    sizes: ONE_SIZE,
    description:
      "A quilted leather shoulder bag with a signature chain strap, structured enough for day and glamorous enough for night.",
    fabricDetails: ["Genuine lambskin leather", "Gold-tone hardware", "Interior card slots"],
    careInstructions: ["Wipe clean with a soft, dry cloth"],
    tags: ["handbag", "leather", "chain"],
    imageCount: 4,
    isBestSeller: true,
  },
  {
    name: "Structured Top-Handle Bag",
    brand: "cassia-co",
    categorySlug: "handbags",
    collectionSlugs: ["handbags", "new-arrivals"],
    price: 368,
    colorNames: ["Cognac", "Black"],
    sizes: ONE_SIZE,
    description: "A boxy top-handle bag in supple leather with a detachable crossbody strap for versatile styling.",
    fabricDetails: ["Full-grain leather", "Suede lining"],
    careInstructions: ["Store in dust bag when not in use"],
    tags: ["handbag", "leather", "top-handle"],
    imageCount: 3,
    isNew: true,
  },
  {
    name: "Mini Envelope Clutch",
    brand: "gilded-row",
    categorySlug: "handbags",
    collectionSlugs: ["evening-wear", "accessories"],
    price: 198,
    colorNames: ["Gold", "Black", "Champagne"],
    sizes: ONE_SIZE,
    description: "A sleek envelope clutch with a hidden wristlet strap, sized perfectly for evening essentials.",
    fabricDetails: ["Metallic leather", "Satin interior"],
    careInstructions: ["Wipe clean with a soft cloth"],
    tags: ["clutch", "evening", "handbag"],
    imageCount: 2,
  },
  {
    name: "Woven Raffia Tote",
    brand: "rosalind",
    categorySlug: "handbags",
    collectionSlugs: ["seasonal-2026", "casual-chic"],
    price: 168,
    colorNames: ["Ivory", "Cognac"],
    sizes: ONE_SIZE,
    description: "A hand-woven raffia tote with leather trim, the perfect companion for warm-weather days.",
    fabricDetails: ["Natural raffia", "Leather trim and handles"],
    careInstructions: ["Spot clean only"],
    tags: ["tote", "raffia", "resort"],
    imageCount: 2,
    isTrending: true,
  },
  {
    name: "Crystal-Embellished Pump",
    brand: "noor-atelier",
    categorySlug: "shoes",
    collectionSlugs: ["shoes", "evening-wear"],
    price: 348,
    colorNames: ["Gold", "Black"],
    sizes: SHOE_SIZES,
    description: "A pointed-toe pump adorned with hand-set crystals along the heel for maximum sparkle with every step.",
    fabricDetails: ["Satin upper", "Crystal embellishment", "4-inch heel"],
    careInstructions: ["Store in original box"],
    tags: ["shoes", "heels", "evening"],
    imageCount: 3,
    isEditorsPick: true,
  },
  {
    name: "Strappy Stiletto Sandal",
    brand: "lumiere",
    categorySlug: "shoes",
    collectionSlugs: ["shoes", "best-sellers"],
    price: 298,
    colorNames: ["Black", "Ivory", "Gold"],
    sizes: SHOE_SIZES,
    description: "A minimalist strappy stiletto sandal engineered for all-night comfort without sacrificing height.",
    fabricDetails: ["Nappa leather straps", "Cushioned footbed", "3.5-inch heel"],
    careInstructions: ["Wipe clean with a soft cloth"],
    tags: ["shoes", "sandals", "heels"],
    imageCount: 3,
    isBestSeller: true,
  },
  {
    name: "Suede Ankle Boot",
    brand: "marchetti",
    categorySlug: "shoes",
    collectionSlugs: ["shoes", "seasonal-2026"],
    price: 328,
    colorNames: ["Taupe", "Black", "Cognac"],
    sizes: SHOE_SIZES,
    description: "A sleek suede ankle boot with a stacked block heel, equally at home with denim or a dress.",
    fabricDetails: ["Genuine suede", "Leather sole", "3-inch block heel"],
    careInstructions: ["Protect with suede spray before first wear"],
    tags: ["shoes", "boots", "suede"],
    imageCount: 3,
    isNew: true,
  },
  {
    name: "Classic Leather Loafer",
    brand: "elan-studio",
    categorySlug: "shoes",
    collectionSlugs: ["casual-chic", "shoes"],
    price: 268,
    colorNames: ["Black", "Cognac"],
    sizes: SHOE_SIZES,
    description: "A polished leather loafer with a horsebit detail, the modern staple for elevated off-duty style.",
    fabricDetails: ["Genuine leather upper and sole"],
    careInstructions: ["Polish regularly to maintain shine"],
    tags: ["shoes", "loafers", "casual"],
    imageCount: 2,
  },
  {
    name: "Gold Vermeil Statement Necklace",
    brand: "aria-noir",
    categorySlug: "jewelry",
    collectionSlugs: ["jewelry", "editors-picks"],
    price: 228,
    colorNames: ["Gold"],
    sizes: ONE_SIZE,
    description: "A bold layered vermeil necklace designed to be the focal point of any neckline.",
    fabricDetails: ["18k gold vermeil", "Lobster clasp closure"],
    careInstructions: ["Store in a jewelry pouch, avoid moisture"],
    tags: ["jewelry", "necklace", "gold"],
    imageCount: 2,
    isEditorsPick: true,
  },
  {
    name: "Pearl Drop Earrings",
    brand: "maison-bloom",
    categorySlug: "jewelry",
    collectionSlugs: ["jewelry", "best-sellers"],
    price: 148,
    colorNames: ["Gold", "Ivory"],
    sizes: ONE_SIZE,
    description: "Freshwater pearl drop earrings set in gold vermeil, an elegant everyday luxury.",
    fabricDetails: ["Freshwater pearls", "18k gold vermeil posts"],
    careInstructions: ["Remove before swimming or showering"],
    tags: ["jewelry", "earrings", "pearl"],
    imageCount: 2,
    isBestSeller: true,
  },
  {
    name: "Stacking Ring Set",
    brand: "cassia-co",
    categorySlug: "jewelry",
    collectionSlugs: ["jewelry", "new-arrivals"],
    price: 118,
    colorNames: ["Gold"],
    sizes: ["5", "6", "7", "8"],
    description: "A set of three delicate stacking rings designed to be worn together or separately.",
    fabricDetails: ["14k gold-filled"],
    careInstructions: ["Avoid contact with perfume and lotion"],
    tags: ["jewelry", "rings", "gold"],
    imageCount: 2,
    isNew: true,
  },
  {
    name: "Chain-Link Bracelet",
    brand: "vesper",
    categorySlug: "jewelry",
    collectionSlugs: ["jewelry"],
    price: 138,
    colorNames: ["Gold", "Black"],
    sizes: ONE_SIZE,
    description: "A chunky chain-link bracelet with a toggle clasp, equally striking alone or layered.",
    fabricDetails: ["Gold vermeil over brass"],
    careInstructions: ["Store flat in a jewelry pouch"],
    tags: ["jewelry", "bracelet"],
    imageCount: 2,
  },
  {
    name: "Silk Twill Scarf",
    brand: "noor-atelier",
    categorySlug: "accessories",
    collectionSlugs: ["accessories", "new-arrivals"],
    price: 128,
    colorNames: ["Gold", "Emerald", "Blush"],
    sizes: ONE_SIZE,
    description: "A hand-rolled silk twill scarf in a signature print, styled on the neck, bag, or hair.",
    fabricDetails: ["100% silk twill", "Hand-rolled edges"],
    careInstructions: ["Dry clean only"],
    tags: ["accessories", "scarf", "silk"],
    imageCount: 2,
    isNew: true,
  },
  {
    name: "Oversized Cat-Eye Sunglasses",
    brand: "gilded-row",
    categorySlug: "accessories",
    collectionSlugs: ["accessories", "trending"],
    price: 168,
    colorNames: ["Black", "Champagne"],
    sizes: ONE_SIZE,
    description: "Dramatic cat-eye sunglasses with gradient lenses and gold-tone hardware for full glamour.",
    fabricDetails: ["Acetate frame", "UV400 protection lenses"],
    careInstructions: ["Store in hard case"],
    tags: ["accessories", "sunglasses"],
    imageCount: 2,
    isTrending: true,
  },
  {
    name: "Fine Leather Belt",
    brand: "elan-studio",
    categorySlug: "accessories",
    collectionSlugs: ["accessories"],
    price: 98,
    colorNames: ["Black", "Cognac", "Ivory"],
    sizes: ["XS/S", "M/L"],
    description: "A slim leather belt with a polished gold-tone buckle, essential for cinching every silhouette.",
    fabricDetails: ["Genuine leather", "Gold-tone hardware"],
    careInstructions: ["Wipe clean with a soft, dry cloth"],
    tags: ["accessories", "belt", "leather"],
    imageCount: 2,
  },
  {
    name: "Wide-Brim Straw Hat",
    brand: "rosalind",
    categorySlug: "accessories",
    collectionSlugs: ["seasonal-2026", "accessories"],
    price: 118,
    colorNames: ["Ivory"],
    sizes: ONE_SIZE,
    description: "A wide-brim straw hat with a grosgrain ribbon band, the finishing touch for resort dressing.",
    fabricDetails: ["Natural straw", "Grosgrain ribbon trim"],
    careInstructions: ["Store on a hat stand"],
    tags: ["accessories", "hat", "resort"],
    imageCount: 2,
  },
  {
    name: "Pleated Satin Maxi Skirt",
    brand: "maison-bloom",
    categorySlug: "dresses",
    collectionSlugs: ["casual-chic", "new-arrivals"],
    price: 228,
    colorNames: ["Champagne", "Black"],
    sizes: APPAREL_SIZES,
    description: "A fluid pleated satin maxi skirt that moves beautifully with every step.",
    fabricDetails: ["Satin-back crepe", "Elastic waistband"],
    careInstructions: ["Dry clean only"],
    tags: ["skirt", "satin", "maxi"],
    imageCount: 2,
    isNew: true,
  },
  {
    name: "Corset-Detail Bodycon Dress",
    brand: "vesper",
    categorySlug: "dresses",
    collectionSlugs: ["evening-wear", "trending"],
    price: 258,
    colorNames: ["Black", "Burgundy"],
    sizes: APPAREL_SIZES,
    description: "A body-conscious dress with corset boning detail for a sculpted, va-va-voom silhouette.",
    fabricDetails: ["Stretch crepe", "Internal boning"],
    careInstructions: ["Hand wash cold"],
    tags: ["dress", "bodycon", "corset"],
    imageCount: 3,
    isTrending: true,
  },
  {
    name: "Linen Button-Front Midi Dress",
    brand: "cassia-co",
    categorySlug: "casual-chic",
    collectionSlugs: ["casual-chic", "seasonal-2026"],
    price: 198,
    colorNames: ["Ivory", "Taupe"],
    sizes: APPAREL_SIZES,
    description: "A relaxed linen shirt dress with a self-tie waist, perfectly imperfect for warm-weather ease.",
    fabricDetails: ["100% linen"],
    careInstructions: ["Machine wash cold, hang dry"],
    tags: ["dress", "linen", "casual"],
    imageCount: 2,
  },
  {
    name: "Metallic Pleated Gown",
    brand: "lumiere",
    categorySlug: "evening-wear",
    collectionSlugs: ["evening-wear", "editors-picks"],
    price: 528,
    colorNames: ["Gold", "Champagne"],
    sizes: APPAREL_SIZES,
    description: "A liquid-metallic pleated gown with a plunge neckline, engineered to catch every light in the room.",
    fabricDetails: ["Metallic jersey", "Fully lined"],
    careInstructions: ["Dry clean only"],
    tags: ["gown", "metallic", "evening"],
    imageCount: 3,
    isEditorsPick: true,
    isNew: true,
  },
];

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const products: Product[] = SEEDS.map((seed, index) => {
  const rating = 4.4 + ((index * 7) % 6) / 10; // 4.4 - 4.9 deterministic spread
  const reviewCount = 8 + ((index * 13) % 64);
  const stock = seed.stock ?? (index % 11 === 0 ? 2 : 10 + ((index * 5) % 40));
  const images = Array.from({ length: seed.imageCount }, (_, i) => ({
    url: productImagePool[(index + i) % productImagePool.length],
    alt: `${seed.name} - view ${i + 1}`,
  }));

  return {
    id: `prod-${index + 1}`,
    slug: slugify(seed.name),
    name: seed.name,
    brand: seed.brand,
    categorySlug: seed.categorySlug,
    collectionSlugs: seed.collectionSlugs,
    price: seed.price,
    compareAtPrice: seed.compareAtPrice,
    currency: "USD",
    description: seed.description,
    fabricDetails: seed.fabricDetails,
    careInstructions: seed.careInstructions,
    colors: colors(seed.colorNames),
    sizes: seed.sizes,
    images,
    tags: seed.tags,
    isNew: !!seed.isNew,
    isBestSeller: !!seed.isBestSeller,
    isTrending: !!seed.isTrending,
    isEditorsPick: !!seed.isEditorsPick,
    isSale: !!seed.compareAtPrice,
    stock,
    lowStockThreshold: 5,
    rating: Math.round(rating * 10) / 10,
    reviewCount,
    reviews: buildReviews(index + 1, Math.min(4, 1 + (index % 4)), rating),
  };
});

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCollection(collectionSlug: string) {
  return products.filter((p) => p.collectionSlugs.includes(collectionSlug));
}

export function getProductsByCategory(categorySlug: string) {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.categorySlug === product.categorySlug ||
          p.collectionSlugs.some((c) => product.collectionSlugs.includes(c)))
    )
    .slice(0, limit);
}

export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) =>
    [p.name, p.brand, p.categorySlug, ...p.tags].some((field) =>
      field.toLowerCase().includes(q)
    )
  );
}
