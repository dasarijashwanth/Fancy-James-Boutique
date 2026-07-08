"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/types";

export type CartLine = {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  color: string;
  size: string;
  quantity: number;
};

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  couponCode: string | null;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addItem: (product: Product, options: { color: string; size: string; quantity?: number }) => void;
  removeItem: (productId: string, color: string, size: string) => void;
  updateQuantity: (productId: string, color: string, size: string, quantity: number) => void;
  applyCoupon: (code: string) => void;
  removeCoupon: () => void;
  clearCart: () => void;
  subtotal: () => number;
  itemCount: () => number;
};

const lineKey = (productId: string, color: string, size: string) => `${productId}-${color}-${size}`;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      couponCode: null,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      addItem: (product, options) => {
        const quantity = options.quantity ?? 1;
        set((s) => {
          const key = lineKey(product.id, options.color, options.size);
          const existing = s.lines.find(
            (l) => lineKey(l.productId, l.color, l.size) === key
          );
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                lineKey(l.productId, l.color, l.size) === key
                  ? { ...l, quantity: l.quantity + quantity }
                  : l
              ),
              isOpen: true,
            };
          }
          return {
            lines: [
              ...s.lines,
              {
                productId: product.id,
                slug: product.slug,
                name: product.name,
                brand: product.brand,
                image: product.images[0]?.url ?? "",
                price: product.price,
                color: options.color,
                size: options.size,
                quantity,
              },
            ],
            isOpen: true,
          };
        });
      },
      removeItem: (productId, color, size) => {
        set((s) => ({
          lines: s.lines.filter(
            (l) => lineKey(l.productId, l.color, l.size) !== lineKey(productId, color, size)
          ),
        }));
      },
      updateQuantity: (productId, color, size, quantity) => {
        set((s) => ({
          lines: s.lines
            .map((l) =>
              lineKey(l.productId, l.color, l.size) === lineKey(productId, color, size)
                ? { ...l, quantity: Math.max(1, quantity) }
                : l
            )
            .filter((l) => l.quantity > 0),
        }));
      },
      applyCoupon: (code) => set({ couponCode: code.toUpperCase() }),
      removeCoupon: () => set({ couponCode: null }),
      clearCart: () => set({ lines: [], couponCode: null }),
      subtotal: () => get().lines.reduce((sum, l) => sum + l.price * l.quantity, 0),
      itemCount: () => get().lines.reduce((sum, l) => sum + l.quantity, 0),
    }),
    {
      name: "fancy-james-cart",
      partialize: (s) => ({ lines: s.lines, couponCode: s.couponCode }),
    }
  )
);
