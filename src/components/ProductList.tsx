import { products } from "../data/products";
import { ProductCard } from "./ProductCard";

export const ProductList = () => {
  return (
    <div
      className="
      grid gap-6 
      grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
      transition-all duration-300"
    >
      {products.map((p) => (
        <ProductCard key={p.id} {...p} />
      ))}
    </div>
  );
};
