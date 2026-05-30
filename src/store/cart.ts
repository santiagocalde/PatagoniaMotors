import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Car } from "@/data/cars";

export interface CartItem {
  car: Car;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  add: (car: Car) => void;
  remove: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      add: (car) => {
        const existing = get().items.find((i) => i.car.id === car.id);
        if (existing) {
          if (existing.quantity >= car.stock) return;
          set({
            items: get().items.map((i) =>
              i.car.id === car.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          });
        } else {
          set({ items: [...get().items, { car, quantity: 1 }] });
        }
        set({ isOpen: true });
      },
      remove: (id) => set({ items: get().items.filter((i) => i.car.id !== id) }),
      updateQty: (id, qty) => {
        if (qty <= 0) {
          get().remove(id);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.car.id === id ? { ...i, quantity: Math.min(qty, i.car.stock) } : i
          ),
        });
      },
      clear: () => set({ items: [] }),
      setOpen: (open) => set({ isOpen: open }),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: () => get().items.reduce((sum, i) => sum + i.car.price * i.quantity, 0),
    }),
    { name: "patagonia-cart", partialize: (s) => ({ items: s.items }) }
  )
);

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
