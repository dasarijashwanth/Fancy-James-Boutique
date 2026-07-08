"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid2x2, Heart, ShoppingBag, User } from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { cn } from "@/lib/utils";

const ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Shop", href: "/shop", icon: Grid2x2 },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "Bag", href: "/cart", icon: ShoppingBag },
  { label: "Account", href: "/account", icon: User },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const [hydrated, setHydrated] = useState(false);
  const itemCount = useCartStore((s) => s.itemCount());
  const wishlistCount = useWishlistStore((s) => s.productIds.length);

  useEffect(() => setHydrated(true), []);

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border bg-background/95 backdrop-blur-md md:hidden">
      {ITEMS.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        const badge =
          item.href === "/cart" ? itemCount : item.href === "/wishlist" ? wishlistCount : 0;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] uppercase tracking-wide",
              active ? "text-gold" : "text-muted-foreground"
            )}
          >
            <Icon className="size-5" strokeWidth={active ? 2 : 1.5} />
            {item.label}
            {hydrated && badge > 0 && (
              <span className="absolute right-1/4 top-1 flex size-3.5 items-center justify-center rounded-full bg-gold text-[8px] text-luxury-black">
                {badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
