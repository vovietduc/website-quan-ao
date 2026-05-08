"use client";

import React, { useState } from "react";
import productsData from "@/data/products";
import ProductCard from "@/components/common/ProductCard";

export default function ShopPage() {
const [filter, setFilter] = useState("All");
const [sort, setSort] = useState("default");
const [searchTerm, setSearchTerm] = useState("");

const filteredProducts = productsData
.filter((p) => {
const matchCategory =
filter === "All" || p.category === filter;

  const matchSearch =
    p.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  return matchCategory && matchSearch;
})
.sort((a, b) => {
  if (sort === "lowToHigh") return a.price - b.price;
  if (sort === "highToLow") return b.price - a.price;
  return 0;
});


return ( <div className="p-10 bg-black min-h-screen text-white">

  <div className="flex flex-col gap-6 mb-10">

    {/* Thanh tìm kiếm */}
    <input
      type="text"
      placeholder="Tìm kiếm sản phẩm..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full max-w-md px-4 py-3 rounded-lg text-black"
    />

    <div className="flex justify-between items-center">

      {/* Bộ lọc loại sản phẩm */}
      <div className="flex gap-4 flex-wrap">
        {["All", "Tops", "Bottoms", "Accessory", "Tote"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 border rounded-lg ${
              filter === cat
                ? "bg-white text-black"
                : "text-white border-gray-500"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Bộ lọc giá */}
      <select
        onChange={(e) => setSort(e.target.value)}
        className="bg-black text-white border border-gray-500 p-3 rounded-lg"
      >
        <option value="default">
          Sắp xếp: Mặc định
        </option>
        <option value="lowToHigh">
          Giá: Thấp đến Cao
        </option>
        <option value="highToLow">
          Giá: Cao đến Thấp
        </option>
      </select>

    </div>
  </div>

  <div className="grid md:grid-cols-4 gap-8">
    {filteredProducts.map((product) => (
      <ProductCard
        key={product.id}
        {...product}
      />
    ))}
  </div>

</div>
);
}
