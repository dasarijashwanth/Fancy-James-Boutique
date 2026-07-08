import Image from "next/image";
import { instagramImages } from "@/lib/images";
import { InstagramIcon } from "@/components/icons/social-icons";

export function InstagramGallery() {
  return (
    <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-2">
      {instagramImages.map((src, i) => (
        <a
          key={i}
          href="#"
          className="group relative aspect-square overflow-hidden"
          aria-label="View on Instagram"
        >
          <Image
            src={src}
            alt="Fancy James Boutique on Instagram"
            fill
            sizes="(max-width: 640px) 33vw, 16vw"
            className="object-cover transition-luxury group-hover:scale-110"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-luxury-black/0 transition-luxury group-hover:bg-luxury-black/40">
            <InstagramIcon className="size-6 text-ivory opacity-0 transition-luxury group-hover:opacity-100" />
          </div>
        </a>
      ))}
    </div>
  );
}
