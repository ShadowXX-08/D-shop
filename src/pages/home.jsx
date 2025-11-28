export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-blue-50 text-center py-20">
        <h1 className="text-4xl font-bold text-blue-700 mb-4">
          Welcome to E-Shop 🛍️
        </h1>
        <p className="text-gray-600 text-lg mb-6">
          The best place to find your favorite products at the best prices.
        </p>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Shop Now
        </button>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-10 bg-white">
        <h2 className="text-2xl font-semibold mb-8 text-center text-gray-800">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              name: "Iphone 17 Pro",
              price: "$2000",
              img: "https://via.placeholder.com/200",
            },
            {
              name: "Samsung Galaxy Z Fold",
              price: "$1800",
              img: "https://via.placeholder.com/200",
            },
            {
              name: "MacBook Pro",
              price: "$3000",
              img: "https://via.placeholder.com/200",
            },
          ].map((product, index) => (
            <div
              key={index}
              className="border rounded-2xl shadow-md p-4 hover:shadow-lg transition"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full rounded-lg mb-4"
              />
              <h3 className="text-lg font-medium">{product.name}</h3>
              <p className="text-blue-600 font-semibold">{product.price}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
