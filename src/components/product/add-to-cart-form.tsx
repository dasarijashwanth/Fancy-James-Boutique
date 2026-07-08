"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import { cn } from "@/lib/utils";

export function AddToCartForm({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const outOfStock = product.stock === 0;

  function handleAddToCart() {
    if (!size) {
      setSizeError(true);
      return;
    }
    addItem(product, { color, size, quantity });
    toast.success("Added to cart", { description: `${product.name} — ${color}, ${size}` });
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs uppercase tracking-luxury text-muted-foreground">Color</span>
          <span className="text-xs text-foreground">{color}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setColor(c.name)}
              aria-pressed={color === c.name}
              title={c.name}
              className={cn(
                "size-8 rounded-full border-2 transition-luxury",
                color === c.name ? "border-gold" : "border-transparent ring-1 ring-border"
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs uppercase tracking-luxury text-muted-foreground">Size</span>
          <button
            type="button"
            className="text-xs text-muted-foreground underline underline-offset-2 hover:text-gold"
          >
            Size Guide
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSize(s);
                setSizeError(false);
              }}
              aria-pressed={size === s}
              className={cn(
                "font-button min-w-11 border px-3 py-2 text-xs uppercase tracking-wide transition-luxury",
                size === s
                  ? "border-luxury-black bg-luxury-black text-ivory"
                  : "border-border hover:border-luxury-black"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        {sizeError && <p className="mt-1.5 text-xs text-error">Please select a size.</p>}
      </div>

      {!compact && (
        <div>
          <span className="mb-2 block text-xs uppercase tracking-luxury text-muted-foreground">
            Quantity
          </span>
          <div className="inline-flex items-center border border-border">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex size-10 items-center justify-center hover:bg-muted"
              aria-label="Decrease quantity"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-10 text-center text-sm">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
              className="flex size-10 items-center justify-center hover:bg-muted"
              aria-label="Increase quantity"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2.5">
        <Button
          size="lg"
          disabled={outOfStock}
          onClick={handleAddToCart}
          className="font-button h-12 w-full rounded-none bg-luxury-black text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
        >
          {outOfStock ? "Out of Stock" : "Add to Cart"}
        </Button>
        {!compact && (
          <Button
            size="lg"
            variant="outline"
            disabled={outOfStock}
            onClick={() => {
              handleAddToCart();
            }}
            className="font-button h-12 w-full rounded-none border-luxury-black text-xs uppercase tracking-luxury text-luxury-black hover:bg-luxury-black hover:text-ivory"
          >
            Buy Now
          </Button>
        )}
      </div>
    </div>
  );
}
