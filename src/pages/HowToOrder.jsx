// src/pages/HowToOrder.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import Header from "../components/Header";

import logo from "../../imge/Logo-game-store.png";
import thaiflag from "../../imge/Thaiflag.jpg";

const steps = [
  {
    number: "01",
    title: "เลือกสินค้า",
    icon: "🎮",
    desc: "เลือกเกมหรือไอดีเกมที่ต้องการซื้อ แล้วกดปุ่ม 'ซื้อสินค้า'",
  },
  {
    number: "02",
    title: "กรอกข้อมูลผู้ซื้อ",
    icon: "📝",
    desc: "กรอกชื่อ อีเมล และเบอร์โทรศัพท์ให้ครบถ้วน",
  },
  {
    number: "03",
    title: "เลือกช่องทางชำระเงิน",
    icon: "💳",
    desc: "เลือก PromptPay, TrueMoney Wallet หรือโอนผ่านธนาคาร",
  },
  {
    number: "04",
    title: "ชำระเงิน",
    icon: "💸",
    desc: "ชำระเงินตามยอดที่ระบบแสดงและอัปโหลดหลักฐานการโอน (ถ้ามี)",
  },
  {
    number: "05",
    title: "รับสินค้าอัตโนมัติ",
    icon: "⚡",
    desc: "ระบบจะส่งรหัสเกมหรือข้อมูลไอดีให้ทันทีภายใน 1-5 นาที",
  },
  {
    number: "06",
    title: "ตรวจสอบประวัติคำสั่งซื้อ",
    icon: "📦",
    desc: "สามารถดูข้อมูลการสั่งซื้อย้อนหลังได้ที่หน้า 'ประวัติสั่งซื้อ'",
  },
];

const faq = [
  {
    q: "ใช้เวลานานแค่ไหนถึงจะได้รับสินค้า?",
    a: "โดยปกติระบบจะจัดส่งสินค้าอัตโนมัติภายใน 1-5 นาทีหลังจากชำระเงินสำเร็จ",
  },
  {
    q: "หากไม่ได้รับสินค้า ต้องทำอย่างไร?",
    a: "ติดต่อทีมงานผ่าน Line หรือ Facebook พร้อมแจ้งเลขคำสั่งซื้อ",
  },
  {
    q: "ชำระเงินได้ช่องทางใดบ้าง?",
    a: "PromptPay, TrueMoney Wallet และโอนเงินผ่านธนาคาร",
  },
  {
    q: "เว็บไซต์เปิดให้บริการตลอดหรือไม่?",
    a: "เว็บไซต์เปิดให้บริการอัตโนมัติ 24 ชั่วโมง",
  },
];

export default function HowToOrder() {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Header */}
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-8">
        <div className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-10 md:p-14">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(34,211,238,0.25) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-400 mb-5">
              📘 คู่มือการสั่งซื้อแบบละเอียด
            </div>

            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              วิธีสั่งซื้อสินค้า
              <span className="block mt-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                ง่าย ๆ เพียง 6 ขั้นตอน
              </span>
            </h1>

            <p className="mt-5 text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
              ไม่เคยซื้อสินค้าออนไลน์ก็สามารถทำได้ ระบบอัตโนมัติ ปลอดภัย
              รับสินค้าได้ทันทีตลอด 24 ชั่วโมง
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-7xl px-6 py-6">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-black">📋 ขั้นตอนการสั่งซื้อ</h2>
          <p className="text-slate-500 mt-2">ทำตามขั้นตอนด้านล่างได้เลย</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7 hover:border-cyan-400/30 transition-all"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="text-5xl">{step.icon}</div>
                <span className="text-4xl font-black text-cyan-400/20">
                  {step.number}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tips */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="rounded-3xl border border-yellow-500/20 bg-yellow-500/5 p-8">
          <h2 className="text-2xl font-black mb-5 text-yellow-300">
            💡 คำแนะนำสำคัญ
          </h2>

          <ul className="space-y-3 text-slate-300 leading-relaxed">
            <li>• ตรวจสอบชื่อสินค้าและราคาก่อนกดชำระเงินทุกครั้ง</li>
            <li>• กรอกอีเมลและเบอร์โทรศัพท์ให้ถูกต้อง</li>
            <li>• หากชำระเงินแล้วไม่ได้รับสินค้า กรุณาติดต่อทีมงาน</li>
            <li>• เก็บเลขคำสั่งซื้อไว้เพื่อตรวจสอบสถานะ</li>
            <li>• ระบบเปิดให้บริการตลอด 24 ชั่วโมง</li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-black">❓ คำถามที่พบบ่อย</h2>
        </div>

        <div className="space-y-4">
          {faq.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <h3 className="font-bold text-lg text-cyan-400 mb-2">
                {item.q}
              </h3>
              <p className="text-slate-400 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-10 text-center">
          <h2 className="text-4xl font-black mb-3">
            พร้อมสั่งซื้อแล้วหรือยัง? 🎮
          </h2>
          <p className="text-slate-400 mb-6">
            เลือกสินค้าและรับรหัสเกมได้ทันทีภายในไม่กี่นาที
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/game-accounts"
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-black text-black shadow-lg hover:scale-105 transition-all"
            >
              🛒 เลือกสินค้าเลย
            </Link>

            <Link
              to="/contact"
              className="rounded-xl border border-slate-600 bg-slate-800/60 px-8 py-4 font-bold text-white hover:bg-slate-700 transition-all"
            >
              💬 ติดต่อทีมงาน
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-8">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-slate-500">
          © 2026 GAMESTORE555 — คู่มือการสั่งซื้อสินค้าออนไลน์
        </div>
      </footer>
    </div>
  );
}