"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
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

export function ProductReviews({ product }: { product: Product }) {
  const [writeOpen, setWriteOpen] = useState(false);

  const breakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = product.reviews.filter((r) => r.rating === star).length;
    return { star, count, pct: product.reviews.length ? (count / product.reviews.length) * 100 : 0 };
  });

  return (
    <div>
      <div className="flex flex-col items-start justify-between gap-8 sm:flex-row">
        <div>
          <h2 className="font-heading text-2xl">Customer Reviews</h2>
          <div className="mt-3 flex items-center gap-3">
            <span className="font-heading text-3xl">{product.rating.toFixed(1)}</span>
            <div>
              <StarRow rating={Math.round(product.rating)} />
              <p className="mt-0.5 text-xs text-muted-foreground">
                Based on {product.reviewCount} reviews
              </p>
            </div>
          </div>
        </div>
        <div className="w-full max-w-xs">
          {breakdown.map((b) => (
            <div key={b.star} className="mb-1.5 flex items-center gap-2 text-xs">
              <span className="w-10 text-muted-foreground">{b.star} star</span>
              <div className="h-1.5 flex-1 rounded-full bg-muted">
                <div className="h-full rounded-full bg-gold" style={{ width: `${b.pct}%` }} />
              </div>
              <span className="w-6 text-right text-muted-foreground">{b.count}</span>
            </div>
          ))}
          <Button
            variant="outline"
            onClick={() => setWriteOpen(true)}
            className="font-button mt-4 h-10 w-full rounded-none border-luxury-black text-xs uppercase tracking-luxury hover:bg-luxury-black hover:text-ivory"
          >
            Write a Review
          </Button>
        </div>
      </div>

      <ul className="mt-10 flex flex-col divide-y divide-border">
        {product.reviews.map((review) => (
          <li key={review.id} className="py-6">
            <div className="flex items-center justify-between">
              <StarRow rating={review.rating} />
              <span className="text-xs text-muted-foreground">{formatDate(review.date)}</span>
            </div>
            <p className="font-heading mt-3 text-base">{review.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{review.body}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              {review.author} {review.verified && "· Verified Purchase"}
            </p>
          </li>
        ))}
      </ul>

      <Dialog open={writeOpen} onOpenChange={setWriteOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogTitle className="font-heading text-xl">Write a Review</DialogTitle>
          <form
            className="mt-4 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setWriteOpen(false);
              toast.success("Thank you for your review!", {
                description: "Your review will appear once approved.",
              });
            }}
          >
            <div>
              <p className="mb-2 text-xs uppercase tracking-luxury text-muted-foreground">Your Rating</p>
              <StarRow rating={5} size="size-6" />
            </div>
            <Input placeholder="Review title" required />
            <Textarea placeholder="Share your experience with this piece..." rows={4} required />
            <Input placeholder="Your name" required />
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
