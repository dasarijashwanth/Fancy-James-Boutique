import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Star } from "lucide-react";
import { products, getProduct, getRelatedProducts } from "@/data/products";
import { getBrand } from "@/data/brands";
import { formatPrice } from "@/lib/format";
import { ProductGallery } from "@/components/product/product-gallery";
import { AddToCartForm } from "@/components/product/add-to-cart-form";
import { WishlistButton } from "@/components/product/wishlist-button";
import { ProductInfoAccordion } from "@/components/product/product-info-accordion";
import { ProductReviews } from "@/components/product/product-reviews";
import { ProductCarousel } from "@/components/product/product-carousel";
import {
  TrackRecentlyViewed,
  RecentlyViewedSection,
} from "@/components/product/recently-viewed";
import { StickyAddToCart } from "@/components/product/sticky-add-to-cart";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const brand = getBrand(product.brand);
  return {
    title: `${product.name} | ${brand?.name ?? "Fancy James Boutique"}`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images.map((img) => ({ url: img.url })),
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const brand = getBrand(product.brand);
  const related = getRelatedProducts(product);
  const formAnchorId = "add-to-cart-form";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((i) => i.url),
    description: product.description,
    brand: { "@type": "Brand", name: brand?.name ?? "Fancy James Boutique" },
    sku: product.id,
    offers: {
      "@type": "Offer",
      url: `https://www.fancyjamesboutique.com/product/${product.slug}`,
      priceCurrency: "USD",
      price: product.price,
      availability:
        product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.fancyjamesboutique.com" },
      { "@type": "ListItem", position: 2, name: "Shop", item: "https://www.fancyjamesboutique.com/shop" },
      { "@type": "ListItem", position: 3, name: product.name },
    ],
  };

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <TrackRecentlyViewed productId={product.id} />

      <nav className="mb-8 flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-gold">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-gold">Shop</Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} productName={product.name} />

        <div className="flex flex-col gap-6">
          {brand && (
            <span className="text-xs uppercase tracking-luxury text-muted-foreground">
              {brand.name}
            </span>
          )}
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-heading text-3xl sm:text-4xl">{product.name}</h1>
            <WishlistButton productId={product.id} productName={product.name} className="shrink-0 bg-transparent shadow-none hover:bg-transparent" />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4" fill={i < Math.round(product.rating) ? "currentColor" : "none"} />
              ))}
            </div>
            <a href="#reviews" className="text-xs text-muted-foreground underline underline-offset-2 hover:text-gold">
              {product.reviewCount} reviews
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-heading text-2xl">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-base text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
            {product.isSale && (
              <span className="font-button rounded-none bg-error px-2 py-1 text-[10px] uppercase tracking-luxury text-white">
                Sale
              </span>
            )}
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          <div id={formAnchorId}>
            <AddToCartForm product={product} />
          </div>

          <p className="text-xs text-muted-foreground">
            {product.stock > 0
              ? "In stock and ready to ship, or select in-store pickup at checkout."
              : "Currently out of stock. Join the waitlist to be notified."}
          </p>

          <ProductInfoAccordion product={product} />
        </div>
      </div>

      <StickyAddToCart product={product} formAnchorId={formAnchorId} />

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-heading mb-8 text-2xl">You May Also Love</h2>
          <ProductCarousel products={related} />
        </section>
      )}

      <section className="mt-24">
        <RecentlyViewedSection excludeId={product.id} />
      </section>

      <section id="reviews" className="mt-24 scroll-mt-24 border-t border-border pt-16">
        <ProductReviews product={product} />
      </section>
    </div>
  );
}
