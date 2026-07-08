"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { ProductImage } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, productName }: { images: ProductImage[]; productName: string }) {
  const [active, setActive] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const current = images[active] ?? images[0];

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      <div className="flex gap-3 overflow-x-auto sm:flex-col sm:overflow-visible">
        {images.map((img, i) => (
          <button
            key={img.url + i}
            onClick={() => setActive(i)}
            className={cn(
              "relative size-16 shrink-0 overflow-hidden border sm:size-20",
              active === i ? "border-luxury-black" : "border-transparent opacity-70 hover:opacity-100"
            )}
          >
            <Image src={img.url} alt={img.alt} fill className="object-cover" sizes="80px" />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setZoomOpen(true)}
        className="group relative aspect-[3/4] flex-1 overflow-hidden bg-muted"
      >
        {current && (
          <Image
            src={current.url}
            alt={current.alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        )}
        <span className="absolute bottom-4 right-4 flex size-9 items-center justify-center rounded-full bg-white/90 opacity-0 shadow-sm transition-luxury group-hover:opacity-100">
          <ZoomIn className="size-4" />
        </span>
      </button>

      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-3xl bg-transparent p-0 shadow-none ring-0 sm:max-w-3xl">
          <DialogTitle className="sr-only">{productName} enlarged image</DialogTitle>
          {current && (
            <div className="relative aspect-[3/4] w-full">
              <Image src={current.url} alt={current.alt} fill className="object-contain" sizes="90vw" />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
