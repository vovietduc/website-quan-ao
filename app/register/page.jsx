"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
const router = useRouter();

const [fullName, setFullName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleRegister = (e) => {
e.preventDefault();

if (!fullName || !email || !password) {
  alert("Vui lòng nhập đầy đủ thông tin");
  return;
}

const userData = {
  fullName,
  email,
  password,
};

localStorage.setItem(
  "user",
  JSON.stringify(userData)
);

alert("Đăng ký thành công!");
router.push("/login");


};

return ( <section className="min-h-screen flex items-center justify-center bg-[#FAF8F4] px-4"> <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md">

    <h1 className="text-3xl font-bold mb-8 text-center">
      Đăng ký
    </h1>

    <form onSubmit={handleRegister} className="space-y-5">

      <input
        type="text"
        placeholder="Họ và tên"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        className="w-full border p-4 rounded-lg"
      />

      <input
        type="email"
        placeholder="Địa chỉ Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-4 rounded-lg"
      />

      <input
        type="password"
        placeholder="Mật khẩu"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-4 rounded-lg"
      />

      <button
        type="submit"
        className="w-full bg-black text-white py-4 rounded-lg"
      >
        Tạo tài khoản
      </button>

    </form>

    <p className="text-center mt-6">
      Đã có tài khoản?{" "}
      <Link
        href="/login"
        className="text-blue-600 font-medium"
      >
        Đăng nhập
      </Link>
    </p>

  </div>
</section>

);
}
