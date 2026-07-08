"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/lib/store/cart-store";
import { aboutImages } from "@/lib/images";
import { cn } from "@/lib/utils";

const DENOMINATIONS = [50, 100, 250, 500, 1000];

export default function GiftCardsPage() {
  const [amount, setAmount] = useState(100);
  const addItem = useCartStore((s) => s.addItem);

  function handleAddToCart() {
    addItem(
      {
        id: `gift-card-${amount}`,
        slug: "gift-card",
        name: `Fancy James Gift Card`,
        brand: "fancy-james",
        categorySlug: "gift-cards",
        collectionSlugs: ["gift-cards"],
        price: amount,
        currency: "USD",
        description: "",
        fabricDetails: [],
        careInstructions: [],
        colors: [],
        sizes: [],
        images: [{ url: aboutImages.detail, alt: "Fancy James Gift Card" }],
        tags: [],
        isNew: false,
        isBestSeller: false,
        isTrending: false,
        isEditorsPick: false,
        isSale: false,
        stock: 9999,
        lowStockThreshold: 0,
        rating: 5,
        reviewCount: 0,
        reviews: [],
      },
      { color: "Digital", size: "One Size" }
    );
    toast.success("Gift card added to cart", { description: formatPrice(amount) });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-10">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image src={aboutImages.detail} alt="Fancy James Gift Card" fill className="object-cover" />
        </div>
        <div>
          <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
            The Perfect Gift
          </span>
          <h1 className="font-heading mt-3 text-4xl">Gift Cards</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Give the gift of luxury fashion. Fancy James gift cards never expire and can be
            redeemed online or in-store at our Boca Raton boutique toward any purchase.
          </p>

          <div className="mt-8">
            <p className="mb-3 text-xs uppercase tracking-luxury text-muted-foreground">
              Select Amount
            </p>
            <div className="flex flex-wrap gap-3">
              {DENOMINATIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setAmount(d)}
                  className={cn(
                    "font-button min-w-20 border px-4 py-3 text-sm transition-luxury",
                    amount === d
                      ? "border-luxury-black bg-luxury-black text-ivory"
                      : "border-border hover:border-luxury-black"
                  )}
                >
                  {formatPrice(d)}
                </button>
              ))}
            </div>
          </div>

          <Button
            size="lg"
            onClick={handleAddToCart}
            className="font-button mt-8 h-12 w-full rounded-none bg-luxury-black text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90 sm:w-auto sm:px-10"
          >
            Add to Cart — {formatPrice(amount)}
          </Button>

          <ul className="mt-8 flex flex-col gap-2 text-xs text-muted-foreground">
            <li>Delivered instantly by email, or choose in-store pickup</li>
            <li>Never expires and can be combined with other gift cards</li>
            <li>Redeemable online and at 111 E Palmetto Park Rd, Boca Raton, FL</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
