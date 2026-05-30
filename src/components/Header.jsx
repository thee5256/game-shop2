import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import logo from "../../imge/Logo-game-store.png";
import thaiflag from "../../imge/Thaiflag.jpg";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ปิดเมนูมือถือเมื่อเปลี่ยนหน้า
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-cyan-500/10 bg-[#020617]/75 backdrop-blur-2xl shadow-[0_8px_40px_rgba(0,255,255,0.08)]"
          : "bg-transparent"
      }`}
    >
      {/* Glow Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute -top-24 left-1/2 h-40 w-[500px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl transition-all duration-700 ${
            scrolled ? "opacity-100" : "opacity-40"
          }`}
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* LOGO */}
        <Link
          to="/"
          className="group flex flex-shrink-0 items-center gap-3"
        >
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 rounded-2xl bg-cyan-400/20 blur-xl transition-all duration-500 group-hover:scale-125 group-hover:bg-cyan-400/30" />

            {/* Box */}
            <div className="relative rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 p-2 backdrop-blur-xl transition-all duration-500 group-hover:scale-105 group-hover:border-cyan-300/60">
              <img
                src={logo}
                alt="Logo"
                className="h-12 w-12 rounded-xl object-cover"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-400 bg-clip-text text-3xl font-black tracking-tight text-transparent">
                GAMESTORE555
              </h1>

              <img
                src={thaiflag}
                alt="Thai"
                className="h-5 w-8 rounded-md object-cover shadow-lg"
              />
            </div>

            <p className="text-[11px] font-bold tracking-wide text-cyan-400/70">
              ⚡ ร้านขายรหัสเกมออนไลน์
            </p>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden items-center gap-2 lg:flex">

          {[
            ["หน้าแรก", "/"],
            ["สินค้า", "/game-accounts"],
            ["ประวัติสั่งซื้อ", "/orders"],
            ["วิธีสั่งซื้อ", "/how-to-order"],
            ["ติดต่อเรา", "/contact"],
          ].map(([label, href]) => (

            <NavLink
              key={href}
              to={href}
              className={({ isActive }) =>
                `group relative overflow-hidden rounded-2xl px-5 py-3 text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? "text-cyan-300"
                    : "text-slate-300 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Hover Background */}
                  <span
                    className={`absolute inset-0 rounded-2xl transition-all duration-300 ${
                      isActive
                        ? "bg-cyan-500/10 shadow-[0_0_25px_rgba(34,211,238,0.18)]"
                        : "bg-white/0 group-hover:bg-white/5"
                    }`}
                  />

                  {/* Glow */}
                  <span
                    className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-cyan-400 transition-all duration-500 ${
                      isActive
                        ? "w-10 opacity-100 shadow-[0_0_15px_rgba(34,211,238,0.9)]"
                        : "w-0 opacity-0 group-hover:w-8 group-hover:opacity-100"
                    }`}
                  />

                  {/* Text */}
                  <span className="relative z-10">
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          ))}

          {/* BUTTONS */}
          <div className="ml-5 flex items-center gap-3">

            <Link
              to="/login"
              className="rounded-2xl border border-cyan-400/30 bg-cyan-500/5 px-5 py-2.5 text-sm font-bold text-cyan-300 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-cyan-300 hover:bg-cyan-500/10 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]"
            >
              เข้าสู่ระบบ
            </Link>

            <Link
              to="/register"
              className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 px-6 py-2.5 text-sm font-black text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.45)] active:scale-95"
            >
              <span className="absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-300 hover:opacity-100" />
              <span className="relative z-10">
                สมัครสมาชิก
              </span>
            </Link>
          </div>
        </nav>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/80 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-slate-800 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                mobileMenuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          mobileMenuOpen
            ? "max-h-[500px] border-t border-slate-800/80 bg-[#020617]/95 backdrop-blur-2xl"
            : "max-h-0"
        }`}
      >
        <div className="space-y-2 px-6 py-5">

          {[
            ["หน้าแรก", "/"],
            ["สินค้า", "/game-accounts"],
            ["ประวัติสั่งซื้อ", "/orders"],
            ["วิธีสั่งซื้อ", "/how-to-order"],
            ["เติมเงิน", "/checkout"],
            ["ติดต่อเรา", "/contact"],
          ].map(([label, href], idx) => (

            <NavLink
              key={href}
              to={href}
              style={{
                animationDelay: `${idx * 0.05}s`,
              }}
              className={({ isActive }) =>
                `block rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-cyan-500/10 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.12)]"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          {/* MOBILE BUTTONS */}
          <div className="flex gap-3 pt-3">

            <Link
              to="/login"
              className="flex-1 rounded-2xl border border-cyan-400/30 bg-cyan-500/5 py-3 text-center text-sm font-bold text-cyan-300 transition-all duration-300 hover:bg-cyan-500/10"
            >
              เข้าสู่ระบบ
            </Link>

            <Link
              to="/register"
              className="flex-1 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3 text-center text-sm font-black text-black transition-all duration-300 hover:scale-[1.03]"
            >
              สมัครสมาชิก
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}