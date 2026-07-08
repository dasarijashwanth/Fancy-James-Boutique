"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/product/product-card";
import { QuickViewDialog } from "@/components/product/quick-view-dialog";

export function ProductCarousel({ products }: { products: Product[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", dragFree: true });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 sm:gap-6">
          {products.map((product) => (
            <div key={product.id} className="min-w-[62%] shrink-0 sm:min-w-[38%] lg:min-w-[24%]">
              <ProductCard product={product} onQuickView={setQuickViewProduct} />
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label="Previous"
        disabled={!canPrev}
        onClick={() => emblaApi?.scrollPrev()}
        className="absolute -left-4 top-1/3 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition-luxury hover:bg-gold disabled:pointer-events-none disabled:opacity-0 lg:flex"
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        type="button"
        aria-label="Next"
        disabled={!canNext}
        onClick={() => emblaApi?.scrollNext()}
        className="absolute -right-4 top-1/3 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition-luxury hover:bg-gold disabled:pointer-events-none disabled:opacity-0 lg:flex"
      >
        <ChevronRight className="size-4" />
      </button>
      <QuickViewDialog
        product={quickViewProduct}
        open={!!quickViewProduct}
        onOpenChange={(open) => !open && setQuickViewProduct(null)}
      />
    </div>
  );
}
