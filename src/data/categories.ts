import { categoryImages } from "@/lib/images";
import type { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "dresses",
    name: "Luxury Dresses",
    description: "Effortless silhouettes cut from the finest fabrics.",
    image: categoryImages.dresses,
  },
  {
    slug: "evening-wear",
    name: "Evening Wear",
    description: "Statement gowns and glamorous pieces for after dark.",
    image: categoryImages.eveningWear,
  },
  {
    slug: "casual-chic",
    name: "Casual Chic",
    description: "Elevated everyday essentials with a modern edge.",
    image: categoryImages.casualChic,
  },
  {
    slug: "outerwear",
    name: "Outerwear",
    description: "Tailored coats and jackets for every season.",
    image: categoryImages.outerwear,
  },
  {
    slug: "handbags",
    name: "Handbags",
    description: "Investment-worthy bags to complete every look.",
    image: categoryImages.handbags,
  },
  {
    slug: "shoes",
    name: "Shoes",
    description: "Heels, flats, and boots designed to turn heads.",
    image: categoryImages.shoes,
  },
  {
    slug: "jewelry",
    name: "Jewelry",
    description: "Fine and fashion jewelry to layer and shine.",
    image: categoryImages.jewelry,
  },
  {
    slug: "accessories",
    name: "Accessories",
    description: "The finishing touches every outfit deserves.",
    image: categoryImages.accessories,
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
