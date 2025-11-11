import { useCart } from "../context/useCart";

type Props = {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
};

export const ProductCard = ({
  id,
  title,
  description,
  price,
  image,
}: Props) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col p-4 border border-gray-200 hover:border-teal-950">
      <div className="w-full h-60 mb-4 rounded-lg overflow-hidden flex items-center justify-center bg-gray-50">
        <img src={image} alt={title} className="h-full w-full object-contain" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-500 text-sm flex-1 mb-3">{description}</p>
      <div className="flex justify-between items-center">
        <span className="font-bold text-lg text-stone-800">${price}</span>
        <button
          onClick={() => addToCart({ id, title, description, price, image })}
          className="bg-stone-700 hover:bg-teal-950 text-white px-4 py-2 rounded-lg font-medium transition-transform transform hover:scale-105"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
};
