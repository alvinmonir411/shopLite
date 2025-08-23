import React from "react";
import Image from "next/image";
import Link from "next/link";

async function getProducts() {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL || ""}/api/products`);
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
  } catch (error) {
    console.error("❌ Failed to fetch products:", error);
    return [];
  }
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="py-10 container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product._id}
          className="bg-white  border rounded-md shadow hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col"
        >
          <div className="relative w-full h-52">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover rounded-t-lg"
            />
            {product.stock === "Out of Stock" && (
              <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded">
                Out of Stock
              </span>
            )}
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-gray-500 mt-1 text-sm">{product.category}</p>
              <p className="text-gray-700 mt-2 line-clamp-2 text-sm">
                {product.description}
              </p>
              <p className="mt-2 font-semibold  text-blue-600 text-lg">
                ${product.price}
              </p>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>
                    {i < Math.round(product.rating) ? "★" : "☆"}
                  </span>
                ))}
                <span className="text-gray-500 text-sm ml-1">
                  ({product.reviews})
                </span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                Add to Cart
              </button>
              <Link
                href={`/products/${product.name}`}
                className="flex-1 bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300 transition text-center"
              >
                View Details
              </Link>
            </div>

            <div className="mt-3 flex flex-wrap gap-1">
              {product.features?.map((feature, i) => (
                <span
                  key={i}
                  className="bg-gray-100 text-gray-600 px-2 py-1 text-xs rounded"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
