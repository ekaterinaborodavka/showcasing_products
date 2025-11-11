import { useCart } from "../context/useCart";

export const CartList = () => {
  const { cart, removeFromCart } = useCart();

  return (
    <ul className="space-y-2">
      {cart.map((item) => {
        const hasDiscount = item.quantity > 5;
        const discountedPrice = hasDiscount ? item.price * 0.9 : item.price;

        return (
          <li
            key={item.id}
            className="flex justify-between items-center border-b border-gray-200 pb-3"
          >
            <div className="pr-4">
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-gray-500">
                Qty: {item.quantity} ×{" "}
                {hasDiscount ? (
                  <>
                    <span className="line-through text-gray-400">
                      ${item.price}
                    </span>{" "}
                    <span className="text-red-500 font-semibold">
                      ${discountedPrice.toFixed(2)}
                    </span>
                  </>
                ) : (
                  <>${item.price}</>
                )}
              </p>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-400 hover:text-red-800 font-semibold"
            >
              ✕
            </button>
          </li>
        );
      })}
    </ul>
  );
};
