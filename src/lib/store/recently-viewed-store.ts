"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type RecentlyViewedState = {
  productIds: string[];
  add: (productId: string) => void;
};

const MAX_ITEMS = 8;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      productIds: [],
      add: (productId) => {
        set((s) => ({
          productIds: [productId, ...s.productIds.filter((id) => id !== productId)].slice(
            0,
            MAX_ITEMS
          ),
        }));
      },
    }),
    { name: "fancy-james-recently-viewed" }
  )
);
