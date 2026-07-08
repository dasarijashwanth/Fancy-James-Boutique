"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { testimonials, averageRating, totalReviewCount } from "@/data/testimonials";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

function StarRow({ rating, size = "size-4" }: { rating: number; size?: string }) {
  return (
    <div className="flex items-center gap-0.5 text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={size} fill={i < rating ? "currentColor" : "none"} />
      ))}
    </div>
  );
}

function GoogleReviewsBadge() {
  return (
    <div className="font-button inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-1.5 text-[11px] uppercase tracking-luxury text-muted-foreground">
      <Star className="size-3 text-gold" fill="currentColor" />
      Google Reviews
    </div>
  );
}

function StarPicker({ rating, onChange }: { rating: number; onChange: (r: number) => void }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const value = i + 1;
        return (
          <button
            key={i}
            type="button"
            aria-label={`${value} star${value > 1 ? "s" : ""}`}
            onClick={() => onChange(value)}
            className="text-gold transition-luxury hover:scale-110"
          >
            <Star className="size-7" fill={value <= rating ? "currentColor" : "none"} />
          </button>
        );
      })}
    </div>
  );
}

function HeroCarousel() {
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
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {testimonials.map((t) => (
            <div key={t.id} className="min-w-0 flex-[0_0_100%] px-4">
              <StarRow rating={t.rating} />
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

export function ReviewsPageClient() {
  const [writeOpen, setWriteOpen] = useState(false);
  const [rating, setRating] = useState(5);

  function resetAndClose() {
    setWriteOpen(false);
    setRating(5);
  }

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 lg:px-10">
      {/* Hero */}
      <div className="mb-14 flex flex-col items-center text-center">
        <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
          Client Love
        </span>
        <h1 className="font-heading mt-3 text-4xl sm:text-5xl">Reviews</h1>

        <div className="mt-6 flex flex-col items-center gap-3">
          <StarRow rating={5} size="size-6" />
          <p className="font-heading text-3xl">{averageRating.toFixed(1)} Stars</p>
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              Based on {totalReviewCount}+ reviews
            </p>
            <GoogleReviewsBadge />
          </div>
        </div>

        <Button
          onClick={() => setWriteOpen(true)}
          className="font-button mt-8 h-11 rounded-none bg-luxury-black px-8 text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
        >
          Write a Review
        </Button>
      </div>

      {/* Rotating hero carousel */}
      <div className="mb-20 border-y border-border py-14">
        <HeroCarousel />
      </div>

      {/* Full grid of reviews */}
      <div className="mb-10 text-center">
        <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
          All Reviews
        </span>
        <h2 className="font-heading mt-3 text-3xl sm:text-4xl">What Our Clients Say</h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.id} className="flex flex-col border border-border p-6">
            <div className="flex items-center justify-between">
              <StarRow rating={t.rating} />
              <span className="text-xs text-muted-foreground">{formatDate(t.date)}</span>
            </div>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
              &ldquo;{t.quote}&rdquo;
            </p>
            <p className="font-heading mt-5 text-base">{t.author}</p>
            <p className="mt-1 text-xs uppercase tracking-luxury text-gold">
              {t.source} Review
            </p>
          </div>
        ))}
      </div>

      <Dialog open={writeOpen} onOpenChange={setWriteOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogTitle className="font-heading text-xl">Write a Review</DialogTitle>
          <form
            className="mt-4 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              resetAndClose();
              toast.success("Thank you for your review!", {
                description: "We appreciate you sharing your experience with us.",
              });
            }}
          >
            <div>
              <p className="mb-2 text-xs uppercase tracking-luxury text-muted-foreground">
                Your Rating
              </p>
              <StarPicker rating={rating} onChange={setRating} />
            </div>
            <Input placeholder="Your name" required />
            <Textarea
              placeholder="Share your experience with Fancy James Boutique..."
              rows={4}
              required
            />
            <Button
              type="submit"
              className="font-button h-11 rounded-none bg-luxury-black text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
            >
              Submit Review
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
