"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Store, Truck } from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const lines = useCartStore((s) => s.lines);
  const subtotal = useCartStore((s) => s.subtotal());
  const clearCart = useCartStore((s) => s.clearCart);
  const [fulfillment, setFulfillment] = useState<"ship" | "pickup">("ship");
  const [submitting, setSubmitting] = useState(false);

  const shipping = fulfillment === "pickup" || subtotal >= 250 || subtotal === 0 ? 0 : 15;
  const tax = Math.round(subtotal * 0.07 * 100) / 100;
  const total = subtotal + shipping + tax;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const orderNumber = `FJB${Math.floor(subtotal * 173 + lines.length * 97 + 10000)}`;
    setTimeout(() => {
      clearCart();
      router.push(`/order-confirmation?order=${orderNumber}`);
    }, 900);
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
        <h1 className="font-heading text-3xl">Your bag is empty</h1>
        <p className="mt-3 text-sm text-muted-foreground">Add items to your bag before checking out.</p>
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
      <div className="mb-10 flex items-center justify-between">
        <h1 className="font-heading text-3xl sm:text-4xl">Checkout</h1>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Lock className="size-3.5" /> Secure Checkout
        </span>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_400px]">
        <div className="flex flex-col gap-10">
          <section>
            <h2 className="font-heading mb-4 text-lg">Contact</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input required type="email" placeholder="Email address" className="h-11 rounded-none" />
              <Input required type="tel" placeholder="Phone number" className="h-11 rounded-none" />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Already have an account? <Link href="/account" className="underline hover:text-gold">Sign in</Link>
            </p>
          </section>

          <section>
            <h2 className="font-heading mb-4 text-lg">Fulfillment</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setFulfillment("ship")}
                className={cn(
                  "flex items-center gap-3 border p-4 text-left transition-luxury",
                  fulfillment === "ship" ? "border-luxury-black" : "border-border"
                )}
              >
                <Truck className="size-5 text-gold" />
                <div>
                  <p className="text-sm font-medium">Ship to Address</p>
                  <p className="text-xs text-muted-foreground">5-7 business days</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setFulfillment("pickup")}
                className={cn(
                  "flex items-center gap-3 border p-4 text-left transition-luxury",
                  fulfillment === "pickup" ? "border-luxury-black" : "border-border"
                )}
              >
                <Store className="size-5 text-gold" />
                <div>
                  <p className="text-sm font-medium">In-Store Pickup</p>
                  <p className="text-xs text-muted-foreground">111 E Palmetto Park Rd, Boca Raton</p>
                </div>
              </button>
            </div>
          </section>

          {fulfillment === "ship" && (
            <section>
              <h2 className="font-heading mb-4 text-lg">Shipping Address</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input required placeholder="First name" className="h-11 rounded-none" />
                <Input required placeholder="Last name" className="h-11 rounded-none" />
                <Input required placeholder="Address" className="h-11 rounded-none sm:col-span-2" />
                <Input placeholder="Apt, suite, etc. (optional)" className="h-11 rounded-none sm:col-span-2" />
                <Input required placeholder="City" className="h-11 rounded-none" />
                <Input required placeholder="State" className="h-11 rounded-none" />
                <Input required placeholder="ZIP code" className="h-11 rounded-none" />
                <Input required placeholder="Country" defaultValue="United States" className="h-11 rounded-none" />
              </div>
            </section>
          )}

          <section>
            <h2 className="font-heading mb-4 text-lg">Payment</h2>
            <div className="mb-4 grid grid-cols-3 gap-3">
              {["Apple Pay", "Google Pay", "PayPal"].map((method) => (
                <button
                  key={method}
                  type="button"
                  className="font-button h-11 border border-border text-xs uppercase tracking-wide transition-luxury hover:border-luxury-black"
                >
                  {method}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              <Input required placeholder="Card number" className="h-11 rounded-none" />
              <div className="grid grid-cols-2 gap-4">
                <Input required placeholder="MM / YY" className="h-11 rounded-none" />
                <Input required placeholder="CVC" className="h-11 rounded-none" />
              </div>
              <Input required placeholder="Name on card" className="h-11 rounded-none" />
              <Label className="flex items-center gap-2 text-xs text-muted-foreground">
                <input type="checkbox" className="size-3.5" defaultChecked /> Billing address same as shipping
              </Label>
            </div>
          </section>
        </div>

        <div className="h-fit border border-border p-6">
          <h2 className="font-heading mb-5 text-lg">Order Summary</h2>
          <ul className="flex flex-col gap-4">
            {lines.map((line) => (
              <li key={`${line.productId}-${line.color}-${line.size}`} className="flex gap-3">
                <div className="relative size-16 shrink-0 overflow-hidden bg-muted">
                  {line.image && <Image src={line.image} alt={line.name} fill className="object-cover" />}
                  <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-luxury-black text-[10px] text-ivory">
                    {line.quantity}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-center">
                  <p className="text-sm">{line.name}</p>
                  <p className="text-xs text-muted-foreground">{line.color} / {line.size}</p>
                </div>
                <span className="text-sm">{formatPrice(line.price * line.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-2.5 border-t border-border pt-5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated Tax</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 font-heading text-base">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="font-button mt-6 h-12 w-full rounded-none bg-luxury-black text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
          >
            {submitting ? "Placing Order..." : "Place Order"}
          </Button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="size-3" /> Encrypted &amp; secure payment
          </p>
        </div>
      </form>
    </div>
  );
}
