"use client";

import { useEffect, useState } from "react";
import { useRecentlyViewedStore } from "@/lib/store/recently-viewed-store";
import { products } from "@/data/products";
import { ProductCarousel } from "@/components/product/product-carousel";

export function TrackRecentlyViewed({ productId }: { productId: string }) {
  const add = useRecentlyViewedStore((s) => s.add);
  useEffect(() => {
    add(productId);
  }, [productId, add]);
  return null;
}

export function RecentlyViewedSection({ excludeId }: { excludeId?: string }) {
  const productIds = useRecentlyViewedStore((s) => s.productIds);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  if (!hydrated) return null;

  const viewed = productIds
    .filter((id) => id !== excludeId)
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is (typeof products)[number] => !!p);

  if (viewed.length === 0) return null;

  return (
    <div>
      <h2 className="font-heading mb-8 text-2xl">Recently Viewed</h2>
      <ProductCarousel products={viewed} />
    </div>
  );
}
