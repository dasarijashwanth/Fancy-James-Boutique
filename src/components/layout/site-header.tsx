"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SearchDialog } from "@/components/layout/search-dialog";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useCartStore } from "@/lib/store/cart-store";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { categories } from "@/data/categories";
import { collections } from "@/data/collections";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections", mega: true },
  { label: "Lookbook", href: "/lookbook" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const itemCount = useCartStore((s) => s.itemCount());
  const openCart = useCartStore((s) => s.open);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);

  useEffect(() => {
    setHydrated(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      <AnnouncementBar />
      <div
        className={cn(
          "w-full border-b transition-luxury",
          scrolled
            ? "border-border bg-background/95 backdrop-blur-md"
            : "border-transparent bg-background"
        )}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <button
            type="button"
            className="flex items-center lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-6" />
          </button>

          <Link href="/" className="flex flex-col items-center lg:items-start">
            <span className="font-heading text-xl tracking-luxury sm:text-2xl">FANCY JAMES</span>
            <span className="hidden font-button text-[9px] uppercase tracking-luxury text-muted-foreground sm:block">
              Boutique
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <div key={link.href} onMouseEnter={() => setMegaOpen(!!link.mega)}>
                <Link
                  href={link.href}
                  className="font-button flex items-center gap-1 text-[11px] font-medium uppercase tracking-luxury text-foreground transition-colors hover:text-gold"
                >
                  {link.label}
                  {link.mega && <ChevronDown className="size-3" />}
                </Link>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-4 sm:gap-5">
            <button aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search className="size-[19px]" />
            </button>
            <Link href="/account" aria-label="Account" className="hidden sm:block">
              <User className="size-[19px]" />
            </Link>
            <Link href="/wishlist" aria-label="Wishlist" className="relative hidden sm:block">
              <Heart className="size-[19px]" />
              {hydrated && wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-gold text-[9px] text-luxury-black">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button aria-label="Cart" onClick={openCart} className="relative">
              <ShoppingBag className="size-[19px]" />
              {hydrated && itemCount > 0 && (
                <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-gold text-[9px] text-luxury-black">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <div
          className={cn(
            "absolute inset-x-0 top-full hidden border-t border-border bg-background shadow-xl transition-all duration-300 lg:block",
            megaOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          )}
          onMouseEnter={() => setMegaOpen(true)}
        >
          <div className="mx-auto grid max-w-[1600px] grid-cols-4 gap-10 px-10 py-10">
            <div>
              <p className="font-button mb-4 text-[11px] uppercase tracking-luxury text-muted-foreground">
                Shop by Category
              </p>
              <ul className="flex flex-col gap-2.5">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/shop?category=${c.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="font-heading text-sm hover:text-gold"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-button mb-4 text-[11px] uppercase tracking-luxury text-muted-foreground">
                Collections
              </p>
              <ul className="flex flex-col gap-2.5">
                {collections.slice(0, 8).map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/collections/${c.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="font-heading text-sm hover:text-gold"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2">
              <Link
                href="/collections/seasonal-2026"
                onClick={() => setMegaOpen(false)}
                className="group relative block h-full min-h-52 overflow-hidden"
              >
                <Image
                  src={collections.find((c) => c.slug === "seasonal-2026")?.image ?? ""}
                  alt="Summer 2026 Collection"
                  fill
                  sizes="(max-width: 1024px) 0px, 40vw"
                  className="object-cover transition-luxury group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-luxury-black/25" />
                <div className="absolute bottom-6 left-6 text-ivory">
                  <p className="font-button text-[11px] uppercase tracking-luxury">Seasonal Edit</p>
                  <p className="font-heading text-2xl">Summer 2026 Collection</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <CartDrawer />

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-full gap-0 p-0 sm:max-w-sm">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <div className="flex items-center justify-between border-b border-border px-5 py-5">
            <span className="font-heading text-lg tracking-luxury">FANCY JAMES</span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-5 py-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-heading border-b border-border py-3.5 text-base"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/account"
              onClick={() => setMobileOpen(false)}
              className="font-heading border-b border-border py-3.5 text-base"
            >
              My Account
            </Link>
            <Link
              href="/wishlist"
              onClick={() => setMobileOpen(false)}
              className="font-heading border-b border-border py-3.5 text-base"
            >
              Wishlist
            </Link>
            <Link
              href="/faq"
              onClick={() => setMobileOpen(false)}
              className="font-heading border-b border-border py-3.5 text-base"
            >
              FAQ
            </Link>
          </nav>
          <div className="mt-auto px-5 pb-8 text-xs text-muted-foreground">
            <p>111 E Palmetto Park Rd, Boca Raton, FL 33432</p>
            <p className="mt-1">(561) 717-8936</p>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
