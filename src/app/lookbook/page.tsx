import type { Metadata } from "next";
import { lookbookEntries } from "@/data/lookbook";
import { LookbookGallery } from "@/components/lookbook/lookbook-gallery";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "Explore the Fancy James Boutique lookbook — editorial photography and seasonal campaigns showcasing modern glamour and curated luxury fashion.",
};

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-[1600px] py-14">
      <div className="mb-12 px-4 text-center sm:px-6 lg:px-10">
        <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
          Editorial
        </span>
        <h1 className="font-heading mt-3 text-4xl sm:text-5xl">Lookbook</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
          A curated visual journal of Fancy James Boutique — seasonal campaigns, styling
          stories, and the modern glamour that defines every collection.
        </p>
      </div>

      <LookbookGallery entries={lookbookEntries} />
    </div>
  );
}
