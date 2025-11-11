import { useCart } from "../context/useCart";
import { CartList } from "./CartList";

type Props = {
  onClose: () => void;
  isOpen: boolean;
};

export const Cart = ({ onClose, isOpen }: Props) => {
  const { cart, total } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      ></div>

      <div
        className={`fixed top-0 right-0 h-full bg-white shadow-lg w-96 max-w-full z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 h-full flex flex-col">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-lg font-bold"
          >
            ✕
          </button>
          <h2 className="text-xl font-bold mb-4">Shopping Cart</h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">Your cart is empty</p>
          ) : (
            <div className="flex-1 overflow-y-auto">
              <CartList />
            </div>
          )}

          {cart.length > 0 && (
            <div className="mt-4 font-semibold text-right border-t border-gray-400 pt-5">
              Total: ${total.toFixed(2)}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
