import { useState } from "react";
import { useCart } from "../context/useCart";
import { Cart } from "./Cart";

export const Header = () => {
  const { cart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className="flex justify-between items-center py-4 px-6 bg-stone-800 text-white shadow-md fixed w-full">
        <h1 className="text-2xl font-bold">Shop</h1>
        <div className="relative">
          <img
            width="40"
            height="40"
            src="https://img.icons8.com/ios/50/FFFFFF/shopping-cart--v1.png"
            alt="shopping-cart"
            onClick={() => setIsOpen(true)}
          />
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-1 rounded-full">
              {itemCount}
            </span>
          )}
        </div>
      </header>
      {isOpen && <Cart isOpen={isOpen} onClose={() => setIsOpen(false)} />}
    </>
  );
};
