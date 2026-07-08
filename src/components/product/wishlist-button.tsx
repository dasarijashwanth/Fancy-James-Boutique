"use client";

import { Heart } from "lucide-react";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function WishlistButton({
  productId,
  productName,
  className,
  size = "default",
}: {
  productId: string;
  productName: string;
  className?: string;
  size?: "default" | "sm";
}) {
  const isSaved = useWishlistStore((s) => s.has(productId));
  const toggle = useWishlistStore((s) => s.toggle);

  return (
    <button
      type="button"
      aria-pressed={isSaved}
      aria-label={isSaved ? `Remove ${productName} from wishlist` : `Add ${productName} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(productId);
        toast(isSaved ? "Removed from wishlist" : "Added to wishlist", {
          description: productName,
        });
      }}
      className={cn(
        "flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm transition-luxury hover:bg-white",
        size === "sm" ? "size-8" : "size-10",
        className
      )}
    >
      <Heart
        className={cn(size === "sm" ? "size-4" : "size-5", "transition-colors")}
        fill={isSaved ? "#C8A96A" : "none"}
        stroke={isSaved ? "#C8A96A" : "#111111"}
      />
    </button>
  );
}
