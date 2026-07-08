"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const close = useCartStore((s) => s.close);
  const lines = useCartStore((s) => s.lines);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.subtotal());

  const freeShippingThreshold = 250;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && close()}>
      <SheetContent className="flex w-full flex-col gap-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="font-heading text-lg">
            Your Bag ({lines.reduce((s, l) => s + l.quantity, 0)})
          </SheetTitle>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag className="size-10 text-muted-foreground" strokeWidth={1} />
            <p className="font-heading text-lg">Your bag is empty</p>
            <p className="text-sm text-muted-foreground">
              Discover pieces you&apos;ll love in our latest collections.
            </p>
            <Button
              onClick={close}
              render={<Link href="/shop" />}
              className="mt-2 rounded-none bg-luxury-black font-button text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
            >
              Shop Now
            </Button>
          </div>
        ) : (
          <>
            <div className="border-b border-border bg-muted/50 px-5 py-3 text-xs text-muted-foreground">
              {remainingForFreeShipping > 0 ? (
                <>Add {formatPrice(remainingForFreeShipping)} more for free shipping</>
              ) : (
                <span className="text-success">You&apos;ve unlocked free shipping!</span>
              )}
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="flex flex-col gap-5">
                {lines.map((line) => (
                  <li key={`${line.productId}-${line.color}-${line.size}`} className="flex gap-4">
                    <Link
                      href={`/product/${line.slug}`}
                      onClick={close}
                      className="relative size-24 shrink-0 overflow-hidden bg-muted"
                    >
                      {line.image && (
                        <Image src={line.image} alt={line.name} fill className="object-cover" />
                      )}
                    </Link>
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={`/product/${line.slug}`} onClick={close} className="font-heading text-sm leading-snug hover:text-gold">
                          {line.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(line.productId, line.color, line.size)}
                          aria-label="Remove item"
                          className="text-muted-foreground hover:text-error"
                        >
                          <X className="size-4" />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {line.color} / {line.size}
                      </p>
                      <div className="mt-1 flex items-center justify-between">
                        <div className="flex items-center border border-border">
                          <button
                            type="button"
                            className="flex size-7 items-center justify-center hover:bg-muted"
                            onClick={() =>
                              updateQuantity(line.productId, line.color, line.size, line.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-7 text-center text-xs">{line.quantity}</span>
                          <button
                            type="button"
                            className="flex size-7 items-center justify-center hover:bg-muted"
                            onClick={() =>
                              updateQuantity(line.productId, line.color, line.size, line.quantity + 1)
                            }
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <span className="text-sm">{formatPrice(line.price * line.quantity)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <SheetFooter className="gap-3 border-t border-border px-5 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-heading text-base">{formatPrice(subtotal)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Shipping and taxes calculated at checkout.
              </p>
              <Button
                size="lg"
                onClick={close}
                render={<Link href="/checkout" />}
                className="h-12 w-full rounded-none bg-luxury-black font-button text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
              >
                Checkout
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={close}
                render={<Link href="/cart" />}
                className="h-12 w-full rounded-none border-luxury-black font-button text-xs uppercase tracking-luxury text-luxury-black hover:bg-luxury-black hover:text-ivory"
              >
                View Bag
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
