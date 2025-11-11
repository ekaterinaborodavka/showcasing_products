import { Header } from "./components/Header";
import { ProductList } from "./components/ProductList";
import { CartProvider } from "./context/CartProvider";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50 flex flex-col gap-8">
        <Header />
        <main className="p-6 mt-20">
          <ProductList />
        </main>
      </div>
    </CartProvider>
  );
}
