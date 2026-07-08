import { MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const HOURS = [
  { day: "Monday – Saturday", time: "10:00 AM – 7:00 PM" },
  { day: "Sunday", time: "12:00 PM – 5:00 PM" },
];

export function StoreLocationSection() {
  return (
    <div className="grid grid-cols-1 overflow-hidden lg:grid-cols-2">
      <div className="relative min-h-80 w-full lg:min-h-full">
        <iframe
          title="Fancy James Boutique location"
          src="https://www.google.com/maps?q=111+E+Palmetto+Park+Rd,+Boca+Raton,+FL+33432&output=embed"
          className="size-full min-h-80 border-0 grayscale"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="flex flex-col justify-center gap-6 bg-ivory px-6 py-14 sm:px-14">
        <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
          Visit Us
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl">The Boutique Experience</h2>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Step into Fancy James Boutique in the heart of downtown Boca Raton, where our styling
          team curates a personalized shopping experience amid rich textures, gold accents, and
          the finest designer collections in South Florida.
        </p>
        <div className="flex flex-col gap-4 text-sm">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
            <span>111 E Palmetto Park Rd, Boca Raton, FL 33432</span>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
            <a href="tel:+15617178936" className="hover:text-gold">(561) 717-8936</a>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
            <div className="flex flex-col gap-1">
              {HOURS.map((h) => (
                <span key={h.day}>
                  {h.day}: {h.time}
                </span>
              ))}
            </div>
          </div>
        </div>
        <Button
          size="lg"
          render={<a href="https://maps.google.com/?q=111+E+Palmetto+Park+Rd,+Boca+Raton,+FL+33432" target="_blank" rel="noreferrer" />}
          className="font-button mt-2 h-12 w-fit rounded-none bg-luxury-black px-8 text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
        >
          Get Directions
        </Button>
      </div>
    </div>
  );
}
