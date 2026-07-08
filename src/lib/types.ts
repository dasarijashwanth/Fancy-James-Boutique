export type ProductImage = {
  url: string;
  alt: string;
};

export type ProductVariantColor = {
  name: string;
  hex: string;
};

export type ProductReview = {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categorySlug: string;
  collectionSlugs: string[];
  price: number;
  compareAtPrice?: number;
  currency: "USD";
  description: string;
  fabricDetails: string[];
  careInstructions: string[];
  colors: ProductVariantColor[];
  sizes: string[];
  images: ProductImage[];
  tags: string[];
  isNew: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
  isEditorsPick: boolean;
  isSale: boolean;
  stock: number;
  lowStockThreshold: number;
  rating: number;
  reviewCount: number;
  reviews: ProductReview[];
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
};

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  heroImage: string;
  featured: boolean;
};

export type Brand = {
  slug: string;
  name: string;
  logo?: string;
};

export type Testimonial = {
  id: string;
  author: string;
  rating: number;
  quote: string;
  source: "Google" | "Website" | "Instagram";
  date: string;
};

export type LookbookEntry = {
  id: string;
  title: string;
  season: string;
  image: string;
  orientation: "portrait" | "landscape";
  description?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqCategory = {
  category: string;
  items: FaqItem[];
};
