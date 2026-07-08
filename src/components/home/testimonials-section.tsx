"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star } from "lucide-react";
import { testimonials, averageRating, totalReviewCount } from "@/data/testimonials";

export function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    const id = setInterval(() => emblaApi.scrollNext(), 5500);
    return () => clearInterval(id);
  }, [emblaApi, onSelect]);

  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="mb-8 flex flex-col items-center gap-2">
        <div className="flex items-center gap-1 text-gold">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-5" fill="currentColor" />
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {averageRating.toFixed(1)} Stars &middot; {totalReviewCount}+ Google Reviews
        </p>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {testimonials.map((t) => (
            <div key={t.id} className="min-w-0 flex-[0_0_100%] px-4">
              <div className="flex items-center justify-center gap-1 text-gold">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="size-4" fill="currentColor" />
                ))}
              </div>
              <p className="font-heading mt-5 text-xl leading-relaxed italic sm:text-2xl">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="mt-5 text-sm text-muted-foreground">
                {t.author} &middot; {t.source} Review
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to testimonial ${i + 1}`}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === selected ? "w-6 bg-gold" : "w-1.5 bg-border"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
