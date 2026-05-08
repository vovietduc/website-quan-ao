
"use client";
import React from 'react';
import { useCart } from "@/context/CartContext"; 
import Link from "next/link";
import { useRouter } from "next/navigation";
 
export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const router = useRouter();
 
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
 
  // ✅ FIX: Lưu cart vào localStorage trước khi sang checkout
  const handleCheckout = () => {
    localStorage.setItem("duckieCart", JSON.stringify(cart));
    router.push("/checkout");
  };
 
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 min-h-screen text-white bg-black">
      <h1 className="text-4xl font-bold mb-10 uppercase tracking-tighter italic">Your Cart</h1>
 
      {cart.length === 0 ? (
        <div className="text-center py-20 bg-gray-900 rounded-2xl">
          <p className="text-gray-400 mb-6">Giỏ hàng của bạn đang trống.</p>
          <Link href="/shop" className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition">
            Tiếp tục mua sắm
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-12">
      
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="group border-b border-gray-800 pb-6 flex gap-6 items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-36 object-cover rounded-xl bg-gray-100"
                />
 
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-bold text-lg uppercase italic">{item.name}</h3>
                    <button
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="text-gray-500 hover:text-red-500 transition"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">Size: {item.size}</p>
                  
                  <div className="flex justify-between items-end mt-4">
                    <div className="flex items-center border border-gray-700 rounded-lg overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, -1)}
                        className="px-3 py-1 hover:bg-gray-800 border-r border-gray-700"
                      >-</button>
                      <span className="px-4 py-1 text-sm font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, 1)}
                        className="px-3 py-1 hover:bg-gray-800 border-l border-gray-700"
                      >+</button>
                    </div>
                    <p className="font-bold text-xl">{(item.price * item.quantity).toLocaleString()}đ</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
 
          <div className="bg-gray-900 p-8 rounded-3xl h-fit sticky top-24 border border-gray-800">
            <h2 className="text-xl font-bold mb-6 border-b border-gray-800 pb-4 italic">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>{subtotal.toLocaleString()}đ</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span className="text-green-500">Free</span>
              </div>
              <div className="flex justify-between text-2xl font-bold pt-4 border-t border-gray-800">
                <span>Total</span>
                <span className="text-red-500">{subtotal.toLocaleString()}đ</span>
              </div>
            </div>
 
            {/* ✅ FIX: Dùng button + handleCheckout thay vì Link */}
            <button
              onClick={handleCheckout}
              className="block text-center w-full bg-white text-black py-4 rounded-2xl font-bold hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all mb-4"
            >
              PROCEED TO CHECKOUT
            </button>
 
            <button
              onClick={() => {
                localStorage.setItem("duckieCart", JSON.stringify(cart));
                router.push("/checkout?method=BANKING");
              }}
              className="w-full border border-gray-600 py-3 rounded-2xl text-sm hover:bg-gray-800 transition"
            >
              SCAN QR VNPAY / BANKING
            </button>
            
            <p className="text-center text-[10px] text-gray-500 mt-4 italic uppercase tracking-widest">
              Duckie Clothing - Urban Luxury
            </p>
          </div>
        </div>
      )}
    </section>
  );
}