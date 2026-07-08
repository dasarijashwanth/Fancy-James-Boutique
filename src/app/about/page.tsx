import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Sparkles, HeartHandshake, Gem, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { aboutImages, lookbookImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn the story behind Fancy James Boutique, Boca Raton's premier destination for luxury women's fashion, curated designer collections, and personalized styling.",
};

const philosophyPillars = [
  {
    icon: Gem,
    title: "Curated, Not Cluttered",
    description:
      "Every piece on our racks is hand-selected for quality, craftsmanship, and enduring style — a tightly edited collection rather than an overwhelming assortment.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Styling",
    description:
      "Our styling team takes time to understand your lifestyle and taste, building looks that feel authentically you, from everyday elegance to statement occasions.",
  },
  {
    icon: Sparkles,
    title: "Fashion-Forward Eye",
    description:
      "We track the runways and the rising designers so you don't have to, bringing fresh silhouettes and directional trends into a wearable, timeless edit.",
  },
];

const galleryImages = [
  { src: aboutImages.interior, alt: "Fancy James Boutique interior styling area" },
  { src: lookbookImages[0], alt: "Curated designer look at Fancy James Boutique" },
  { src: aboutImages.detail, alt: "Detail of a designer accessory at Fancy James Boutique" },
  { src: lookbookImages[4], alt: "Editorial fashion moment at Fancy James Boutique" },
  { src: aboutImages.storefront, alt: "Fancy James Boutique storefront in Boca Raton" },
  { src: lookbookImages[6], alt: "Styled ensemble from Fancy James Boutique" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[60vh] min-h-[420px] w-full items-center justify-center overflow-hidden sm:h-[70vh]">
        <Image
          src={aboutImages.storefront}
          alt="Fancy James Boutique storefront in downtown Boca Raton"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-luxury-black/50" />
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 text-center">
          <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
            Our Story
          </span>
          <h1 className="font-heading text-4xl text-ivory sm:text-5xl lg:text-6xl">
            Where Elegance Meets Individuality
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
            Fancy James Boutique is Boca Raton&rsquo;s destination for curated designer fashion —
            a place where every visit feels like a personal styling appointment.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src={aboutImages.interior}
              alt="Interior of Fancy James Boutique"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-5">
            <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
              The Fancy James Story
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl">
              Born From A Love Of Beautiful Things
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Fancy James Boutique began with a simple belief: that getting dressed should feel
              like an occasion. What started as a passion for discovering exceptional designers
              and emerging labels grew into a boutique built around thoughtful curation, warm
              hospitality, and an unwavering eye for detail.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Nestled in the heart of downtown Boca Raton, our boutique brings together
              contemporary ready-to-wear, statement accessories, and fine finishing touches from
              designers around the world — each piece chosen for the way it makes the woman
              wearing it feel: confident, radiant, and completely herself.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-luxury-black py-20 text-ivory sm:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 text-center sm:px-6 lg:px-10">
          <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
            Our Mission
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl">
            Dressing Women With Confidence, One Story At A Time
          </h2>
          <p className="text-sm leading-relaxed text-ivory/75 sm:text-base">
            Our mission is to make luxury fashion feel personal. We exist to help every woman who
            walks through our doors discover pieces that reflect her own sense of style — through
            genuine service, honest guidance, and a collection curated with care rather than
            volume. Fashion, to us, is a form of self-expression, and we take that responsibility
            seriously with every recommendation we make.
          </p>
        </div>
      </section>

      {/* Owner Introduction */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div className="order-2 flex flex-col gap-5 lg:order-1">
            <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
              Meet The Owner
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl">
              A Personal Passion For Fashion
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Fancy James Boutique is owned and run by a lifelong lover of fashion who believes
              great style is about confidence, not conformity. With a background steeped in
              textiles, trend forecasting, and personal styling, our owner personally curates
              every collection that reaches the sales floor.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              You&rsquo;ll often find her on the shop floor, greeting regulars by name and helping
              first-time visitors find exactly the piece they didn&rsquo;t know they were looking
              for. That hands-on, personal approach remains the heart of the boutique experience
              to this day.
            </p>
          </div>
          <div className="relative order-1 aspect-[4/5] w-full overflow-hidden lg:order-2">
            <Image
              src={aboutImages.owner}
              alt="Owner of Fancy James Boutique"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Boutique Experience */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-16">
            <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
              Visit Us
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl">The Boutique Experience</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Step inside our downtown Boca Raton location and experience shopping the way it was
              meant to feel — unhurried, attentive, and entirely tailored to you.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center gap-3 text-center">
              <MapPin className="size-6 text-gold" />
              <p className="font-button text-xs uppercase tracking-luxury">Our Location</p>
              <p className="text-sm text-muted-foreground">
                111 E Palmetto Park Rd
                <br />
                Boca Raton, FL 33432
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 text-center">
              <Phone className="size-6 text-gold" />
              <p className="font-button text-xs uppercase tracking-luxury">Reach Us</p>
              <a href="tel:+15617178936" className="text-sm text-muted-foreground transition-luxury hover:text-gold">
                (561) 717-8936
              </a>
            </div>
            <div className="flex flex-col items-center gap-3 text-center">
              <Clock className="size-6 text-gold" />
              <p className="font-button text-xs uppercase tracking-luxury">Boutique Hours</p>
              <p className="text-sm text-muted-foreground">
                Mon – Sat: 10AM – 7PM
                <br />
                Sunday: 12PM – 5PM
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 text-center">
              <Sparkles className="size-6 text-gold" />
              <p className="font-button text-xs uppercase tracking-luxury">Private Styling</p>
              <p className="text-sm text-muted-foreground">
                Book a one-on-one styling session with our team, in boutique or by appointment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Shopping Philosophy */}
      <section className="bg-blush/40 py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-16">
            <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
              Our Philosophy
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl">The Art Of Luxury Shopping</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              We believe true luxury lives in the details — in fit, in fabric, in the way a piece
              is presented to you. Here&rsquo;s what guides every collection we bring in.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
            {philosophyPillars.map((pillar) => (
              <div key={pillar.title} className="flex flex-col items-center gap-4 text-center">
                <div className="flex size-14 items-center justify-center border border-gold/40 bg-background">
                  <pillar.icon className="size-6 text-gold" />
                </div>
                <h3 className="font-heading text-xl">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-16">
            <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
              Gallery
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl">Inside Fancy James</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {galleryImages.map((image, index) => (
              <div
                key={image.src + index}
                className={`group relative aspect-[3/4] overflow-hidden ${
                  index === 0 ? "col-span-2 aspect-[16/10] lg:col-span-1 lg:aspect-[3/4]" : ""
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-luxury duration-700 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-luxury-black py-20 text-ivory sm:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-10">
          <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
            Come See Us
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl">
            Experience Fancy James For Yourself
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-ivory/75 sm:text-base">
            Shop our latest arrivals online, or stop by our Boca Raton boutique for a
            personalized styling experience.
          </p>
          <div className="mt-2 flex flex-col gap-4 sm:flex-row">
            <Button
              render={<Link href="/shop" />}
              className="font-button h-12 rounded-none bg-gold px-8 text-xs uppercase tracking-luxury text-luxury-black hover:bg-gold-light"
            >
              Shop Collection
            </Button>
            <Button
              variant="outline"
              render={<Link href="/contact" />}
              className="font-button h-12 rounded-none border-ivory bg-transparent px-8 text-xs uppercase tracking-luxury text-ivory hover:bg-ivory hover:text-luxury-black"
            >
              Visit Boutique
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
