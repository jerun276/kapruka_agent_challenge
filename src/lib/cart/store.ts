import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, DeliveryInfo } from "@/lib/types";

interface CartState {
  items: CartItem[];
  budget: number | null;
  deliveryInfo: DeliveryInfo | null;
  deliveryDate: string | null;
  giftMessage: string | null;
  addItem: (item: Omit<CartItem, "qty">) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  setBudget: (amount: number | null) => void;
  setDeliveryInfo: (info: DeliveryInfo) => void;
  setDeliveryDate: (date: string) => void;
  setGiftMessage: (message: string) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      budget: null,
      deliveryInfo: null,
      deliveryDate: null,
      giftMessage: null,

      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.productId === item.productId
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === item.productId
                  ? { ...i, qty: i.qty + 1 }
                  : i
              ),
            };
          }
          return { items: [...state.items, { ...item, qty: 1 }] };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),

      updateQty: (productId, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter((i) => i.productId !== productId)
              : state.items.map((i) =>
                  i.productId === productId ? { ...i, qty } : i
                ),
        })),

      setBudget: (amount) => set({ budget: amount }),
      setDeliveryInfo: (info) => set({ deliveryInfo: info }),
      setDeliveryDate: (date) => set({ deliveryDate: date }),
      setGiftMessage: (message) => set({ giftMessage: message }),

      clearCart: () =>
        set({
          items: [],
          budget: null,
          deliveryInfo: null,
          deliveryDate: null,
          giftMessage: null,
        }),

      total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
    }),
    { name: "kapru-cart" }
  )
);
