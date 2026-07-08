"use client";

import { SlidersHorizontal } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type SortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "best-selling"
  | "top-rated";

const SORT_LABELS: Record<SortOption, string> = {
  featured: "Featured",
  newest: "Newest",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  "best-selling": "Best Selling",
  "top-rated": "Top Rated",
};

export function ShopToolbar({
  resultCount,
  sort,
  onSortChange,
  onOpenMobileFilters,
}: {
  resultCount: number;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  onOpenMobileFilters: () => void;
}) {
  return (
    <div className="mb-8 flex items-center justify-between border-b border-border pb-5">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onOpenMobileFilters}
          className="font-button flex items-center gap-2 text-xs uppercase tracking-luxury lg:hidden"
        >
          <SlidersHorizontal className="size-4" />
          Filters
        </button>
        <p className="text-sm text-muted-foreground">
          {resultCount} {resultCount === 1 ? "Piece" : "Pieces"}
        </p>
      </div>
      <Select value={sort} onValueChange={(v) => onSortChange(v as SortOption)}>
        <SelectTrigger className="w-44 rounded-none border-0 border-b border-border text-xs uppercase tracking-wide">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
            <SelectItem key={key} value={key}>
              {SORT_LABELS[key]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
