import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/cart-context";

export default function ProductsDetail() {
  const { id } = useParams();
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

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="text-center mt-10 text-red-600 text-xl font-semibold">
        Product not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-10 flex flex-col items-center">
      <img
        src={product.img}
        alt={product.name}
        className="w-80 rounded-xl shadow-lg mb-6"
      />
      <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
      <p className="text-gray-600 mb-4">{product.description}</p>
      <p className="text-blue-600 font-bold text-xl mb-6">{product.price}</p>

      <div className="flex gap-4">
        <button
          onClick={() => addToCart(product)}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>

        <Link
          to="/products"
          className="bg-gray-300 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-400 transition"
        >
          Back to Products
        </Link>
      </div>
    </div>
  );
}
