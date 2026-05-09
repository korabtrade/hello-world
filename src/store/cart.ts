"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  productId: string;
  name: string;
  brand: string;
  volume: 5 | 10;
  price: number;
  quantity: number;
  image: string;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  favorites: string[];
  cookiesAccepted: boolean;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (productId: string, volume: number) => void;
  updateQuantity: (productId: string, volume: number, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setCartOpen: (open: boolean) => void;
  toggleFavorite: (productId: string) => void;
  acceptCookies: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      favorites: [],
      cookiesAccepted: false,

      addItem: (item) => {
        const items = get().items;
        const existing = items.find(
          (i) => i.productId === item.productId && i.volume === item.volume
        );
        if (existing) {
          set({
            items: items.map((i) =>
              i.productId === item.productId && i.volume === item.volume
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          });
        } else {
          set({ items: [...items, { ...item, quantity: 1 }] });
        }
      },

      removeItem: (productId, volume) => {
        set({
          items: get().items.filter(
            (i) => !(i.productId === productId && i.volume === volume)
          ),
        });
      },

      updateQuantity: (productId, volume, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, volume);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.productId === productId && i.volume === volume
              ? { ...i, quantity }
              : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      setCartOpen: (open) => set({ isOpen: open }),

      toggleFavorite: (productId) => {
        const favorites = get().favorites;
        if (favorites.includes(productId)) {
          set({ favorites: favorites.filter((id) => id !== productId) });
        } else {
          set({ favorites: [...favorites, productId] });
        }
      },

      acceptCookies: () => set({ cookiesAccepted: true }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    {
      name: "perfume-cart",
      partialize: (state) => ({
        items: state.items,
        favorites: state.favorites,
        cookiesAccepted: state.cookiesAccepted,
      }),
    }
  )
);
