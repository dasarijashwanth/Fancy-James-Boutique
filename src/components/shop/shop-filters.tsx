"use client";

import { categories } from "@/data/categories";
import { collections } from "@/data/collections";
import { brands } from "@/data/brands";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export type ShopFiltersState = {
  categories: string[];
  collections: string[];
  brands: string[];
  colors: string[];
  sizes: string[];
  priceRange: [number, number];
  inStockOnly: boolean;
};

export const DEFAULT_FILTERS: ShopFiltersState = {
  categories: [],
  collections: [],
  brands: [],
  colors: [],
  sizes: [],
  priceRange: [0, 600],
  inStockOnly: false,
};

export const MAX_PRICE = 600;

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-border py-6 first:pt-0">
      <p className="font-heading mb-4 text-sm">{title}</p>
      {children}
    </div>
  );
}

function toggleValue(list: string[], value: string) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export function ShopFilters({
  filters,
  onChange,
  availableColors,
  availableSizes,
}: {
  filters: ShopFiltersState;
  onChange: (filters: ShopFiltersState) => void;
  availableColors: { name: string; hex: string }[];
  availableSizes: string[];
}) {
  return (
    <div className="flex flex-col">
      <FilterGroup title="Category">
        <div className="flex flex-col gap-3">
          {categories.map((c) => (
            <label key={c.slug} className="flex items-center gap-2.5 text-sm">
              <Checkbox
                checked={filters.categories.includes(c.slug)}
                onCheckedChange={() =>
                  onChange({ ...filters, categories: toggleValue(filters.categories, c.slug) })
                }
              />
              {c.name}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Collection">
        <div className="flex flex-col gap-3">
          {collections.slice(0, 8).map((c) => (
            <label key={c.slug} className="flex items-center gap-2.5 text-sm">
              <Checkbox
                checked={filters.collections.includes(c.slug)}
                onCheckedChange={() =>
                  onChange({ ...filters, collections: toggleValue(filters.collections, c.slug) })
                }
              />
              {c.name}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Price">
        <Slider
          min={0}
          max={MAX_PRICE}
          step={10}
          value={filters.priceRange}
          onValueChange={(value) => onChange({ ...filters, priceRange: value as [number, number] })}
        />
        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <span>{formatPrice(filters.priceRange[0])}</span>
          <span>{formatPrice(filters.priceRange[1])}</span>
        </div>
      </FilterGroup>

      <FilterGroup title="Color">
        <div className="flex flex-wrap gap-2.5">
          {availableColors.map((c) => (
            <button
              key={c.name}
              type="button"
              title={c.name}
              onClick={() => onChange({ ...filters, colors: toggleValue(filters.colors, c.name) })}
              className={cn(
                "size-7 rounded-full border-2 transition-luxury",
                filters.colors.includes(c.name) ? "border-gold" : "border-transparent ring-1 ring-border"
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Size">
        <div className="flex flex-wrap gap-2">
          {availableSizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onChange({ ...filters, sizes: toggleValue(filters.sizes, s) })}
              className={cn(
                "font-button min-w-10 border px-2.5 py-1.5 text-xs uppercase transition-luxury",
                filters.sizes.includes(s)
                  ? "border-luxury-black bg-luxury-black text-ivory"
                  : "border-border hover:border-luxury-black"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Brand">
        <div className="flex flex-col gap-3">
          {brands.map((b) => (
            <label key={b.slug} className="flex items-center gap-2.5 text-sm">
              <Checkbox
                checked={filters.brands.includes(b.slug)}
                onCheckedChange={() =>
                  onChange({ ...filters, brands: toggleValue(filters.brands, b.slug) })
                }
              />
              {b.name}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Availability">
        <label className="flex items-center gap-2.5 text-sm">
          <Checkbox
            checked={filters.inStockOnly}
            onCheckedChange={(checked) => onChange({ ...filters, inStockOnly: !!checked })}
          />
          In Stock Only
        </label>
      </FilterGroup>

      <button
        type="button"
        onClick={() => onChange(DEFAULT_FILTERS)}
        className="font-button mt-6 text-left text-xs uppercase tracking-luxury text-muted-foreground underline underline-offset-4 hover:text-gold"
      >
        Clear All Filters
      </button>
    </div>
  );
}
