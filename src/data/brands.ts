import type { Brand } from "@/lib/types";

export const brands: Brand[] = [
  { slug: "aria-noir", name: "Aria Noir" },
  { slug: "maison-bloom", name: "Maison Bloom" },
  { slug: "elan-studio", name: "Élan Studio" },
  { slug: "rosalind", name: "Rosalind" },
  { slug: "gilded-row", name: "Gilded Row" },
  { slug: "cassia-co", name: "Cassia & Co." },
  { slug: "noor-atelier", name: "Noor Atelier" },
  { slug: "lumiere", name: "Lumière" },
  { slug: "vesper", name: "Vesper" },
  { slug: "marchetti", name: "Marchetti" },
];

export function getBrand(slug: string) {
  return brands.find((b) => b.slug === slug);
}
