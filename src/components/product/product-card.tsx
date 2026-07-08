"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { WishlistButton } from "@/components/product/wishlist-button";
import { getBrand } from "@/data/brands";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  onQuickView,
  priority = false,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
  priority?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const brand = getBrand(product.brand);
  const secondImage = product.images[1] ?? product.images[0];
  const isLowStock = product.stock > 0 && product.stock <= product.lowStockThreshold;

  const badges: { label: string; className: string }[] = [];
  if (product.isNew) badges.push({ label: "New", className: "bg-luxury-black text-ivory" });
  if (product.isSale) badges.push({ label: "Sale", className: "bg-error text-white" });
  if (product.isBestSeller) badges.push({ label: "Best Seller", className: "bg-gold text-luxury-black" });

  return (
    <div
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={`/product/${product.slug}`} className="relative block overflow-hidden bg-muted aspect-[3/4]">
        {badges.length > 0 && (
          <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5">
            {badges.map((b) => (
              <span
                key={b.label}
                className={cn(
                  "font-button text-[10px] font-medium uppercase tracking-luxury px-2.5 py-1",
                  b.className
                )}
              >
                {b.label}
              </span>
            ))}
          </div>
        )}

        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="absolute right-3 top-3 z-10"
        />

        <Image
          src={product.images[0]?.url}
          alt={product.images[0]?.alt ?? product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={cn(
            "object-cover transition-opacity duration-700",
            hovered && secondImage ? "opacity-0" : "opacity-100"
          )}
        />
        {secondImage && (
          <Image
            src={secondImage.url}
            alt={secondImage.alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              "object-cover transition-opacity duration-700",
              hovered ? "opacity-100" : "opacity-0"
            )}
          />
        )}

        {onQuickView && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }}
            className={cn(
              "font-button absolute inset-x-3 bottom-3 z-10 flex items-center justify-center gap-2 bg-ivory/95 py-2.5 text-xs font-medium uppercase tracking-luxury text-luxury-black backdrop-blur-sm transition-luxury hover:bg-ivory",
              "translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
            )}
          >
            <Eye className="size-3.5" />
            Quick View
          </button>
        )}
      </Link>

      <div className="mt-3.5 flex flex-col gap-1">
        {brand && (
          <span className="text-[11px] uppercase tracking-luxury text-muted-foreground">
            {brand.name}
          </span>
        )}
        <Link href={`/product/${product.slug}`} className="font-heading text-[15px] leading-snug hover:text-gold transition-colors">
          {product.name}
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-sm text-foreground">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
        {product.colors.length > 1 && (
          <div className="mt-1 flex items-center gap-1.5">
            {product.colors.slice(0, 5).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="size-3 rounded-full border border-border"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        )}
        {isLowStock && (
          <span className="text-[11px] uppercase tracking-wide text-error">
            Only {product.stock} left
          </span>
        )}
      </div>
    </div>
  );
}
