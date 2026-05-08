"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
const router = useRouter();

const [email, setEmail] = useState("");
const [newPassword, setNewPassword] = useState("");

const handleResetPassword = () => {
const savedUser = JSON.parse(
localStorage.getItem("user")
);

if (!email || !newPassword) {
  alert("Vui lòng nhập đầy đủ thông tin");
  return;
}

if (savedUser?.email === email) {
  const updatedUser = {
    ...savedUser,
    password: newPassword,
  };

  localStorage.setItem(
    "user",
    JSON.stringify(updatedUser)
  );

  alert("Cập nhật mật khẩu thành công!");
  router.push("/login");
} else {
  alert("Không tìm thấy email này");
}


};

return ( <section className="min-h-screen flex items-center justify-center bg-[#FAF8F4] px-4"> <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md">

    <h1 className="text-3xl font-bold mb-8 text-center">
      Quên mật khẩu
    </h1>

    <div className="space-y-5">

      <input
        type="email"
        placeholder="Nhập Email của bạn"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
        className="w-full border p-4 rounded-lg"
      />

      <input
        type="password"
        placeholder="Mật khẩu mới"
        value={newPassword}
        onChange={(e) =>
          setNewPassword(e.target.value)
        }
        className="w-full border p-4 rounded-lg"
      />

      <button
        type="button"
        onClick={handleResetPassword}
        className="w-full bg-black text-white py-4 rounded-lg"
      >
        Đặt lại mật khẩu
      </button>

    </div>

  </div>
</section>

);
}
