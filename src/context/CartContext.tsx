import { createContext } from "react";
import { type Product } from "../types";

export type CartItem = Product & { quantity: number };

export type CartContextType = {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  total: number;
};

export const CartContext = createContext<CartContextType | null>(null);
