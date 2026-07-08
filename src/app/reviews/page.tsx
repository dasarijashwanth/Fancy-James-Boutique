import type { Metadata } from "next";
import { ReviewsPageClient } from "@/components/reviews/reviews-page-client";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "See why Fancy James Boutique is Boca Raton's top-rated luxury fashion destination — read verified customer reviews and share your own experience.",
};

export default function ReviewsPage() {
  return <ReviewsPageClient />;
}
