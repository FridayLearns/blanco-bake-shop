"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { useCart } from "@/lib/cart-store";

interface CartContextType {
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const storeOpen = useCart((s) => s.isOpen);
  const storeOpenCart = useCart((s) => s.openCart);
  const storeCloseCart = useCart((s) => s.closeCart);

  const openCart = useCallback(() => {
    storeOpenCart();
  }, [storeOpenCart]);

  const closeCart = useCallback(() => {
    storeCloseCart();
  }, [storeCloseCart]);

  return (
    <CartContext.Provider value={{ isOpen: storeOpen, openCart, closeCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartUI() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCartUI must be used within CartProvider");
  return ctx;
}
