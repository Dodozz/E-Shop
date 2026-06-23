"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products } from "@/lib/mock-data";
import type { CartItem, CartLine } from "@/types/order";
import type { Product } from "@/types/product";

const CART_STORAGE_KEY = "eshop.cart.v1";

type CartContextValue = {
  items: CartItem[];
  lines: CartLine[];
  itemCount: number;
  subtotalCents: number;
  isHydrated: boolean;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

export const CartContext = createContext<CartContextValue | undefined>(undefined);

function readInitialCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  const rawValue = window.localStorage.getItem(CART_STORAGE_KEY);

  if (!rawValue) {
    return [];
  }

  try {
    const parsedValue = JSON.parse(rawValue);
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch {
    return [];
  }
}

function clampQuantity(quantity: number, product: Product) {
  return Math.max(1, Math.min(Math.trunc(quantity), product.stock));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let isMounted = true;

    queueMicrotask(() => {
      if (!isMounted) {
        return;
      }

      setItems(readInitialCart());
      setIsHydrated(true);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [isHydrated, items]);

  const addItem = useCallback((product: Product, quantity = 1) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.productId === product.id);
      const quantityToAdd = clampQuantity(quantity, product);

      if (!existingItem) {
        return [...currentItems, { productId: product.id, quantity: quantityToAdd }];
      }

      return currentItems.map((item) =>
        item.productId === product.id
          ? {
              ...item,
              quantity: clampQuantity(item.quantity + quantityToAdd, product),
            }
          : item,
      );
    });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setItems((currentItems) =>
      currentItems.flatMap((item) => {
        if (item.productId !== productId) {
          return [item];
        }

        const product = products.find((candidate) => candidate.id === productId);

        if (!product || quantity <= 0) {
          return [];
        }

        return [{ ...item, quantity: clampQuantity(quantity, product) }];
      }),
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.productId !== productId),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const lines = useMemo<CartLine[]>(
    () =>
      items.flatMap((item) => {
        const product = products.find((candidate) => candidate.id === item.productId);

        if (!product) {
          return [];
        }

        return [
          {
            product,
            quantity: item.quantity,
            subtotalCents: product.priceCents * item.quantity,
          },
        ];
      }),
    [items],
  );

  const subtotalCents = useMemo(
    () => lines.reduce((total, line) => total + line.subtotalCents, 0),
    [lines],
  );

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      lines,
      itemCount,
      subtotalCents,
      isHydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      lines,
      itemCount,
      subtotalCents,
      isHydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
