import { useState } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/cart-context";

export default function Products() {
  const [search, setSearch] = useState("");
  const { addToCart } = useContext(CartContext);

  const products = [
    {
      id: 1,
      name: "iPhone 17 Pro",
      price: "$2000",
      description: "256GB, Silver",
      img: "https://via.placeholder.com/200",
    },
    {
      id: 2,
      name: "MacBook Air M3",
      price: "$1500",
      description: "13-inch, 512GB",
      img: "https://via.placeholder.com/200",
    },
    {
      id: 3,
      name: "Samsung Galaxy Z Flip",
      price: "$1400",
      description: "Purple Edition",
      img: "https://via.placeholder.com/200",
    },
    {
      id: 4,
      name: "Sony WH-1000XM5",
      price: "$350",
      description: "Noise Cancelling Headphones",
      img: "https://via.placeholder.com/200",
    },
    {
      id: 5,
      name: "Apple Watch Series 10",
      price: "$700",
      description: "GPS + Cellular",
      img: "https://via.placeholder.com/200",
    },
  ];

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <section className="p-10 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Products
        </h1>

        {/* Search bar */}
        <div className="flex justify-center mb-8">
          <input
            type="text"
            placeholder="Search products..."
            className="border border-gray-300 rounded-lg p-3 w-80 focus:ring-2 focus:ring-blue-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filtered.length > 0 ? (
            filtered.map((product) => (
              <div
                key={product.id}
                className="bg-white border rounded-2xl shadow-md p-4 hover:shadow-lg transition"
              >
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full rounded-lg mb-4"
                />
                <h3 className="text-lg font-semibold">{product.name}</h3>
                <p className="text-gray-600">{product.description}</p>
                <p className="text-blue-600 font-bold mt-2">{product.price}</p>
                <div className="">
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-4 mr-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Add to Cart
                  </button>

                  <Link
                    to={`/products/${product.id}`}
                    className="bg-green-600 text-white px-4 py-2.5 rounded-lg hover:bg-green-700 transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-3">
              No products found.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
