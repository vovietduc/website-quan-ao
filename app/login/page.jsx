"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
const router = useRouter();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = () => {
const savedUser = JSON.parse(
localStorage.getItem("user")
);

if (!email || !password) {
  alert("Vui lòng nhập đầy đủ thông tin");
  return;
}

if (
  savedUser?.email === email &&
  savedUser?.password === password
) {
  alert("Đăng nhập thành công!");
  router.push("/");
} else {
  alert("Email hoặc mật khẩu không đúng");
}


};

return ( <section className="min-h-screen flex items-center justify-center bg-[#FAF8F4] px-4"> <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md">

    <h1 className="text-3xl font-bold mb-8 text-center">
      Đăng nhập
    </h1>

    <form className="space-y-5">

      <input
        type="email"
        placeholder="Địa chỉ Email"
        className="w-full border p-4 rounded-lg"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Mật khẩu"
        className="w-full border p-4 rounded-lg"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        type="button"
        onClick={handleLogin}
        className="w-full bg-black text-white py-4 rounded-lg"
      >
        Đăng nhập
      </button>

      <Link
        href="/forgot-password"
        className="text-center block text-sm hover:underline"
      >
        Quên mật khẩu?
      </Link>

      <p className="text-center text-sm">
        Chưa có tài khoản?{" "}
        <Link
          href="/register"
          className="text-blue-600 font-medium"
        >
          Đăng ký ngay
        </Link>
      </p>

    </form>

  </div>
</section>


);
}
