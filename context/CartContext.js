// context/CartContext.js
"use client";
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 1. Tải giỏ hàng từ localStorage và kiểm tra đăng nhập
  useEffect(() => {
    const savedCart = localStorage.getItem("duckieCart");
    if (savedCart) setCart(JSON.parse(savedCart));
    
    // Kiểm tra đăng nhập
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  // 2. Lưu giỏ hàng khi thay đổi
  useEffect(() => {
    localStorage.setItem("duckieCart", JSON.stringify(cart));
  }, [cart]);

  // 3. Hàm thêm vào giỏ hàng
  const addToCart = (product, quantity, size) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === size 
          ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity, size }];
    });
  };

  // 4. Hàm cập nhật số lượng
  const updateQuantity = (id, size, newQuantity) => {
    if (newQuantity < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.size === size ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // 5. Hàm xóa sản phẩm
  const removeFromCart = (id, size) => {
    setCart(cart.filter(item => !(item.id === id && item.size === size)));
  };

  // 6. Hàm xóa sạch giỏ hàng
  const clearCart = () => {
    setCart([]);
  };

  // 7. Tính tổng tiền (THÊM MỚI)
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // 8. Hàm MUA NGAY (THÊM MỚI - QUAN TRỌNG)
  const buyNow = (product, quantity, size) => {
    // Kiểm tra đăng nhập
    const token = localStorage.getItem("token");
    const isLoggedIn = !!token;
    
    if (!isLoggedIn) {
      // Lưu thông tin sản phẩm để mua sau khi đăng nhập
      const buyNowItem = { product, quantity, size };
      localStorage.setItem("buyNowItem", JSON.stringify(buyNowItem));
      localStorage.setItem("redirectAfterLogin", "/checkout");
      // Chuyển sang trang đăng nhập
      window.location.href = "/login";
    } else {
      // Đã đăng nhập, tạo đơn hàng trực tiếp
      const directOrder = [{ ...product, quantity, size }];
      localStorage.setItem("directOrder", JSON.stringify(directOrder));
      window.location.href = "/checkout?direct=true";
    }
  };

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        clearCart, 
        getCartTotal,  // THÊM MỚI
        buyNow,        // THÊM MỚI
        isLoggedIn     // THÊM MỚI
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);