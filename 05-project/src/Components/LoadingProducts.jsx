import { useEffect, useState, useId } from "react";

const LoadingProducts = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);
  const [disable, setDisable] = useState(false);
  const id = useId(); // top-level hook

  async function fetchProducts() {
    try {
      setLoading(true);
      const response = await fetch(
        `https://dummyjson.com/products?limit=15&skip=${count * 20}&select=title,price`
      );
      const data = await response.json();

      if (data && data.products && data.products.length) {
        setProducts(prevProducts => [...prevProducts, ...data.products]);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [count]);

  useEffect(() => {
    if (products.length >= 50) setDisable(true);
    else setDisable(false);
  }, [products]);

  if (loading && products.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold text-gray-600">
        Loading products...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-5">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Product List
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((item, index) => (
          <div
            className="bg-white p-5 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1"
            key={`${id}-${item.id}-${index}`}
          >
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              {item.title}
            </h2>
            <p className="text-blue-600 font-bold text-xl">${item.price}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button
          onClick={() => setCount(prev => prev + 1)}
          disabled={disable || loading}
          className={`px-6 py-3 font-semibold rounded-full shadow-lg transition-all
            ${disable || loading
              ? "bg-gray-400 cursor-not-allowed text-gray-700"
              : "bg-blue-600 text-white hover:bg-blue-700"}
          `}
        >
          {disable ? "No More Products" : "Load More"}
        </button>
      </div>

      {loading && products.length > 0 && (
        <div className="text-center mt-5 text-gray-500 animate-pulse">
          Loading more products...
        </div>
      )}
    </div>
  );
};

export default LoadingProducts;
