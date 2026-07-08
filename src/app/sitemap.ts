import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { collections } from "@/data/collections";

export const dynamic = "force-static";

const BASE_URL = "https://www.fancyjamesboutique.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/collections",
    "/collections/gift-cards",
    "/lookbook",
    "/about",
    "/reviews",
    "/contact",
    "/faq",
    "/wishlist",
    "/cart",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(0),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const collectionRoutes = collections.map((c) => ({
    url: `${BASE_URL}/collections/${c.slug}`,
    lastModified: new Date(0),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productRoutes = products.map((p) => ({
    url: `${BASE_URL}/product/${p.slug}`,
    lastModified: new Date(0),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes];
}
