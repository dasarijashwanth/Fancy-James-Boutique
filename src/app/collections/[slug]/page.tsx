import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { collections, getCollection } from "@/data/collections";
import { getProductsByCollection } from "@/data/products";
import { ProductGrid } from "@/components/product/product-grid";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};
  return {
    title: collection.name,
    description: collection.description,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const collectionProducts = getProductsByCollection(collection.slug);

  return (
    <div>
      <section className="relative flex h-[45vh] min-h-72 items-center justify-center overflow-hidden bg-luxury-black">
        <Image
          src={collection.heroImage}
          alt={collection.name}
          fill
          priority
          className="object-cover opacity-70"
          sizes="100vw"
        />
        <div className="relative z-10 flex flex-col items-center px-6 text-center text-ivory">
          <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
            {collection.tagline}
          </span>
          <h1 className="font-heading mt-3 text-4xl sm:text-5xl">{collection.name}</h1>
          <p className="mt-4 max-w-xl text-sm text-ivory/80 sm:text-base">
            {collection.description}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 lg:px-10">
        <p className="mb-8 text-sm text-muted-foreground">
          {collectionProducts.length} {collectionProducts.length === 1 ? "Piece" : "Pieces"}
        </p>
        <ProductGrid products={collectionProducts} priorityCount={4} />
      </div>
    </div>
  );
}
