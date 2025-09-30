import React from "react";
const products = [
  {
    id: 1,
    name: "Stylish Sunglasses",
    price: "$49.99",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    description: "Protect your eyes in style with UV 400 lenses.",
  },
  {
    id: 2,
    name: "Leather Wallet",
    price: "$79.99",
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    description: "Premium full-grain leather wallet with RFID protection.",
  },
  {
    id: 3,
    name: "Running Shoes",
    price: "$99.99",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
    description: "Lightweight and breathable shoes for daily runs.",
  },
  {
    id: 4,
    name: "Smart Watch",
    price: "$199.99",
    image:
      "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=400&q=80",
    description: "Stay connected and track your health metrics.",
  },
];

export default function MarketplaceSection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header Part */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
            Discover Our Marketplace
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore a curated collection of premium products handpicked for you.
            From accessories to tech gadgets, find exactly what you’re looking
            for — all in one place. Shop with confidence and joy.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <div className="overflow-hidden rounded-t-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover transform hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-800">
                  {product.name}
                </h3>
                <p className="text-gray-500 mt-2 flex-grow">{product.description}</p>
                <div className="mt-4">
                  <span className="text-lg font-bold text-indigo-600">
                    {product.price}
                  </span>
                  <button
                    className="ml-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
