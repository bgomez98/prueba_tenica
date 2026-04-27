import { create } from "zustand";
import type { CartItem } from "../types";
import { persist } from "zustand/middleware";

interface CartState {
  items: CartItem[];
  addItem: (product: Omit<CartItem, 'quantity'>) => void;
  removeItem: (productUuid: string) => void;
  updateQuantity: (productUuid: string, quantity: number) => void;
  clearCart: () => void;
  total: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) => {
        const existingItem = get().items.find(item => item.productUuid === product.productUuid);
        if (existingItem) {
          set({
            items: get().items.map(item =>
              item.productUuid === product.productUuid
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          });
        } else {
          set({ items: [...get().items, { ...product, quantity: 1 }] });
        }
      },
      removeItem: (productUuid) => {
        set({ items: get().items.filter(item => item.productUuid !== productUuid) });
      },
      updateQuantity: (productUuid, quantity) => {
        if (quantity <= 0) return get().removeItem(productUuid);
        set({
          items: get().items.map(item =>
            item.productUuid === productUuid
              ? { ...item, quantity }
              : item
          )
        });
      },
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      itemCount: () => get().items.reduce((count, item) => count + item.quantity, 0),
    }),
    {
      name: "cart-storage",
    }
  )
);