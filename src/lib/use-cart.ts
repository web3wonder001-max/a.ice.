"use client";

import { useEffect, useState } from "react";
import type { CartItem } from "@/types";

const CART_KEY = "aice_cart";

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(CART_KEY);
    if (stored) {
      try {
        setItems(JSON.parse(stored));
      } catch {
        setItems([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.productId === item.productId && i.variationId === item.variationId
      );
      if (existing) {
        return prev.map((i) =>
          i.productId === item.productId && i.variationId === item.variationId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, item];
    });
  };

  const updateQuantity = (productId: string, variationId: string | undefined, quantity: number) => {
    if (quantity < 1) {
      removeItem(productId, variationId);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.productId === productId && i.variationId === variationId
          ? { ...i, quantity }
          : i
      )
    );
  };

  const removeItem = (productId: string, variationId: string | undefined) => {
    setItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.variationId === variationId))
    );
  };

  const clear = () => setItems([]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return { items, addItem, updateQuantity, removeItem, clear, total };
}
