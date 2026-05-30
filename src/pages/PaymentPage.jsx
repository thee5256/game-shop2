// src/pages/PaymentPage.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function PaymentPage() {
  const navigate = useNavigate();

  const pendingCheckout = JSON.parse(localStorage.getItem("pendingCheckout")) || {};
  const storeSettings   = JSON.parse(localStorage.getItem("storeSettings"))   || {};

  const qrCodeUrl    = storeSettings.qrCodeUrl || "";
  const promptPay    = storeSettings.promptPay || "";
  const product      = pendingCheckout.product || {};
  const total        = pendingCheckout.total || product.totalPrice || product.price || 0;
  const paymentMethod = pendingCheckout.paymentMethod || "PromptPay";
  const bankDetails   = pendingCheckout.bankDetails || null;

  const [timeLeft, setTimeLeft]           = useState(300);
  const [paymentExpired, setPaymentExpired] = useState(false);
  const [slipImage, setSlipImage]         = useState(null);
  const [dragOver, setDragOver]           = useState(false);

  useEffect(() => {
    if (!pendingCheckout?.product) navigate("/checkout");
  }, [navigate]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPaymentExpired(true);
          localStorage.removeItem("pendingCheckout");
          navigate("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [navigate]);

  const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const timerColor =
    timeLeft > 120 ? "text-cyan-400" :
    timeLeft > 60  ? "text-yellow-400" :
                     "text-red-400";

  const getDeviceId = () => {
    const existing = localStorage.getItem("orderDeviceId");
    if (existing) return existing;
    const newId = `device-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem("orderDeviceId", newId);
    return newId;
  };

  const deviceId = getDeviceId();

  const timerGlow =
    timeLeft > 120 ? "drop-shadow-[0_0_20px_rgba(34,211,238,0.5)]" :
    timeLeft > 60  ? "drop-shadow-[0_0_20px_rgba(250,204,21,0.5)]" :
                     "drop-shadow-[0_0_20px_rgba(248,113,113,0.5)]";

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onloadend = () => setSlipImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSlipUpload = (e) => processFile(e.target.files?.[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    processFile(e.dataTransfer.files?.[0]);
  };

  const handleCancelOrder = () => {
    if (!window.confirm("ต้องการยกเลิกคำสั่งซื้อหรือไม่?")) return;
    localStorage.removeItem("pendingCheckout");
    navigate("/");
  };

  const handlePaymentComplete = () => {
    if (!slipImage) {
      alert("กรุณาแนบสลิปการโอนก่อน");
      return;
    }
    const customerEmail = (pendingCheckout.email || "").trim().toLowerCase();
    if (customerEmail) {
      localStorage.setItem("orderCustomerEmail", customerEmail);
    }

    const order = {
      id: Date.now(),
      product,
      customerName: pendingCheckout.customerName || "",
      email:        customerEmail,
      uid:          pendingCheckout.uid   || "",
      total,
      paymentMethod,
      bankDetails,
      slipImage,
      status:    "รอตรวจสอบ",
      createdAt: new Date().toISOString(),
      deviceId,
    };
    const existing = JSON.parse(localStorage.getItem("orders")) || [];
    existing.unshift(order);
    localStorage.setItem("orders", JSON.stringify(existing));
    localStorage.removeItem("pendingCheckout");
    localStorage.removeItem("checkoutProduct");
    alert("แจ้งชำระเงินเรียบร้อยแล้ว กรุณารอแอดมินตรวจสอบ");
    navigate("/");
  };

  const progress = ((300 - timeLeft) / 300) * 100;

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-2xl font-extrabold text-cyan-400 tracking-tighter">
            GameStore
          </Link>
          {/* Progress bar */}
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-xs text-slate-500">เวลาชำระเงิน</span>
            <div className="w-40 h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  timeLeft > 120 ? "bg-cyan-400" : timeLeft > 60 ? "bg-yellow-400" : "bg-red-400"
                }`}
                style={{ width: `${100 - progress}%` }}
              />
            </div>
            <span className={`text-sm font-black font-mono ${timerColor}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-10">

        {/* Steps indicator */}
        <div className="flex items-center gap-3 mb-8 text-sm">
          <span className="flex items-center gap-2 text-slate-500">
            <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold">1</span>
            เลือกสินค้า
          </span>
          <div className="w-8 h-px bg-slate-700" />
          <span className="flex items-center gap-2 text-slate-500">
            <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold">2</span>
            กรอกข้อมูล
          </span>
          <div className="w-8 h-px bg-slate-700" />
          <span className="flex items-center gap-2 text-cyan-400 font-semibold">
            <span className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-xs font-bold text-black">3</span>
            ชำระเงิน
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">

          {/* ── ซ้าย: QR + สลิป ── */}
          <div className="lg:col-span-7 space-y-5">

            {/* Timer card (mobile) */}
            <div className="sm:hidden rounded-2xl border border-slate-800 bg-slate-900 p-5 text-center">
              <p className="text-xs text-slate-500 mb-1">เวลาที่เหลือ</p>
              <p className={`text-5xl font-black font-mono ${timerColor} ${timerGlow}`}>
                {formatTime(timeLeft)}
              </p>
            </div>

            {/* QR Code */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
              <h2 className="text-base font-bold text-slate-300 mb-5 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
                {paymentMethod === "ธนาคาร" ? "โอนผ่านธนาคาร" : `สแกน ${paymentMethod}`}
              </h2>

              {qrCodeUrl ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="bg-white p-3 rounded-2xl shadow-[0_0_30px_rgba(34,211,238,0.15)]">
                    <img
                      src={qrCodeUrl}
                      alt="QR Code"
                      className="w-56 h-56 object-contain rounded-xl"
                    />
                  </div>
                  {promptPay && (
                    <div className="flex items-center gap-2 bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-700">
                      <span className="text-slate-400 text-sm">{paymentMethod}:</span>
                      <span className="font-bold text-cyan-400 font-mono tracking-wide">{promptPay}</span>
                      <button
                        onClick={() => navigator.clipboard.writeText(promptPay)}
                        className="ml-1 text-slate-500 hover:text-cyan-400 transition-colors"
                        title="คัดลอก"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      </button>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 text-center">
                    📱 สแกน QR Code ด้วยแอปธนาคารหรือแอปวอลเล็ต
                  </p>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-3 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="text-sm">ยังไม่ได้ตั้งค่า QR Code ในระบบแอดมิน</p>
                </div>
              )}
            </div>

            {/* Upload Slip */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
              <h2 className="text-base font-bold text-slate-300 mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                แนบสลิปการโอนเงิน
              </h2>

              {!slipImage ? (
                <label
                  className={`flex flex-col items-center justify-center gap-3 w-full h-40 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
                    dragOver
                      ? "border-cyan-400 bg-cyan-500/10"
                      : "border-slate-700 bg-slate-950 hover:border-slate-500 hover:bg-slate-800/50"
                  }`}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                >
                  <input type="file" accept="image/*" onChange={handleSlipUpload} className="hidden" />
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div className="text-center">
                    <p className="text-sm text-slate-400">วางไฟล์ที่นี่ หรือ <span className="text-cyan-400 font-semibold">คลิกเพื่อเลือก</span></p>
                    <p className="text-xs text-slate-600 mt-1">รองรับ JPG, PNG, WEBP</p>
                  </div>
                </label>
              ) : (
                <div className="space-y-3">
                  <div className="relative rounded-xl overflow-hidden border border-slate-700">
                    <img src={slipImage} alt="Slip" className="w-full max-h-64 object-contain bg-slate-950" />
                    <button
                      onClick={() => setSlipImage(null)}
                      className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-500 text-white rounded-lg p-1.5 transition-colors backdrop-blur-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-green-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    แนบสลิปแล้ว
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── ขวา: สรุป + ปุ่ม ── */}
          <div className="lg:col-span-5 space-y-5">

            {/* Timer (desktop) */}
            <div className="hidden sm:block rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center shadow-xl">
              <p className="text-xs text-slate-500 mb-2 tracking-widest uppercase">เวลาที่เหลือ</p>
              <p className={`text-6xl font-black font-mono ${timerColor} ${timerGlow}`}>
                {formatTime(timeLeft)}
              </p>
              <div className="mt-4 w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    timeLeft > 120 ? "bg-cyan-400" : timeLeft > 60 ? "bg-yellow-400" : "bg-red-400"
                  }`}
                  style={{ width: `${100 - progress}%` }}
                />
              </div>
              <p className="text-xs text-slate-600 mt-2">
                {timeLeft > 120 ? "มีเวลาเพียงพอ" : timeLeft > 60 ? "กรุณารีบชำระเงิน" : "⚠️ ใกล้หมดเวลา!"}
              </p>
            </div>

            {/* สรุปคำสั่งซื้อ */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
              <h2 className="text-base font-bold text-slate-300 mb-5">สรุปคำสั่งซื้อ</h2>

              <div className="space-y-3">
                <div className="flex justify-between items-start gap-3">
                  <div className="min-w-0">
                    <p className="font-bold text-white truncate">{product.name || "สินค้า"}</p>
                    <p className="text-xs text-slate-500 mt-0.5">หมวดหมู่: เกมออนไลน์</p>
                  </div>
                  <p className="font-bold text-white whitespace-nowrap">฿{Number(total).toLocaleString()}</p>
                </div>

                <div className="h-px bg-slate-800" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">ช่องทางชำระ</span>
                    <span className="font-medium text-white">{paymentMethod}</span>
                  </div>

                  {bankDetails && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">ธนาคาร</span>
                      <span className="font-medium text-white">{bankDetails.bankName}</span>
                    </div>
                  )}

                  {bankDetails?.accountNumber && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">เลขบัญชี</span>
                      <span className="font-mono text-white">{bankDetails.accountNumber}</span>
                    </div>
                  )}

                  {pendingCheckout.customerName && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">ชื่อผู้ซื้อ</span>
                      <span className="font-medium text-white">{pendingCheckout.customerName}</span>
                    </div>
                  )}
                </div>

                <div className="h-px bg-slate-800" />

                <div className="flex justify-between items-end">
                  <span className="text-slate-400">ยอดชำระสุทธิ</span>
                  <p className="text-3xl font-black text-cyan-400">฿{Number(total).toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* ปุ่ม */}
            <div className="space-y-3">
              <button
                onClick={handlePaymentComplete}
                disabled={paymentExpired || !slipImage}
                className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 py-4 text-base font-black text-black shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {slipImage ? "✅ ยืนยันการชำระเงิน" : "📎 กรุณาแนบสลิปก่อน"}
              </button>

              <button
                onClick={handleCancelOrder}
                className="w-full rounded-xl border border-red-500/30 bg-red-500/10 py-3.5 text-sm font-bold text-red-400 transition-all hover:bg-red-500/20 hover:border-red-500/50"
              >
                ยกเลิกคำสั่งซื้อ
              </button>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}