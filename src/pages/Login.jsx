// src/pages/Login.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="logo-glow text-3xl font-extrabold text-cyan-400"
          >
            GameStore
          </Link>
        </div>
      </header>

      {/* Login Form */}
      <section className="flex min-h-[80vh] items-center justify-center px-6 py-12">
        <div className="glass w-full max-w-md rounded-3xl p-8">
          <h1 className="mb-6 text-center text-4xl font-bold">
            เข้าสู่ระบบ
          </h1>

          <div className="space-y-4">
            <input
              type="email"
              placeholder="อีเมล"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
            />

            <input
              type="password"
              placeholder="รหัสผ่าน"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
            />

            <button className="btn-glow w-full rounded-xl bg-cyan-500 py-4 text-lg font-bold text-black hover:bg-cyan-400">
              เข้าสู่ระบบ
            </button>
          </div>

          <p className="mt-6 text-center text-slate-400">
            ยังไม่มีบัญชี?{" "}
            <Link to="/register" className="text-cyan-400 hover:underline">
              สมัครสมาชิก
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}