// src/pages/Contact.jsx

import React from "react";
import Header from "../components/Header";

import FaceBook from "../../imge/facekbook.png";
import Line from "../../imge/line.png";
import Email from "../../imge/email.png";

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden">

      {/* HEADER */}
      <Header />

      {/* Background Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      {/* PAGE CONTENT */}
      <div className="px-6 py-12">

        {/* TITLE */}
        <div className="mx-auto mb-14 max-w-7xl">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold text-cyan-400 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            ติดต่อทีมงาน
          </div>

          <h1 className="text-5xl font-black leading-tight md:text-6xl">
            ติดต่อเรา

            <span className="mt-2 block bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              GAMESTORE555
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
            หากมีปัญหาการสั่งซื้อ เติมเกม หรือไม่ได้รับสินค้า
            สามารถติดต่อทีมงานได้ตลอด 24 ชั่วโมง
          </p>
        </div>

        {/* CONTACT CARDS */}
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">

          {/* LINE */}
          <div className="group rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-500/40 hover:shadow-[0_0_40px_rgba(34,197,94,0.18)]">

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-green-500/20 bg-green-500/10 transition-all duration-300 group-hover:scale-110">
              <img
                src={Line}
                alt="LINE"
                className="h-10 w-10 object-contain"
              />
            </div>

            <h2 className="mb-2 text-2xl font-black">
              LINE
            </h2>

            <p className="mb-5 text-sm leading-relaxed text-slate-400">
              ติดต่อสอบถามหรือแจ้งปัญหาได้ทันที
            </p>

            <div className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 font-bold text-green-400">
              @gamestore555
            </div>

            <button className="mt-5 w-full rounded-2xl bg-gradient-to-r from-green-400 to-green-500 py-3 font-black text-black transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-green-500/30">
              เพิ่มเพื่อน LINE
            </button>
          </div>

          {/* FACEBOOK */}
          <div className="group rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-[0_0_40px_rgba(59,130,246,0.18)]">

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 transition-all duration-300 group-hover:scale-110">
              <img
                src={FaceBook}
                alt="Facebook"
                className="h-10 w-10 object-contain"
              />
            </div>

            <h2 className="mb-2 text-2xl font-black">
              Facebook
            </h2>

            <p className="mb-5 text-sm leading-relaxed text-slate-400">
              ติดตามข่าวสารและโปรโมชั่นล่าสุด
            </p>

            <div className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 font-bold text-blue-400">
              GAMESTORE555
            </div>

            <button className="mt-5 w-full rounded-2xl bg-blue-600 py-3 font-black transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/30">
              ไปยัง Facebook
            </button>
          </div>

          {/* EMAIL */}
          <div className="group rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/40 hover:shadow-[0_0_40px_rgba(168,85,247,0.18)]">

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 transition-all duration-300 group-hover:scale-110">
              <img
                src={Email}
                alt="Email"
                className="h-10 w-10 object-contain"
              />
            </div>

            <h2 className="mb-2 text-2xl font-black">
              Email
            </h2>

            <p className="mb-5 text-sm leading-relaxed text-slate-400">
              สำหรับติดต่อเรื่องทั่วไป
            </p>

            <div className="break-all rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 font-bold text-purple-400">
              support@gamestore555.com
            </div>

            <button className="mt-5 w-full rounded-2xl bg-purple-600 py-3 font-black transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/30">
              ส่งอีเมล
            </button>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="mx-auto mt-20 max-w-4xl">

          <div className="rounded-3xl border border-cyan-500/20 bg-slate-900/60 p-8 backdrop-blur-sm shadow-[0_0_40px_rgba(34,211,238,0.06)]">

            <h2 className="mb-2 text-3xl font-black">
              ส่งข้อความหาเรา
            </h2>

            <p className="mb-8 text-slate-500">
              กรอกข้อมูลด้านล่าง ทีมงานจะตอบกลับโดยเร็วที่สุด
            </p>

            <form className="space-y-5">

              <div className="grid gap-5 md:grid-cols-2">

                <input
                  type="text"
                  placeholder="ชื่อของคุณ"
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                />

                <input
                  type="email"
                  placeholder="อีเมล"
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>

              <input
                type="text"
                placeholder="หัวข้อ"
                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <textarea
                rows="6"
                placeholder="พิมพ์ข้อความของคุณ..."
                className="w-full resize-none rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 py-4 text-lg font-black text-black transition-all hover:scale-[1.01] hover:shadow-xl hover:shadow-cyan-500/30"
              >
                ส่งข้อความ
              </button>
            </form>
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-16 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          © 2026 GAMESTORE555 · ติดต่อทีมงานได้ตลอด 24 ชั่วโมง
        </div>
      </div>
    </div>
  );
}