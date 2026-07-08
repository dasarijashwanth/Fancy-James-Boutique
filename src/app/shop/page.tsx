import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopPageClient } from "@/components/shop/shop-page-client";

export const metadata: Metadata = {
  title: "Shop All",
  description:
    "Shop the full Fancy James Boutique collection — luxury dresses, evening wear, handbags, shoes, and jewelry curated for the modern, confident woman.",
};

export default function ShopPage() {
  return (
    <Suspense>
      <ShopPageClient />
    </Suspense>
  );
}
