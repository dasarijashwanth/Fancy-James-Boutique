"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { searchProducts } from "@/data/products";
import { formatPrice } from "@/lib/format";

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [query, setQuery] = useState("");
  const results = query.trim().length > 1 ? searchProducts(query).slice(0, 6) : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl gap-0 p-0 sm:max-w-xl" showCloseButton={false}>
        <DialogTitle className="sr-only">Search products</DialogTitle>
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <Search className="size-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dresses, brands, categories..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <button type="button" onClick={() => onOpenChange(false)} aria-label="Close search">
            <X className="size-4 text-muted-foreground hover:text-foreground" />
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto p-2">
          {query.trim().length > 1 && results.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              No results for &ldquo;{query}&rdquo;
            </p>
          )}
          {results.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              onClick={() => onOpenChange(false)}
              className="flex items-center gap-3 rounded-md p-2 hover:bg-muted"
            >
              <div className="relative size-14 shrink-0 overflow-hidden bg-muted">
                <Image src={product.images[0]?.url} alt={product.name} fill className="object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-sm">{product.name}</span>
                <span className="text-xs text-muted-foreground">{formatPrice(product.price)}</span>
              </div>
            </Link>
          ))}
          {query.trim().length <= 1 && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              Try &ldquo;dress&rdquo;, &ldquo;gold&rdquo;, or a brand name.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
