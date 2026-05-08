"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-[#f9f7f4]">
      {/* Hero */}
      <section className="bg-[#0a0a0a] py-20 px-6 text-center">
        <p className="text-[#c9a84c] tracking-[0.4em] text-xs uppercase mb-4">Liên hệ</p>
        <h1
          className="text-5xl md:text-7xl font-black text-white tracking-tight"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          Contact
        </h1>
        <p className="text-gray-400 mt-4 text-sm tracking-wide max-w-md mx-auto">
          Chúng tôi luôn sẵn sàng lắng nghe bạn. Hãy liên hệ ngay!
        </p>
        <div className="mt-8 w-20 h-[2px] bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto" />
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16">
        {/* Info */}
        <div>
          <h2
            className="text-3xl font-black text-[#0a0a0a] mb-8"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Thông tin liên hệ
          </h2>

          <div className="space-y-8">
            {[
              {
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                ),
                label: "Địa chỉ",
                value: "TP. Hồ Chí Minh, Việt Nam",
              },
              {
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                ),
                label: "Điện thoại",
                value: "0909 123 456",
              },
              {
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                ),
                label: "Email",
                value: "hello@duckie.vn",
              },
              {
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                label: "Giờ làm việc",
                value: "Thứ 2 – Thứ 7: 9:00 – 21:00",
              },
            ].map(({ icon, label, value }) => (
              <div key={label} className="flex gap-4 items-start">
                <div className="w-10 h-10 border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] flex-shrink-0">
                  {icon}
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-gray-400 mb-1">{label}</p>
                  <p className="text-sm text-gray-800">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Social links thật */}
          <div className="mt-12">
            <p className="text-xs tracking-widest uppercase text-gray-400 mb-4">Theo dõi chúng tôi</p>
            <div className="flex gap-3">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/vo.viet.uc.357894/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 hover:border-[#1877F2] hover:text-[#1877F2] transition-all duration-200 text-gray-500 text-xs tracking-widest uppercase group"
              >
                {/* Facebook icon */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/duckie_boiz/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 hover:border-[#E1306C] hover:text-[#E1306C] transition-all duration-200 text-gray-500 text-xs tracking-widest uppercase group"
              >
                {/* Instagram icon */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Form */}
        <div>
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-16 h-16 border-2 border-[#c9a84c] flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-[#0a0a0a] mb-2" style={{ fontFamily: "'Georgia', serif" }}>
                Đã gửi!
              </h3>
              <p className="text-gray-500 text-sm">Chúng tôi sẽ phản hồi trong vòng 24 giờ.</p>
              <button
                onClick={() => setSent(false)}
                className="mt-8 text-xs tracking-widest uppercase border border-[#0a0a0a] px-6 py-3 hover:bg-[#0a0a0a] hover:text-white transition-all duration-300"
              >
                Gửi tin khác
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <h2
                className="text-3xl font-black text-[#0a0a0a] mb-8"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Gửi tin nhắn
              </h2>

              {[
                { name: "name", label: "Họ & Tên", type: "text", placeholder: "Nguyễn Văn A" },
                { name: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                { name: "subject", label: "Tiêu đề", type: "text", placeholder: "Tôi muốn hỏi về..." },
              ].map(({ name, label, type, placeholder }) => (
                <div key={name}>
                  <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                    {label}
                  </label>
                  <input
                    type={type}
                    name={name}
                    required
                    placeholder={placeholder}
                    value={form[name]}
                    onChange={handleChange}
                    className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-[#c9a84c] transition-colors duration-200"
                  />
                </div>
              ))}

              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                  Nội dung
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Nội dung tin nhắn..."
                  value={form.message}
                  onChange={handleChange}
                  className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-[#c9a84c] transition-colors duration-200 resize-none"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="w-full py-4 bg-[#0a0a0a] text-white text-sm tracking-widest uppercase hover:bg-[#c9a84c] hover:text-black transition-all duration-300 font-medium"
              >
                Gửi tin nhắn
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}