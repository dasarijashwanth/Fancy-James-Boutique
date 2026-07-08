"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function StickyAddToCart({
  product,
  formAnchorId,
}: {
  product: Product;
  formAnchorId: string;
}) {
  const [visible, setVisible] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { rootMargin: "-96px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinelRef} />
      <div
        className={cn(
          "fixed inset-x-0 bottom-16 z-30 border-t border-border bg-background/95 backdrop-blur-md transition-luxury md:bottom-0",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
        )}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="relative hidden size-12 shrink-0 overflow-hidden bg-muted sm:block">
              <Image src={product.images[0]?.url} alt={product.name} fill className="object-cover" />
            </div>
            <div>
              <p className="font-heading text-sm">{product.name}</p>
              <p className="text-xs text-muted-foreground">{formatPrice(product.price)}</p>
            </div>
          </div>
          <Button
            onClick={() => document.getElementById(formAnchorId)?.scrollIntoView({ behavior: "smooth", block: "center" })}
            className="font-button h-11 shrink-0 rounded-none bg-luxury-black px-6 text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
          >
            Select Options
          </Button>
        </div>
      </div>
    </>
  );
}
