// src/pages/Orders.jsx
import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

const statusConfig = {
  "สำเร็จ":      { cls: "bg-green-500/15 text-green-400 border-green-500/30",   dot: "bg-green-400"  },
  "รอตรวจสอบ":  { cls: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30", dot: "bg-yellow-400" },
  "รอดำเนินการ": { cls: "bg-blue-500/15 text-blue-400 border-blue-500/30",       dot: "bg-blue-400"   },
  "ยกเลิก":      { cls: "bg-red-500/15 text-red-400 border-red-500/30",          dot: "bg-red-400"    },
};

const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString("th-TH", {
      year: "numeric", month: "short", day: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  } catch { return iso || "ไม่ระบุ"; }
};

// ── ดึงค่าจาก order อย่างปลอดภัย ──
const safeStr  = (v) => (typeof v === "string" || typeof v === "number" ? String(v) : "");
const safeNum  = (v) => (isNaN(Number(v)) ? 0 : Number(v));

const getProductName = (order) => {
  const p = order.product;
  if (!p) return "สินค้า";
  if (typeof p === "string") return p;
  if (typeof p === "object") return safeStr(p.name) || "สินค้า";
  return "สินค้า";
};

const getDiamonds = (order) => {
  const p = order.product;
  if (!p || typeof p !== "object") return null;
  const d = p.diamonds;
  return d && !isNaN(Number(d)) ? Number(d) : null;
};

const getTotal = (order) => {
  if (order.total) return safeNum(order.total);
  const p = order.product;
  if (!p || typeof p !== "object") return 0;
  return safeNum(p.totalPrice || p.price || 0);
};

const getOrderId = (order) =>
  safeStr(order.id).slice(-10) || "—";

export default function Orders() {
  const [orders,       setOrders]       = useState([]);
  const [filterStatus, setFilterStatus] = useState("ทั้งหมด");
  const [searchQuery,  setSearchQuery]  = useState("");
  const [expandedId,   setExpandedId]   = useState(null);
  const [emailInput,   setEmailInput]   = useState(() => localStorage.getItem("orderCustomerEmail") || "");
  const [emailFilter,  setEmailFilter]  = useState(() => localStorage.getItem("orderCustomerEmail") || "");
  const [savedEmail,   setSavedEmail]   = useState(() => localStorage.getItem("orderCustomerEmail") || "");

  const currentDeviceId = useMemo(() => {
    const existing = localStorage.getItem("orderDeviceId");
    if (existing) return existing;
    const newId = `device-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem("orderDeviceId", newId);
    return newId;
  }, []);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("orders")) || [];
      setOrders(Array.isArray(saved) ? saved : []);
    } catch { setOrders([]); }
  }, []);

  const handleEmailSearch = () => {
    const normalized = emailInput.trim().toLowerCase();
    setEmailFilter(normalized);
    setSavedEmail(normalized);
    if (normalized) {
      localStorage.setItem("orderCustomerEmail", normalized);
    } else {
      localStorage.removeItem("orderCustomerEmail");
    }
  };

  const ownOrders = useMemo(() => {
    const matchEmail = savedEmail.trim().toLowerCase();
    return orders.filter((o) =>
      o.deviceId === currentDeviceId ||
      (matchEmail && safeStr(o.email).toLowerCase() === matchEmail)
    );
  }, [orders, currentDeviceId, savedEmail]);

  const filtered = useMemo(() => {
    let list = [...ownOrders];
    if (emailFilter.trim())
      list = list.filter((o) =>
        safeStr(o.email).toLowerCase().includes(emailFilter.toLowerCase())
      );
    if (filterStatus !== "ทั้งหมด")
      list = list.filter((o) => o.status === filterStatus);
    if (searchQuery.trim()) {
      const kw = searchQuery.toLowerCase();
      list = list.filter((o) =>
        getProductName(o).toLowerCase().includes(kw) ||
        safeStr(o.id).includes(kw) ||
        safeStr(o.customerName).toLowerCase().includes(kw)
      );
    }
    return list;
  }, [ownOrders, filterStatus, searchQuery, emailFilter]);

  const statusList = ["ทั้งหมด","สำเร็จ","รอตรวจสอบ","รอดำเนินการ","ยกเลิก"];
  const statCount  = (s) => s === "ทั้งหมด" ? ownOrders.length : ownOrders.filter((o) => o.status === s).length;

  const inputCls = "w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400 transition-colors placeholder:text-slate-600";

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans">

     <Header />

      <section className="mx-auto max-w-6xl px-6 py-10">

        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white">ประวัติการสั่งซื้อ</h1>
          <p className="text-slate-500 text-sm mt-1">ตรวจสอบสถานะและรายละเอียดคำสั่งซื้อของคุณ</p>
        </div>

        {/* ── Email lookup ── */}
        <div className="mb-8 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6">
          <h2 className="text-sm font-bold text-cyan-400 mb-3 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            ค้นหาด้วยอีเมลของคุณ
          </h2>
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="กรอกอีเมลที่ใช้สั่งซื้อ เช่น example@gmail.com"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleEmailSearch()}
              className={`${inputCls} flex-1`}
            />
            <button
              onClick={handleEmailSearch}
              className="rounded-xl bg-cyan-500 px-5 text-sm font-black text-black hover:bg-cyan-400 transition-colors whitespace-nowrap"
            >
              ค้นหา
            </button>
            {emailFilter && (
              <button
                onClick={() => { setEmailFilter(""); setEmailInput(""); setSavedEmail(""); localStorage.removeItem("orderCustomerEmail"); }}
                className="rounded-xl border border-slate-700 px-4 text-sm font-bold text-slate-400 hover:text-white hover:border-slate-500 transition-all"
              >
                ล้าง
              </button>
            )}
          </div>
          {emailFilter && (
            <p className="mt-2 text-xs text-slate-500">
              แสดงคำสั่งซื้อของ: <span className="text-cyan-400 font-bold">{emailFilter}</span> · พบ <span className="text-white font-bold">{filtered.length}</span> รายการ
            </p>
          )}
        </div>

        {/* ── Summary cards ── */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-7">
          {[
            { label: "ทั้งหมด",     count: ownOrders.length,                                         color: "text-white",      bg: "bg-slate-800/60"     },
            { label: "สำเร็จ",      count: ownOrders.filter((o) => o.status === "สำเร็จ").length,      color: "text-green-400",  bg: "bg-green-500/10"     },
            { label: "รอตรวจสอบ",  count: ownOrders.filter((o) => o.status === "รอตรวจสอบ").length,  color: "text-yellow-400", bg: "bg-yellow-500/10"    },
            { label: "รอดำเนินการ", count: ownOrders.filter((o) => o.status === "รอดำเนินการ").length, color: "text-blue-400",   bg: "bg-blue-500/10"      },
          ].map(({ label, count, color, bg }) => (
            <div key={label} className={`rounded-xl border border-slate-800 ${bg} p-4`}>
              <p className={`text-2xl font-black ${color}`}>{count}</p>
              <p className="text-xs text-slate-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* ── Filter + Search ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex gap-1.5 flex-wrap">
            {statusList.map((s) => (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                  filterStatus === s
                    ? "bg-cyan-500 text-black"
                    : "border border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
                }`}>
                {s}
                <span className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] ${
                  filterStatus === s ? "bg-black/20 text-black" : "bg-slate-800 text-slate-500"
                }`}>
                  {statCount(s)}
                </span>
              </button>
            ))}
          </div>
          <div className="relative flex-1 min-w-48">
            <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              type="text"
              placeholder="ค้นหาชื่อสินค้า หรือรหัสคำสั่งซื้อ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 pl-9 pr-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400 transition-colors placeholder:text-slate-600"
            />
          </div>
        </div>

        {/* ── Order list ── */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 py-20 text-center">
            <div className="text-5xl mb-4">📦</div>
            <p className="text-lg font-bold text-slate-300">ไม่พบคำสั่งซื้อ</p>
            <p className="text-sm text-slate-500 mt-1">
              {emailFilter ? "ลองตรวจสอบอีเมลอีกครั้ง" : "ยังไม่มีประวัติการสั่งซื้อ"}
            </p>
            {(emailFilter || filterStatus !== "ทั้งหมด" || searchQuery) && (
              <button
                onClick={() => { setEmailFilter(""); setEmailInput(""); setFilterStatus("ทั้งหมด"); setSearchQuery(""); }}
                className="mt-5 rounded-xl bg-cyan-500 px-6 py-2.5 text-sm font-bold text-black hover:bg-cyan-400 transition-colors"
              >
                ดูทั้งหมด
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((order) => {
              const sc          = statusConfig[order.status] || statusConfig["รอดำเนินการ"];
              const isOpen      = expandedId === order.id;
              const productName = getProductName(order);
              const diamonds    = getDiamonds(order);
              const total       = getTotal(order);
              const orderId     = getOrderId(order);

              // bank details — guard against object/string
              const bankDetails    = order.bankDetails && typeof order.bankDetails === "object" ? order.bankDetails : null;
              const bankName       = safeStr(bankDetails?.bankName);
              const accountNumber  = safeStr(bankDetails?.accountNumber);

              return (
                <div key={order.id}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen ? "border-cyan-500/40 bg-slate-900" : "border-slate-800 bg-slate-900/60 hover:border-slate-700"
                  }`}>

                  {/* ── Row ── */}
                  <button
                    className="w-full text-left px-5 py-4"
                    onClick={() => setExpandedId(isOpen ? null : order.id)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-lg flex-shrink-0">
                        🎮
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-bold text-white text-sm truncate">{productName}</p>
                          {diamonds !== null && (
                            <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-2 py-0.5">
                              💎 {diamonds.toLocaleString()} เพชร
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-slate-500">#{orderId}</span>
                          <span className="text-slate-700">·</span>
                          <span className="text-xs text-slate-500">{formatDate(order.createdAt)}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 flex-shrink-0">
                        <p className="text-lg font-black text-cyan-400">
                          ฿{total.toLocaleString()}
                        </p>
                        <span className={`hidden sm:flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${sc.cls}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                          {safeStr(order.status) || "ไม่ระบุ"}
                        </span>
                        <svg xmlns="http://www.w3.org/2000/svg"
                          className={`h-4 w-4 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                          fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                        </svg>
                      </div>
                    </div>
                  </button>

                  {/* ── Expanded ── */}
                  {isOpen && (
                    <div className="border-t border-slate-800 px-5 py-5 space-y-5">
                      <div className="grid gap-4 sm:grid-cols-2">

                        {/* ข้อมูลคำสั่งซื้อ */}
                        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">
                            ข้อมูลคำสั่งซื้อ
                          </h3>
                          <div className="space-y-2.5">
                            {[
                              ["รหัสคำสั่งซื้อ", orderId],
                              ["ชื่อผู้ซื้อ",    safeStr(order.customerName) || "-"],
                              ["อีเมล",          safeStr(order.email)        || "-"],
                              ["UID / ไอดีเกม",  safeStr(order.uid)          || "-"],
                              ["วิธีชำระเงิน",   safeStr(order.paymentMethod)|| "-"],
                              bankName        ? ["ธนาคาร",    bankName]        : null,
                              accountNumber   ? ["เลขบัญชี",  accountNumber]   : null,
                            ].filter(Boolean).map(([label, val]) => (
                              <div key={label} className="flex justify-between items-center text-sm">
                                <span className="text-slate-500 flex-shrink-0">{label}</span>
                                <span className="text-white font-medium text-right ml-4 truncate max-w-[55%]">
                                  {val}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* สถานะ + ยอด */}
                        <div className="space-y-3">
                          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">
                              สถานะ
                            </h3>
                            <div className={`flex items-center gap-2 rounded-xl border px-4 py-3 ${sc.cls}`}>
                              <span className={`w-2 h-2 rounded-full ${sc.dot} animate-pulse`} />
                              <span className="font-black">
                                {safeStr(order.status) || "ไม่ระบุ"}
                              </span>
                            </div>
                            {order.status === "รอตรวจสอบ" && (
                              <p className="mt-2 text-xs text-slate-500">
                                แอดมินกำลังตรวจสอบสลิปของคุณ อาจใช้เวลา 5–15 นาที
                              </p>
                            )}
                            {order.status === "สำเร็จ" && (
                              <p className="mt-2 text-xs text-green-400">
                                ✓ คำสั่งซื้อเสร็จสมบูรณ์ ตรวจสอบอีเมลของคุณ
                              </p>
                            )}
                          </div>

                          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-slate-400">ยอดชำระสุทธิ</span>
                              <span className="text-2xl font-black text-cyan-400">
                                ฿{total.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* สลิป */}
                      {order.slipImage && typeof order.slipImage === "string" && (
                        <div>
                          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">
                            สลิปการโอนเงิน
                          </h3>
                          <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950 max-w-xs">
                            <img
                              src={order.slipImage}
                              alt="slip"
                              className="w-full object-contain max-h-64"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <p className="mt-8 text-center text-xs text-slate-600">
          ประวัติการสั่งซื้อจะถูกบันทึกบนอุปกรณ์นี้เท่านั้น · หากมีปัญหา ติดต่อแอดมิน Line: @gamestore555
        </p>
      </section>
    </div>
  );
}