import { ProductsType } from "@/data/data";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandStorage } from "./mmkv";

type CartStoreType = {
  cart: (ProductsType & { quantity: number })[];
  itemsCount: number;
  addToCart: (product: ProductsType) => void;
  removeFromCart: (product: ProductsType) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartStoreType>()(
  persist(
    (set) => ({
      cart: [],
      itemsCount: 0,
      addToCart: (product) =>
        set((state) => {
          state.itemsCount++;
          const existingItem = state.cart.find(
            (item) => item.id === product.id,
          );
          if (existingItem) {
            return {
              cart: state.cart.map((item) => {
                if (item.id === product.id) {
                  return {
                    ...item,
                    quantity: item.quantity + 1,
                  };
                }
                return item;
              }),
            };
          } else {
            return {
              cart: [...state.cart, { ...product, quantity: 1 }],
            };
          }
        }),
      removeFromCart: (product) => {
        set((state) => {
          return {
            cart: state.cart
              .map((item) => {
                if (item.id === product.id) {
                  state.itemsCount--;
                  return {
                    ...item,
                    quantity: item.quantity - 1,
                  };
                }
                return item;
              })
              .filter((item) => item.quantity > 0),
          };
        });
      },
      clearCart: () => {
        set(() => {
          return {
            cart: [],
            itemsCount: 0,
          };
        });
      },
    }),
    {
      name: "cart-store",
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
