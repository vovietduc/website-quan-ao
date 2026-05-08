"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { isLoggedIn, user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "New Arrival", href: "/new-arrival" },
    { label: "Best Seller", href: "/best-seller" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0a0a0a]/95 backdrop-blur-md shadow-[0_2px_30px_rgba(0,0,0,0.4)]"
            : "bg-[#0a0a0a]"
        }`}
      >
        {/* Top gold accent line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent" />

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2"
          >
            <span
              className="text-2xl font-black tracking-[0.25em] text-white transition-all duration-300 group-hover:tracking-[0.35em]"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              DUCKIE
            </span>
            <span className="w-2 h-2 rounded-full bg-[#c9a84c] group-hover:scale-150 transition-transform duration-300" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, href }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative px-4 py-2 text-sm font-medium tracking-widest uppercase transition-all duration-300 group ${
                    isActive ? "text-[#c9a84c]" : "text-gray-300 hover:text-white"
                  }`}
                >
                  {label}
                  {/* Underline animation */}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[1px] bg-[#c9a84c] transition-all duration-300 ${
                      isActive ? "w-4/5" : "w-0 group-hover:w-4/5"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            {/* Wishlist */}
            <button className="text-gray-400 hover:text-[#c9a84c] transition-colors duration-200 text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </button>

            {/* Cart */}
            <Link href="/cart" className="relative text-gray-400 hover:text-[#c9a84c] transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#c9a84c] text-black text-[10px] font-bold rounded-full flex items-center justify-center">0</span>
            </Link>

            {/* User */}
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-300 hidden lg:block">
                  {user?.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-xs tracking-widest uppercase border border-[#c9a84c]/50 text-[#c9a84c] px-3 py-1.5 hover:bg-[#c9a84c] hover:text-black transition-all duration-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="text-gray-400 hover:text-[#c9a84c] transition-colors duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </Link>
            )}

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 group"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span className={`block w-6 h-[1.5px] bg-gray-300 transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
              <span className={`block w-4 h-[1.5px] bg-gray-300 transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-[1.5px] bg-gray-300 transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            mobileOpen ? "max-h-96 border-t border-gray-800" : "max-h-0"
          }`}
        >
          <nav className="flex flex-col px-6 py-4 gap-1 bg-[#0a0a0a]">
            {navLinks.map(({ label, href }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 text-sm tracking-widest uppercase border-b border-gray-800/50 transition-colors duration-200 ${
                    isActive ? "text-[#c9a84c]" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            {!isLoggedIn && (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm tracking-widest uppercase text-gray-400 hover:text-white transition-colors duration-200"
              >
                Login
              </Link>
            )}
          </nav>
        </div>

        {/* Bottom gold accent line */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#c9a84c]/30 to-transparent" />
      </header>

      {/* Spacer to push content below fixed navbar */}
      <div className="h-[70px]" />
    </>
  );
}