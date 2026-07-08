import { HeroBanner } from "@/components/home/hero-banner";
import { SectionHeading } from "@/components/home/section-heading";
import { CategoryGrid } from "@/components/home/category-grid";
import { BrandStrip } from "@/components/home/brand-strip";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { StoreLocationSection } from "@/components/home/store-location-section";
import { NewsletterSignup } from "@/components/marketing/newsletter-signup";
import { ProductCarousel } from "@/components/product/product-carousel";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const newArrivals = products.filter((p) => p.isNew);
  const bestSellers = products.filter((p) => p.isBestSeller);
  const trending = products.filter((p) => p.isTrending);
  const editorsPicks = products.filter((p) => p.isEditorsPick);
  const featuredCollections = collections.filter((c) => c.featured).slice(0, 4);

  return (
    <>
      <HeroBanner />

      <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28 lg:px-10">
        <SectionHeading eyebrow="Curated For You" title="Featured Collections" viewAllHref="/collections" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {featuredCollections.map((collection) => (
            <Link
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-luxury duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/70 via-luxury-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-button text-[10px] uppercase tracking-luxury text-gold">
                  {collection.tagline}
                </p>
                <p className="font-heading mt-1 text-xl text-ivory">{collection.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHeading eyebrow="Fan Favorites" title="Best Sellers" viewAllHref="/collections/best-sellers" />
          <ProductCarousel products={bestSellers} />
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28 lg:px-10">
        <SectionHeading eyebrow="Just In" title="New Arrivals" viewAllHref="/collections/new-arrivals" />
        <ProductCarousel products={newArrivals} />
      </section>

      <section className="mx-auto max-w-[1600px] px-4 pb-20 sm:px-6 sm:pb-28 lg:px-10">
        <SectionHeading eyebrow="Shop The Edit" title="Shop by Category" />
        <CategoryGrid />
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHeading eyebrow="What's Hot" title="Trending Now" />
          <ProductCarousel products={trending} />
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28 lg:px-10">
        <SectionHeading eyebrow="Handpicked" title="Editor's Picks" />
        <ProductCarousel products={editorsPicks} />
      </section>

      <section className="bg-luxury-black py-16 sm:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <p className="font-button mb-10 text-center text-[11px] uppercase tracking-luxury text-ivory/50">
            Featured Designer Brands
          </p>
          <BrandStrip />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHeading eyebrow="@fancyjamesboutique" title="Follow the Glamour" />
          <InstagramGallery />
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <TestimonialsSection />
      </section>

      <section>
        <StoreLocationSection />
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center gap-5 px-4 text-center sm:px-6 lg:px-10">
          <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
            Join The List
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl">Stay In The Know</h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Be the first to shop new arrivals, exclusive collections, and receive 10% off your
            first order.
          </p>
          <NewsletterSignup className="mt-2 justify-center" />
        </div>
      </section>
    </>
  );
}
