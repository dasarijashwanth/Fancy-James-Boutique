"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { LookbookEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

export function LookbookGallery({ entries }: { entries: LookbookEntry[] }) {
  const seasons = useMemo(() => {
    const unique = Array.from(new Set(entries.map((entry) => entry.season)));
    return ["All", ...unique];
  }, [entries]);

  const [activeSeason, setActiveSeason] = useState("All");
  const [selected, setSelected] = useState<LookbookEntry | null>(null);

  const filtered = useMemo(() => {
    if (activeSeason === "All") return entries;
    return entries.filter((entry) => entry.season === activeSeason);
  }, [entries, activeSeason]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2 px-4 sm:px-6 lg:px-10">
        {seasons.map((season) => (
          <button
            key={season}
            type="button"
            onClick={() => setActiveSeason(season)}
            className={cn(
              "font-button rounded-full border px-5 py-2 text-[11px] uppercase tracking-luxury transition-luxury",
              activeSeason === season
                ? "border-luxury-black bg-luxury-black text-ivory"
                : "border-border text-muted-foreground hover:border-luxury-black hover:text-luxury-black"
            )}
          >
            {season}
          </button>
        ))}
      </div>

      <div
        className="mt-10 grid auto-rows-[160px] grid-cols-2 gap-1 sm:auto-rows-[220px] sm:grid-cols-3 sm:gap-2 lg:auto-rows-[260px] lg:grid-cols-4"
      >
        {filtered.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setSelected(entry)}
            className={cn(
              "group relative overflow-hidden bg-muted",
              entry.orientation === "portrait" ? "row-span-2" : "row-span-1"
            )}
          >
            <Image
              src={entry.image}
              alt={entry.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-luxury duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-luxury-black/0 to-transparent opacity-0 transition-luxury group-hover:opacity-100" />
            <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-ivory/90 opacity-0 shadow-sm transition-luxury group-hover:opacity-100">
              <ZoomIn className="size-3.5 text-luxury-black" />
            </span>
            <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-luxury group-hover:translate-y-0 group-hover:opacity-100">
              <p className="font-button text-[10px] uppercase tracking-luxury text-gold">
                {entry.season}
              </p>
              <p className="font-heading mt-1 text-lg text-ivory">{entry.title}</p>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-sm text-muted-foreground">
          No looks found for this season yet.
        </p>
      )}

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl bg-transparent p-0 shadow-none ring-0 sm:max-w-3xl">
          <DialogTitle className="sr-only">{selected?.title}</DialogTitle>
          {selected && (
            <div className="bg-luxury-black">
              <div className="relative aspect-[3/4] w-full sm:aspect-[4/5]">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  className="object-contain"
                  sizes="90vw"
                />
              </div>
              <div className="px-6 py-5 text-center">
                <span className="font-button text-[10px] uppercase tracking-luxury text-gold">
                  {selected.season}
                </span>
                <p className="font-heading mt-1 text-xl text-ivory">{selected.title}</p>
                {selected.description && (
                  <p className="mt-2 text-sm text-ivory/70">{selected.description}</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
