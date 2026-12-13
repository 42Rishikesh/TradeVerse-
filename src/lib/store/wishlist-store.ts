/* ============================================
   TradeVerse — Wishlist Store
   ============================================ */

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WishlistItem {
  id: string;
  slug: string;
  title: string;
  priceMin: number;
  priceMax: number;
  moqUnit: string;
  image?: string;
  companyName: string;
}

interface WishlistState {
  items: WishlistItem[];
  toggleItem: (item: WishlistItem) => void;
  removeItem: (id: string) => void;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggleItem: (item) => {
        const exists = get().items.some((entry) => entry.id === item.id);
        set({
          items: exists
            ? get().items.filter((entry) => entry.id !== item.id)
            : [item, ...get().items],
        });
      },
      removeItem: (id) =>
        set({ items: get().items.filter((entry) => entry.id !== id) }),
      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: "tradeverse-wishlist",
      skipHydration: true,
    }
  )
);
