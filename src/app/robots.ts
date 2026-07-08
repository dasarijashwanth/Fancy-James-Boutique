import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://www.fancyjamesboutique.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/account", "/checkout", "/cart", "/order-confirmation"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
