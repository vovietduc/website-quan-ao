"use client";
import React, { useState, use } from "react";
import products from "@/data/products";
import { useCart } from "../../../context/CartContext";

import ReviewsSection from "@/components/home/ReviewsSection";

export default function ProductDetailPage({ params }) {
  const resolvedParams = use(params);
  const product = products.find(
    (p) => p.id === parseInt(resolvedParams.id)
  );
  const { addToCart } = useCart();

  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  if (!product)
    return (
      <div className="text-white p-20">
        Sản phẩm không tồn tại!
      </div>
    );

  const displayImages = product.images || [product.image];

  const handleNext = () => {
    setCurrentImgIndex(
      (prev) => (prev + 1) % displayImages.length
    );
  };

  const handlePrev = () => {
    setCurrentImgIndex(
      (prev) => (prev - 1 + displayImages.length) % displayImages.length
    );
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert("Vui lòng chọn size");
      return;
    }

    const buyNowItem = {
      ...product,
      selectedSize,
      quantity,
    };

    localStorage.setItem(
      "buyNow",
      JSON.stringify(buyNowItem)
    );

    window.location.href = "/checkout";
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="flex-1 relative group">
          <img
            src={displayImages[currentImgIndex]}
            className="w-full h-[600px] object-cover rounded-xl transition-all duration-500"
          />

          {displayImages.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 p-3 rounded-full hover:bg-white/40"
              >
                ❮
              </button>

              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 p-3 rounded-full hover:bg-white/40"
              >
                ❯
              </button>
            </>
          )}
        </div>

        <div className="flex-1 space-y-6">
          <h1 className="text-4xl font-bold italic">
            {product.name}
          </h1>

          <p className="text-gray-400">{product.category}</p>

          <p className="text-3xl font-bold text-red-500">
            {product.price?.toLocaleString()}đ
          </p>

          <div>
            <p className="mb-3 uppercase tracking-wider">
              Select Size
            </p>

            <div className="flex gap-3">
              {["S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 border flex items-center justify-center hover:border-white transition-all ${
                    selectedSize === size
                      ? "bg-white text-black"
                      : "border-gray-600"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 uppercase tracking-wider">
              Quantity
            </p>

            <div className="flex items-center border border-gray-600 w-fit">
              <button
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
                className="px-4 py-2 hover:bg-gray-800"
              >
                -
              </button>

              <span className="px-6 py-2 border-x border-gray-600">
                {quantity}
              </span>

              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2 hover:bg-gray-800"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-6">
            <button
              onClick={() => {
                addToCart(product, quantity, selectedSize);
                alert("Đã thêm vào giỏ hàng thành công!");
              }}
              className="bg-white text-black font-bold py-4 rounded-full hover:bg-gray-200 transition-all"
            >
              ADD TO CART
            </button>

            <button
              onClick={handleBuyNow}
              className="border border-white py-4 rounded-full hover:bg-white hover:text-black transition-all"
            >
              BUY IT NOW
            </button>
          </div>
        </div>
      </div>

      <ReviewsSection />
    </div>
  );
}
