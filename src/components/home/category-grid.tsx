import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/shop?category=${category.slug}`}
          className="group relative aspect-[3/4] overflow-hidden"
        >
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-luxury duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 via-luxury-black/0 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <p className="font-heading text-lg text-ivory sm:text-xl">{category.name}</p>
            <span className="font-button mt-1 inline-block text-[10px] uppercase tracking-luxury text-ivory/0 transition-luxury group-hover:text-gold">
              Shop Now
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
