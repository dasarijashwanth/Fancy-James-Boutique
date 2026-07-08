"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/data/products";
import { ProductCarousel } from "@/components/product/product-carousel";

export default function CartPage() {
  const lines = useCartStore((s) => s.lines);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.subtotal());
  const couponCode = useCartStore((s) => s.couponCode);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const removeCoupon = useCartStore((s) => s.removeCoupon);
  const [couponInput, setCouponInput] = useState("");

  const discount = couponCode ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal >= 250 || subtotal === 0 ? 0 : 15;
  const total = subtotal - discount + shipping;

  function handleApplyCoupon() {
    if (!couponInput.trim()) return;
    applyCoupon(couponInput);
    toast.success("Coupon applied", { description: "10% off your order" });
    setCouponInput("");
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center">
        <ShoppingBag className="size-12 text-muted-foreground" strokeWidth={1} />
        <h1 className="font-heading mt-6 text-3xl">Your Bag is Empty</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Discover pieces you&apos;ll love in our latest collections.
        </p>
        <Button
          render={<Link href="/shop" />}
          className="font-button mt-8 h-12 rounded-none bg-luxury-black px-10 text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
        >
          Shop Now
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
      <h1 className="font-heading mb-10 text-3xl sm:text-4xl">Shopping Bag</h1>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">
        <ul className="flex flex-col divide-y divide-border">
          {lines.map((line) => (
            <li key={`${line.productId}-${line.color}-${line.size}`} className="flex gap-5 py-6">
              <Link href={`/product/${line.slug}`} className="relative size-32 shrink-0 overflow-hidden bg-muted sm:size-40">
                {line.image && <Image src={line.image} alt={line.name} fill className="object-cover" />}
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link href={`/product/${line.slug}`} className="font-heading text-lg hover:text-gold">
                        {line.name}
                      </Link>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {line.color} / {line.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(line.productId, line.color, line.size)}
                      aria-label="Remove item"
                      className="text-muted-foreground hover:text-error"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-border">
                    <button
                      type="button"
                      className="flex size-9 items-center justify-center hover:bg-muted"
                      onClick={() => updateQuantity(line.productId, line.color, line.size, line.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm">{line.quantity}</span>
                    <button
                      type="button"
                      className="flex size-9 items-center justify-center hover:bg-muted"
                      onClick={() => updateQuantity(line.productId, line.color, line.size, line.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <span className="font-heading text-base">{formatPrice(line.price * line.quantity)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="h-fit border border-border p-6">
          <h2 className="font-heading text-xl">Order Summary</h2>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {couponCode && (
              <div className="flex justify-between text-success">
                <span>Coupon ({couponCode})</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 font-heading text-base">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          {couponCode ? (
            <button
              onClick={removeCoupon}
              className="mt-4 text-xs text-muted-foreground underline underline-offset-2 hover:text-error"
            >
              Remove coupon
            </button>
          ) : (
            <div className="mt-5 flex gap-2">
              <Input
                placeholder="Coupon code"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                className="h-10 rounded-none"
              />
              <Button
                variant="outline"
                onClick={handleApplyCoupon}
                className="font-button h-10 shrink-0 rounded-none border-luxury-black px-4 text-xs uppercase tracking-luxury hover:bg-luxury-black hover:text-ivory"
              >
                Apply
              </Button>
            </div>
          )}

          <Button
            size="lg"
            render={<Link href="/checkout" />}
            className="font-button mt-6 h-12 w-full rounded-none bg-luxury-black text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
          >
            Proceed to Checkout
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            or <Link href="/shop" className="underline hover:text-gold">continue shopping</Link>
          </p>
        </div>
      </div>

      <section className="mt-24">
        <h2 className="font-heading mb-8 text-2xl">You May Also Love</h2>
        <ProductCarousel products={products.filter((p) => p.isBestSeller).slice(0, 8)} />
      </section>
    </div>
  );
}
