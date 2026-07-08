import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { collections } from "@/data/collections";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Fancy James Boutique's curated collections — New Arrivals, Best Sellers, Luxury Dresses, Evening Wear, and more.",
};

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 lg:px-10">
      <div className="mb-12 text-center">
        <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
          Explore
        </span>
        <h1 className="font-heading mt-3 text-4xl sm:text-5xl">Collections</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
          Discover curated edits designed for every occasion, from effortless daywear to
          showstopping evening glamour.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection) => (
          <Link
            key={collection.slug}
            href={`/collections/${collection.slug}`}
            className="group relative aspect-[4/5] overflow-hidden"
          >
            <Image
              src={collection.image}
              alt={collection.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-luxury duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/70 via-luxury-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-button text-[10px] uppercase tracking-luxury text-gold">
                {collection.tagline}
              </p>
              <p className="font-heading mt-1 text-2xl text-ivory">{collection.name}</p>
              <p className="mt-1 text-sm text-ivory/70">{collection.description}</p>
            </div>
          </Link>
        ))}
        <Link
          href="/collections/gift-cards"
          className="group relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden bg-luxury-black p-8 text-center"
        >
          <span className="font-button text-[10px] uppercase tracking-luxury text-gold">
            The Perfect Gift
          </span>
          <p className="font-heading mt-3 text-2xl text-ivory">Gift Cards</p>
          <p className="mt-2 text-sm text-ivory/70">
            Give the gift of luxury. Available in-store and online.
          </p>
        </Link>
      </div>
    </div>
  );
}
