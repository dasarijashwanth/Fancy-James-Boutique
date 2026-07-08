"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const productIds = useWishlistStore((s) => s.productIds);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  const wishlistProducts = products.filter((p) => productIds.includes(p.id));

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 lg:px-10">
      <h1 className="font-heading mb-2 text-3xl sm:text-4xl">My Wishlist</h1>
      <p className="mb-10 text-sm text-muted-foreground">
        Pieces you&apos;ve saved for later.
      </p>

      {!hydrated ? null : wishlistProducts.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center">
          <Heart className="size-12 text-muted-foreground" strokeWidth={1} />
          <p className="font-heading mt-6 text-xl">Your wishlist is empty</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Tap the heart icon on any piece to save it here.
          </p>
          <Button
            render={<Link href="/shop" />}
            className="font-button mt-8 h-12 rounded-none bg-luxury-black px-10 text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
          >
            Shop Now
          </Button>
        </div>
      ) : (
        <ProductGrid products={wishlistProducts} />
      )}
    </div>
  );
}
