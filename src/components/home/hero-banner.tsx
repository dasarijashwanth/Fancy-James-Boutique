"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { heroImages } from "@/lib/images";

export function HeroBanner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % heroImages.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex h-[92vh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-luxury-black">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={heroImages[index]}
            alt="Fancy James Boutique campaign"
            fill
            priority={index === 0}
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/70 via-luxury-black/20 to-luxury-black/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center px-6 text-center text-ivory">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-button mb-5 text-[11px] uppercase tracking-luxury text-gold"
        >
          Boca Raton, Florida
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.9 }}
          className="font-heading text-balance-luxury max-w-3xl text-4xl leading-tight sm:text-6xl lg:text-7xl"
        >
          Luxury Fashion. Modern Glamour.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9 }}
          className="mt-6 max-w-xl text-base text-ivory/85 sm:text-lg"
        >
          Discover curated collections designed for confident, stylish women.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.9 }}
          className="mt-9 flex flex-col gap-4 sm:flex-row"
        >
          <Button
            size="lg"
            render={<Link href="/collections/new-arrivals" />}
            className="font-button h-13 rounded-none bg-ivory px-8 py-3.5 text-xs uppercase tracking-luxury text-luxury-black hover:bg-gold"
          >
            Shop New Arrivals
          </Button>
          <Button
            size="lg"
            variant="outline"
            render={<Link href="/collections" />}
            className="font-button h-13 rounded-none border-ivory px-8 py-3.5 text-xs uppercase tracking-luxury text-ivory hover:bg-ivory hover:text-luxury-black"
          >
            Explore Collections
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {heroImages.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === index ? "w-8 bg-gold" : "w-4 bg-ivory/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
