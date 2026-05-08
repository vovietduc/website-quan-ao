"use client";

import Link from "next/link";
import Image from "next/image";
import products from "@/data/products";

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`w-3 h-3 ${s <= Math.floor(rating) ? "text-[#c9a84c]" : "text-gray-300"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-gray-500 ml-1">{rating}</span>
    </div>
  );
}

export default function BestSellerPage() {
  const bestSellers = products
    .filter((p) => p.type === "Best Seller")
    .sort((a, b) => b.reviews - a.reviews);

  return (
    <main className="min-h-screen bg-[#f9f7f4]">
      {/* Hero */}
      <section className="bg-[#0a0a0a] py-20 px-6 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, #c9a84c 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
        <p className="text-[#c9a84c] tracking-[0.4em] text-xs uppercase mb-4">
          Yêu thích nhất
        </p>
        <h1
          className="text-5xl md:text-7xl font-black text-white tracking-tight"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          Best Seller
        </h1>
        <p className="text-gray-400 mt-4 text-sm tracking-wide max-w-md mx-auto">
          Được hàng nghìn khách hàng tin chọn — đây là những item không thể thiếu trong tủ đồ.
        </p>
        <div className="mt-8 w-20 h-[2px] bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto" />
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-3 gap-4 text-center">
          {[
            { num: "10K+", label: "Khách hàng" },
            { num: "4.8★", label: "Đánh giá TB" },
            { num: "98%", label: "Hài lòng" },
          ].map(({ num, label }) => (
            <div key={label}>
              <p className="text-2xl font-black text-[#0a0a0a]">{num}</p>
              <p className="text-xs text-gray-400 tracking-widest uppercase mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {bestSellers.map((item, index) => (
            <Link key={item.id} href={`/product/${item.id}`} className="group block">
              <div className="relative aspect-[3/4] bg-[#e8e4df] overflow-hidden mb-4">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Rank badge */}
                <div
                  className={`absolute top-3 left-3 w-8 h-8 flex items-center justify-center text-xs font-black z-10 ${
                    index === 0
                      ? "bg-[#c9a84c] text-black"
                      : index === 1
                      ? "bg-gray-400 text-white"
                      : index === 2
                      ? "bg-amber-700 text-white"
                      : "bg-[#0a0a0a] text-white"
                  }`}
                >
                  #{index + 1}
                </div>
                {/* Reviews count */}
                <div className="absolute top-3 right-3 bg-black/60 text-white text-[10px] px-2 py-1 backdrop-blur-sm z-10">
                  {item.reviews} đánh giá
                </div>
                {/* Sale % */}
                {item.oldPrice && (
                  <div className="absolute bottom-12 left-3 bg-red-600 text-white text-[10px] px-2 py-1 font-bold z-10">
                    -{Math.round((1 - item.price / item.oldPrice) * 100)}%
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-400" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
                  <button className="w-full py-3 bg-[#0a0a0a] text-white text-xs tracking-widest uppercase hover:bg-[#c9a84c] hover:text-black transition-colors duration-200">
                    Thêm vào giỏ
                  </button>
                </div>
              </div>
              <div>
                <StarRating rating={item.rating} />
                <p className="text-xs text-gray-400 tracking-widest uppercase mt-1 mb-1">{item.category}</p>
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
      </section>
    </main>
  );
}