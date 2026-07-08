"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { AddToCartForm } from "@/components/product/add-to-cart-form";
import { formatPrice } from "@/lib/format";
import { getBrand } from "@/data/brands";
import type { Product } from "@/lib/types";

export function QuickViewDialog({
  product,
  open,
  onOpenChange,
}: {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!product) return null;
  const brand = getBrand(product.brand);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl gap-0 p-0 sm:max-w-3xl">
        <DialogTitle className="sr-only">{product.name}</DialogTitle>
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-[3/4] bg-muted">
            <Image
              src={product.images[0]?.url}
              alt={product.images[0]?.alt ?? product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-4 p-6 md:p-8">
            {brand && (
              <span className="text-[11px] uppercase tracking-luxury text-muted-foreground">
                {brand.name}
              </span>
            )}
            <h2 className="font-heading text-2xl">{product.name}</h2>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-3.5"
                    fill={i < Math.round(product.rating) ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">{formatPrice(product.price)}</span>
              {product.compareAtPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {product.description}
            </p>
            <AddToCartForm product={product} compact />
            <Link
              href={`/product/${product.slug}`}
              className="text-center text-xs uppercase tracking-luxury text-muted-foreground underline underline-offset-4 hover:text-gold"
            >
              View Full Details
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
