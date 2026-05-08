"use client";
import { useEffect, useState, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import confetti from "canvas-confetti";

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const routerRef = useRef(router);
  const orderId = searchParams.get("orderId");
  const total = searchParams.get("total");
  const method = searchParams.get("method");
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    routerRef.current = router;
  }, [router]);

  useEffect(() => {
    // Confetti
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const confettiInterval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(confettiInterval);
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    // ✅ FIX: dùng ref để tránh gọi router trong render
    let count = 5;
    const timer = setInterval(() => {
      count -= 1;
      setCountdown(count);
      if (count <= 0) {
        clearInterval(timer);
        routerRef.current.push("/");
      }
    }, 1000);

    return () => {
      clearInterval(confettiInterval);
      clearInterval(timer);
    };
  }, []);

  const getPaymentInfo = () => {
    if (method === "COD") return {
      icon: "💰",
      title: "Thanh toán khi nhận hàng (COD)",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      message: "Nhân viên sẽ giao hàng và thu tiền tại địa chỉ của bạn",
    };
    if (method === "BANKING") return {
      icon: "🏦",
      title: "Thanh toán chuyển khoản",
      color: "text-green-600",
      bgColor: "bg-green-50",
      message: "Chúng tôi đã nhận được thanh toán của bạn. Đơn hàng sẽ được xử lý ngay!",
    };
    return {
      icon: "✅",
      title: "Đặt hàng thành công",
      color: "text-green-600",
      bgColor: "bg-green-50",
      message: "Cảm ơn bạn đã mua sắm tại Duckie!",
    };
  };

  const paymentInfo = getPaymentInfo();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 py-20">
      <div className="max-w-2xl w-full">
        <div className="animate-bounce mb-8 text-center">
          <div className={`inline-block p-4 ${paymentInfo.bgColor} rounded-full shadow-lg`}>
            <svg className="w-20 h-20 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
          <h1 className="text-4xl font-bold text-green-600 mb-4 animate-pulse">ĐẶT HÀNG THÀNH CÔNG!</h1>
          <div className="mb-4"><span className="text-6xl">{paymentInfo.icon}</span></div>

          <div className="my-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-600 mb-2">Mã đơn hàng của bạn:</p>
            <p className="text-2xl font-mono font-bold text-gray-800 tracking-wider">{orderId}</p>
          </div>

          <div className={`${paymentInfo.bgColor} rounded-lg p-4 mb-6`}>
            <p className={`font-semibold ${paymentInfo.color} mb-1`}>{paymentInfo.title}</p>
            <p className="text-sm text-gray-600">{paymentInfo.message}</p>
            {total && (
              <p className="text-lg font-bold text-gray-800 mt-2">
                Số tiền: <span className="text-red-600">{parseInt(total).toLocaleString()}đ</span>
              </p>
            )}
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6 text-left rounded-r-lg">
            <p className="text-yellow-700 text-sm">📞 Chúng tôi sẽ liên hệ xác nhận đơn hàng trong 24h tới</p>
            <p className="text-yellow-700 text-sm mt-2">🚚 Đơn hàng dự kiến giao sau 2-5 ngày làm việc</p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => router.push("/shop")}
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-all font-semibold"
            >
              🛒 TIẾP TỤC MUA SẮM
            </button>
            <button
              onClick={() => router.push("/")}
              className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg hover:border-black hover:text-black transition-all font-semibold"
            >
              🏠 VỀ TRANG CHỦ
            </button>
          </div>

          <p className="text-sm text-gray-400 mt-6">
            Tự động chuyển về trang chủ sau {countdown} giây...
          </p>
        </div>
      </div>
    </div>
  );
}