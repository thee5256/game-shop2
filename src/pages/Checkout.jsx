import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";



export default function Checkout() {
  const navigate = useNavigate();
  const [checkoutProduct, setCheckoutProduct] = useState(null);

  const popularBanks = [
    { code: "kbank", nice_name: "กสิกรไทย",   bg: "#138f2d" },
    { code: "scb",   nice_name: "ไทยพาณิชย์",  bg: "#4e2e7f" },
    { code: "ktb",   nice_name: "กรุงไทย",     bg: "#1ba5e1" },
    { code: "bbl",   nice_name: "กรุงเทพ",     bg: "#1e4598" },
    { code: "bay",   nice_name: "กรุงศรี",     bg: "#fec43b" },
    { code: "gsb",   nice_name: "ออมสิน",      bg: "#eb198d" },
    { code: "ttb",   nice_name: "ทีทีบี",      bg: "#ecf0f1" },
    { code: "baac",  nice_name: "ธ.ก.ส.",      bg: "#4bac35" },
  ];

  const [customerName, setCustomerName]   = useState("");
  const [email, setEmail]                 = useState("");
  const [phone, setPhone]                 = useState("");
  const [paymentMethod, setPaymentMethod] = useState("PromptPay");
  const [selectedBank, setSelectedBank]   = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [imgErrors, setImgErrors]         = useState({});

  useEffect(() => {
    const data = localStorage.getItem("checkoutProduct");
    if (data) {
      setCheckoutProduct(JSON.parse(data));
    } else {
      navigate("/");
    }
  }, [navigate]);

  if (!checkoutProduct) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <p className="animate-pulse">กำลังโหลดข้อมูลสินค้า...</p>
      </div>
    );
  }

  const total = checkoutProduct.totalPrice || checkoutProduct.price || 0;

 const handleStartPayment = () => {
  if (!customerName.trim() || !email.trim() || !phone.trim()) {
    alert("กรุณากรอกข้อมูลผู้ซื้อให้ครบถ้วน");
    return;
  }

  if (paymentMethod === "ธนาคาร" && !selectedBank) {
    alert("กรุณาเลือกธนาคารที่ต้องการโอน");
    return;
  }

  if (paymentMethod === "ธนาคาร" && !accountNumber.trim()) {
    alert("กรุณากรอกเลขบัญชีธนาคาร");
    return;
  }

  const pendingCheckout = {
    product: checkoutProduct,
    total,
    customerName,
    email,
    phone, // เปลี่ยนจาก uid เป็น phone
    paymentMethod,
    bankDetails:
      paymentMethod === "ธนาคาร"
        ? {
            bankCode: selectedBank,
            bankName:
              popularBanks.find((b) => b.code === selectedBank)?.nice_name ||
              "อื่นๆ",
            accountNumber,
          }
        : null,
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(
    "pendingCheckout",
    JSON.stringify(pendingCheckout)
  );

  navigate("/payment");
};
  // format เลขบัญชีให้มีขีด เช่น 123-4-56789-0
  const formatAccountNumber = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 12);
    const parts = [];
    if (digits.length > 0)  parts.push(digits.slice(0, 3));
    if (digits.length > 3)  parts.push(digits.slice(3, 4));
    if (digits.length > 4)  parts.push(digits.slice(4, 9));
    if (digits.length > 9)  parts.push(digits.slice(9, 12));
    return parts.join("-");
  };

  const BankLogo = ({ code, name, bg = "#ffffff", size = "md" }) => {
    const hasError = imgErrors[code];
    const dim    = size === "sm" ? "w-6 h-6" : "w-12 h-12";
    const imgDim = size === "sm" ? "w-5 h-5" : "w-9 h-9";
    return (
      <div
        className={`${dim} rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0`}
        style={{ backgroundColor: bg }}
      >
        {hasError ? (
          <span className="text-[9px] font-black text-white text-center leading-tight px-0.5 drop-shadow">
            {name.slice(0, 4)}
          </span>
        ) : (
          <img
            src={`/svg/${code}.svg`}
            alt={name}
            className={`${imgDim} object-contain`}
            onError={() => setImgErrors((prev) => ({ ...prev, [code]: true }))}
          />
        )}
      </div>
    );
  };

  const selectedBankData = popularBanks.find((b) => b.code === selectedBank);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Header */}
      <Header />

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="mb-8 text-3xl font-bold tracking-tight">ชำระเงิน</h1>

        <div className="grid gap-8 lg:grid-cols-12">

          {/* ── ฝั่งซ้าย ─────────────────────────────── */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl">
              <h2 className="mb-7 text-xl font-bold flex items-center gap-3">
                <span className="w-1.5 h-7 bg-cyan-400 rounded-full"></span>
                ข้อมูลผู้ซื้อ
              </h2>

              <div className="space-y-5">
                {/* ชื่อ */}
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 ml-1">ชื่อ-นามสกุล</label>
                  <input
                    type="text"
                    placeholder="กรอกชื่อของคุณ"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-5 py-3.5 text-base focus:border-cyan-400 outline-none transition-colors"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>

                {/* อีเมล */}
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 ml-1">อีเมลสำหรับรับใบเสร็จ</label>
                  <input
                    type="email"
                    placeholder="example@gmail.com"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-5 py-3.5 text-base focus:border-cyan-400 outline-none transition-colors"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

               {/* เบอร์โทรศัพท์ */}
            <div className="space-y-2">
              <label className="text-sm text-slate-400 ml-1">
               เบอร์โทรศัพท์
                </label>
                    <input
                     type="tel"
                     placeholder="กรอกเบอร์โทรศัพท์ เช่น 0812345678"
                     className="w-full rounded-xl border border-slate-700 bg-slate-950 px-5 py-3.5 text-base focus:border-cyan-400 outline-none transition-colors"
                     value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                          />
                    </div>

                {/* วิธีชำระเงิน */}
                <div className="pt-2 space-y-3">
                  <label className="text-sm text-slate-400 ml-1 font-medium">ช่องทางการชำระเงิน</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["PromptPay", "TrueMoney Wallet", "ธนาคาร"].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => { setPaymentMethod(method); setSelectedBank(""); setAccountNumber(""); }}
                        className={`py-3 px-2 rounded-xl border text-sm font-bold transition-all ${
                          paymentMethod === method
                            ? "bg-cyan-500 border-cyan-400 text-black shadow-[0_0_14px_rgba(34,211,238,0.3)]"
                            : "bg-slate-950 border-slate-700 text-slate-400 hover:border-slate-500"
                        }`}
                      >
                        {method === "ธนาคาร" ? "โอนเงิน" : method}
                      </button>
                    ))}
                  </div>
                </div>

                {/* ── เลือกธนาคาร ── */}
                {paymentMethod === "ธนาคาร" && (
                  <div className="mt-2 p-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 space-y-5">
                    <p className="text-sm font-bold text-cyan-400 flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                      กรุณาเลือกธนาคารปลายทาง
                    </p>

                    {/* กริดธนาคาร */}
                    <div className="grid grid-cols-4 gap-3">
                      {popularBanks.map((bank) => (
                        <button
                          key={bank.code}
                          type="button"
                          onClick={() => { setSelectedBank(bank.code); setAccountNumber(""); }}
                          className={`flex flex-col items-center justify-center gap-2.5 p-3.5 rounded-xl border transition-all ${
                            selectedBank === bank.code
                              ? "border-cyan-400 bg-cyan-500/10 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                              : "border-slate-700 bg-slate-900 hover:border-slate-500 hover:bg-slate-800"
                          }`}
                        >
                          <BankLogo code={bank.code} name={bank.nice_name} bg={bank.bg} />
                          <span className="text-xs font-semibold text-center leading-tight text-slate-200">
                            {bank.nice_name}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* ── ช่องกรอกเลขบัญชี (แสดงเมื่อเลือกธนาคารแล้ว) ── */}
                    {selectedBank && selectedBankData && (
                      <div className="space-y-2 animate-in slide-in-from-top-2 duration-200">
                        <label className="text-sm font-bold text-slate-300 flex items-center gap-2">
                          <div
                            className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: selectedBankData.bg }}
                          >
                            <img
                              src={`/svg/${selectedBankData.code}.svg`}
                              alt=""
                              className="w-4 h-4 object-contain"
                            />
                          </div>
                          เลขบัญชี{selectedBankData.nice_name}
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            inputMode="numeric"
                            placeholder="XXX-X-XXXXX-X"
                            maxLength={14}
                            className="w-full rounded-xl border border-slate-600 bg-slate-950 px-5 py-3.5 text-base font-mono tracking-widest text-white focus:border-cyan-400 outline-none transition-colors placeholder:text-slate-600 placeholder:tracking-normal"
                            value={accountNumber}
                            onChange={(e) => setAccountNumber(formatAccountNumber(e.target.value))}
                          />
                          {accountNumber.replace(/-/g, "").length === 12 && (
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-400">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 ml-1">กรอกเลขบัญชี 10-12 หลัก</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ── ฝั่งขวา: สรุป ─────────────────────────── */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 rounded-2xl border border-slate-800 bg-slate-900 p-7 shadow-2xl">
              <h2 className="mb-6 text-xl font-bold">สรุปคำสั่งซื้อ</h2>

              <div className="space-y-4">
                {/* ชื่อสินค้า */}
                <div className="flex justify-between items-start gap-3">
                  <div className="space-y-1 min-w-0">
                    <p className="font-bold text-lg text-slate-100 truncate">{checkoutProduct.name}</p>
                    <p className="text-sm text-slate-500">หมวดหมู่: เกมออนไลน์</p>
                  </div>
                  <p className="font-bold text-lg text-white whitespace-nowrap">฿{total.toLocaleString()}</p>
                </div>

                <div className="h-px bg-slate-800"></div>

                {/* รายละเอียด */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">ช่องทางชำระ</span>
                    <span className="text-white font-medium">{paymentMethod}</span>
                  </div>

                  {selectedBank && paymentMethod === "ธนาคาร" && selectedBankData && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">ธนาคารที่เลือก</span>
                      <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                        <BankLogo code={selectedBankData.code} name={selectedBankData.nice_name} bg={selectedBankData.bg} size="sm" />
                        <span className="text-cyan-400 font-bold text-sm">{selectedBankData.nice_name}</span>
                      </div>
                    </div>
                  )}

                  {accountNumber && paymentMethod === "ธนาคาร" && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">เลขบัญชี</span>
                      <span className="font-mono text-white font-medium tracking-wider">{accountNumber}</span>
                    </div>
                  )}
                </div>

                <div className="h-px bg-slate-800"></div>

                {/* ยอดรวม */}
                <div className="flex justify-between items-end pt-1">
                  <span className="text-base font-medium text-slate-400">ยอดชำระสุทธิ</span>
                  <p className="text-4xl font-black text-cyan-400">฿{total.toLocaleString()}</p>
                </div>

                <div className="space-y-3 mt-2">

            <button
              onClick={handleStartPayment}
              className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 py-4 text-lg font-black text-black shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-cyan-500/40 active:scale-[0.98]"
              >
                ชำระเงินตอนนี้
            </button>

              <button
                        onClick={() => {
                          localStorage.removeItem("checkoutProduct");
                          navigate("/");
                        }}
                     className="w-full rounded-xl border border-red-500/30 bg-red-500/10 py-3.5 text-sm font-bold text-red-400 transition-all duration-300 hover:bg-red-500/20 hover:border-red-400/50 hover:scale-[1.01] active:scale-[0.98]"
                            >
                    ยกเลิกการสั่งซื้อ
                  </button>

                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}