import { type ReactNode, useMemo, useState } from "react";
import {
  CartContext,
  type CartContextType,
  type CartItem,
} from "./CartContext";
import { type Product } from "../types";

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const total = useMemo(() => {
    return cart.reduce((sum, item) => {
      const discount = item.quantity > 5 ? 0.9 : 1;
      return sum + item.price * item.quantity * discount;
    }, 0);
  }, [cart]);

  const value: CartContextType = { cart, addToCart, removeFromCart, total };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
