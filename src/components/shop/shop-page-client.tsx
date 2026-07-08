"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/product/product-grid";
import {
  ShopFilters,
  DEFAULT_FILTERS,
  type ShopFiltersState,
} from "@/components/shop/shop-filters";
import { ShopToolbar, type SortOption } from "@/components/shop/shop-toolbar";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 12;

export function ShopPageClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const searchQuery = searchParams.get("q")?.toLowerCase() ?? "";

  const [filters, setFilters] = useState<ShopFiltersState>({
    ...DEFAULT_FILTERS,
    categories: initialCategory ? [initialCategory] : [],
  });
  const [sort, setSort] = useState<SortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => p.colors.forEach((c) => map.set(c.name, c.hex)));
    return Array.from(map, ([name, hex]) => ({ name, hex }));
  }, []);

  const availableSizes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set);
  }, []);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (searchQuery) {
        const haystack = `${p.name} ${p.brand} ${p.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(searchQuery)) return false;
      }
      if (filters.categories.length && !filters.categories.includes(p.categorySlug)) return false;
      if (
        filters.collections.length &&
        !p.collectionSlugs.some((c) => filters.collections.includes(c))
      )
        return false;
      if (filters.brands.length && !filters.brands.includes(p.brand)) return false;
      if (filters.colors.length && !p.colors.some((c) => filters.colors.includes(c.name)))
        return false;
      if (filters.sizes.length && !p.sizes.some((s) => filters.sizes.includes(s))) return false;
      if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) return false;
      if (filters.inStockOnly && p.stock === 0) return false;
      return true;
    });

    switch (sort) {
      case "newest":
        list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "best-selling":
        list = [...list].sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
        break;
      case "top-rated":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return list;
  }, [filters, sort, searchQuery]);

  const visibleProducts = filtered.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <div className="mb-10">
        <h1 className="font-heading text-3xl sm:text-4xl">
          {searchQuery ? `Results for "${searchQuery}"` : "Shop All"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Curated luxury pieces for the modern, confident woman.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <ShopFilters
            filters={filters}
            onChange={(f) => {
              setFilters(f);
              setVisibleCount(PAGE_SIZE);
            }}
            availableColors={availableColors}
            availableSizes={availableSizes}
          />
        </aside>

        <div>
          <ShopToolbar
            resultCount={filtered.length}
            sort={sort}
            onSortChange={setSort}
            onOpenMobileFilters={() => setMobileFiltersOpen(true)}
          />
          <ProductGrid products={visibleProducts} priorityCount={4} />
          {visibleCount < filtered.length && (
            <div className="mt-14 flex justify-center">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="font-button rounded-none border-luxury-black px-10 text-xs uppercase tracking-luxury hover:bg-luxury-black hover:text-ivory"
              >
                Load More
              </Button>
            </div>
          )}
        </div>
      </div>

      <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <SheetContent side="left" className="w-full overflow-y-auto p-5 sm:max-w-sm">
          <SheetTitle className="font-heading mb-4 text-lg">Filters</SheetTitle>
          <ShopFilters
            filters={filters}
            onChange={(f) => {
              setFilters(f);
              setVisibleCount(PAGE_SIZE);
            }}
            availableColors={availableColors}
            availableSizes={availableSizes}
          />
          <Button
            onClick={() => setMobileFiltersOpen(false)}
            className="font-button mt-6 h-12 w-full rounded-none bg-luxury-black text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
          >
            View {filtered.length} Results
          </Button>
        </SheetContent>
      </Sheet>
    </div>
  );
}
