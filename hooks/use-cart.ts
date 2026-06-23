"use client";

import { useContext } from "react";
import { CartContext } from "@/components/cart/cart-provider";

export function useCart() {
  const value = useContext(CartContext);

  if (!value) {
    throw new Error("useCart must be used inside CartProvider.");
  }

  return value;
}
