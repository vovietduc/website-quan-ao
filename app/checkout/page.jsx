
"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";  
import { toast } from "react-hot-toast";
 
export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
 
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [cartItems, setCartItems] = useState([]);
  const [showQR, setShowQR] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState("");
 
  useEffect(() => {
    // ✅ Nếu từ nút QR bên cart sang thì tự set BANKING
    const method = searchParams.get("method");
    if (method === "BANKING") {
      setPaymentMethod("BANKING");
    }
 
    const savedAddress = JSON.parse(localStorage.getItem("shippingAddress"));
    if (savedAddress) {
      setFullName(savedAddress.fullName || "");
      setPhone(savedAddress.phone || "");
      setAddress(savedAddress.address || "");
      if (!method) setPaymentMethod(savedAddress.paymentMethod || "COD");
    }
    
    // ✅ FIX: Ưu tiên directOrder → duckieCart
    const directOrder = JSON.parse(localStorage.getItem("directOrder"));
    const savedCart = JSON.parse(localStorage.getItem("duckieCart")) || [];
    const tempOrder = JSON.parse(localStorage.getItem("tempOrder"));
    
    if (directOrder && directOrder.length > 0) {
      setCartItems(directOrder);
      localStorage.removeItem("directOrder");
    } else if (tempOrder && tempOrder.length > 0) {
      setCartItems(tempOrder);
    } else {
      setCartItems(savedCart);
    }
    
    setOrderId("ORD" + Date.now());
  }, []);
 
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;
 
  const handleQRPayment = () => {
    setShowQR(true);
    const orderData = {
      orderId,
      fullName,
      phone,
      address,
      paymentMethod,
      cartItems,
      total,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem("pendingOrder", JSON.stringify(orderData));
  };
 
  const handleQRComplete = () => {
    setIsProcessing(true);
    setTimeout(() => {
      completeOrder();
    }, 1500);
  };
 
  const completeOrder = () => {
    if (!fullName || !phone || !address) {
      toast.error("Vui lòng điền đầy đủ thông tin giao hàng!", {
        duration: 3000,
        position: "top-center",
        style: { background: "red", color: "white" }
      });
      setIsProcessing(false);
      return;
    }
 
    const shippingData = { fullName, phone, address, paymentMethod };
    localStorage.setItem("shippingAddress", JSON.stringify(shippingData));
    
    const orderHistory = JSON.parse(localStorage.getItem("orderHistory") || "[]");
    const newOrder = {
      id: orderId,
      date: new Date().toISOString(),
      items: cartItems,
      total: total,
      shippingInfo: { fullName, phone, address },
      paymentMethod: paymentMethod,
      status: paymentMethod === "COD" ? "pending" : "paid"
    };
    orderHistory.unshift(newOrder);
    localStorage.setItem("orderHistory", JSON.stringify(orderHistory));
    
    localStorage.removeItem("duckieCart");
    localStorage.removeItem("tempOrder");
    localStorage.removeItem("pendingOrder");
    
    router.push(`/order-success?orderId=${orderId}&total=${total}&method=${paymentMethod}`);
  };
 
  const handleConfirmOrder = () => {
    if (!fullName || !phone || !address) {
      toast.error("Vui lòng điền đầy đủ thông tin giao hàng!", {
        duration: 3000,
        position: "top-center",
        style: { background: "red", color: "white" }
      });
      return;
    }
 
    if (paymentMethod === "BANKING") {
      handleQRPayment();
    } else {
      setIsProcessing(true);
      setTimeout(() => {
        completeOrder();
      }, 1000);
    }
  };
 
  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-bold mb-10 uppercase tracking-tighter text-center md:text-left">
        Checkout
      </h1>
      
      <div className="grid lg:grid-cols-2 gap-16">
        <div className="space-y-6">
          <h2 className="text-xl font-bold mb-4 uppercase">Shipping Information</h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full border p-4 rounded-xl focus:border-black outline-none transition"
            />
            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border p-4 rounded-xl focus:border-black outline-none transition"
            />
            <textarea
              placeholder="Shipping Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border p-4 rounded-xl h-32 focus:border-black outline-none transition"
            />
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full border p-4 rounded-xl focus:border-black outline-none transition bg-white"
            >
              <option value="COD">💰 Cash On Delivery (COD)</option>
              <option value="BANKING">🏦 Bank Transfer / QR Payment (VNPAY, MoMo, Banking)</option>
            </select>
          </div>
 
          {showQR && paymentMethod === "BANKING" && (
            <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border-2 border-blue-200">
              <h3 className="text-xl font-bold text-center mb-4">Quét mã QR để thanh toán</h3>
              <div className="flex justify-center mb-4">
                <div className="bg-white p-4 rounded-2xl shadow-lg">
                  <QRCodeSVG 
                    value={`https://payment.duckie.vn/order/${orderId}/${total}`}
                    size={200}
                    level="H"
                    includeMargin={true}
                    bgColor="#ffffff"
                    fgColor="#000000"
                  />
                </div>
              </div>
              <div className="text-center space-y-2">
                <p className="font-bold text-lg text-blue-600">{total.toLocaleString()}đ</p>
                <p className="text-sm text-gray-600">Mã đơn hàng: <span className="font-mono font-bold">{orderId}</span></p>
                <p className="text-xs text-gray-500">Nội dung CK: DUCKIE_{orderId}</p>
                <button
                  onClick={handleQRComplete}
                  disabled={isProcessing}
                  className="mt-4 w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-all"
                >
                  {isProcessing ? "Đang xử lý..." : "✅ Tôi đã thanh toán xong"}
                </button>
              </div>
            </div>
          )}
        </div>
 
        <div className="bg-gray-50 p-8 rounded-3xl h-fit">
          <h2 className="text-xl font-bold mb-6 uppercase border-b pb-4">Your Order</h2>
          
          <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
            {cartItems.length === 0 ? (
              <p className="text-center text-gray-500 py-8">Giỏ hàng trống</p>
            ) : (
              cartItems.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div className="flex gap-4">
                    <img 
                      src={item.images?.[0] || item.image || "/images/product.jpg"} 
                      className="w-12 h-16 object-cover rounded-lg" 
                      alt={item.name} 
                    />
                    <div>
                      <p className="font-bold text-sm">{item.name}</p>
                      <p className="text-xs text-gray-400">
                        Qty: {item.quantity} | Size: {item.selectedSize || item.size}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-sm">{(item.price * item.quantity).toLocaleString()}đ</p>
                </div>
              ))
            )}
          </div>
 
          <div className="border-t pt-4 space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{subtotal.toLocaleString()}đ</span>
            </div>
            <div className="flex justify-between text-gray-600 font-medium">
              <span>Shipping</span>
              <span className="text-green-600 font-bold">FREE</span>
            </div>
            <div className="flex justify-between text-2xl font-bold pt-4 border-t border-gray-200">
              <span>Total</span>
              <span className="text-red-600">{total.toLocaleString()}đ</span>
            </div>
          </div>
          
          <button
            type="button"
            onClick={handleConfirmOrder}
            disabled={isProcessing || cartItems.length === 0}
            className={`w-full py-5 rounded-2xl font-bold mt-8 transition-all uppercase
              ${isProcessing || cartItems.length === 0 
                ? "bg-gray-400 cursor-not-allowed" 
                : "bg-black text-white hover:shadow-lg active:scale-95"
              }`}
          >
            {isProcessing ? "ĐANG XỬ LÝ..." : "CONFIRM & PLACE ORDER"}
          </button>
        </div>
      </div>
    </section>
  );
}