// src/pages/Cart.jsx
import React from "react";
import { Link } from "react-router-dom";

const cartItems = [
  {
    id: 1,
    name: "Free Fire Diamond 100",
    price: 35,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "ROV Voucher 60",
    price: 19,
    quantity: 2,
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Cart() {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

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

      {/* Cart */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="section-title mb-8 text-4xl font-bold">ตะกร้าสินค้า</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* รายการสินค้า */}
          <div className="space-y-4 lg:col-span-2">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="glass flex flex-col gap-4 rounded-2xl p-4 md:flex-row"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-28 w-full rounded-xl object-cover md:w-40"
                />

                <div className="flex-1">
                  <h3 className="mb-2 text-xl font-semibold">{item.name}</h3>
                  <p className="text-slate-400">
                    จำนวน: {item.quantity}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-bold text-cyan-400">
                    ฿{item.price * item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* สรุปราคา */}
          <div className="glass rounded-2xl p-6">
            <h2 className="mb-6 text-2xl font-bold">สรุปรายการ</h2>

            <div className="mb-4 flex justify-between text-slate-300">
              <span>ยอดรวม</span>
              <span>฿{total}</span>
            </div>

            <div className="mb-6 flex justify-between border-t border-slate-700 pt-4 text-2xl font-bold">
              <span>รวมทั้งหมด</span>
              <span className="text-cyan-400">฿{total}</span>
            </div>

            <button className="btn-glow w-full rounded-xl bg-cyan-500 py-4 text-lg font-bold text-black hover:bg-cyan-400">
              ดำเนินการชำระเงิน
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}