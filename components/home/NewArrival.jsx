"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import products from "@/data/products";

const categories = ["Tất cả", "Tops", "Hoodie", "Bottoms", "Tote", "Accessory"];

export default function NewArrivalPage() {
  const newArrivals = products.filter((p) => p.type === "New Arrival");
  const [activeFilter, setActiveFilter] = useState("Tất cả");

  const filtered =
    activeFilter === "Tất cả"
      ? newArrivals
      : newArrivals.filter((p) => p.category === activeFilter);

  return (
    <main className="min-h-screen bg-[#f9f7f4]">
      {/* Hero */}
      <section className="bg-[#0a0a0a] py-20 px-6 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #c9a84c 0, #c9a84c 1px, transparent 0, transparent 50%)`,
            backgroundSize: "20px 20px",
          }}
        />
        <p className="text-[#c9a84c] tracking-[0.4em] text-xs uppercase mb-4">
          Bộ sưu tập mới
        </p>
        <h1
          className="text-5xl md:text-7xl font-black text-white tracking-tight"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          New Arrival
        </h1>
        <p className="text-gray-400 mt-4 text-sm tracking-wide max-w-md mx-auto">
          Những thiết kế mới nhất vừa cập bến — tươi mới, táo bạo, và chỉ dành cho bạn.
        </p>
        <div className="mt-8 w-20 h-[2px] bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto" />
      </section>

      {/* Filter bar */}
      <section className="border-b border-gray-200 bg-white sticky top-[70px] z-10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-3 overflow-x-auto">
          {categories.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`text-xs tracking-widest uppercase whitespace-nowrap px-4 py-2 border transition-all duration-200 ${
                activeFilter === f
                  ? "bg-[#0a0a0a] text-white border-[#0a0a0a]"
                  : "border-gray-200 text-gray-600 hover:border-[#c9a84c] hover:text-[#c9a84c]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400 text-sm tracking-widest uppercase">
            Không có sản phẩm nào
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {filtered.map((item) => (
              <Link key={item.id} href={`/product/${item.id}`} className="group block">
                {/* Image */}
                <div className="relative aspect-[3/4] bg-[#e8e4df] overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* NEW tag */}
                  <span className="absolute top-3 left-3 text-[10px] tracking-widest uppercase px-2 py-1 bg-[#0a0a0a] text-[#c9a84c] font-bold z-10">
                    NEW
                  </span>
                  {/* Sale % */}
                  {item.oldPrice && (
                    <span className="absolute top-3 right-3 text-[10px] tracking-widest uppercase px-2 py-1 bg-red-600 text-white font-bold z-10">
                      -{Math.round((1 - item.price / item.oldPrice) * 100)}%
                    </span>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-400" />
                  <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
                    <button className="w-full py-3 bg-[#0a0a0a] text-white text-xs tracking-widest uppercase hover:bg-[#c9a84c] hover:text-black transition-colors duration-200">
                      Thêm vào giỏ
                    </button>
                  </div>
                </div>
                {/* Info */}
                <div>
                  <p className="text-xs text-gray-400 tracking-widest uppercase mb-1">{item.category}</p>
                  <h3 className="text-sm font-medium text-gray-900 group-hover:text-[#c9a84c] transition-colors duration-200 mb-1 line-clamp-1">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-gray-900">
                      {item.price.toLocaleString("vi-VN")}₫
                    </p>
                    {item.oldPrice && (
                      <p className="text-xs text-gray-400 line-through">
                        {item.oldPrice.toLocaleString("vi-VN")}₫
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}