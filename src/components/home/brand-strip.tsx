import { brands } from "@/data/brands";

export function BrandStrip() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
      {brands.map((brand) => (
        <span
          key={brand.slug}
          className="font-heading text-lg text-muted-foreground/70 transition-luxury hover:text-luxury-black sm:text-xl"
        >
          {brand.name}
        </span>
      ))}
    </div>
  );
}
