// src/pages/Home.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

import logo from "../../imge/Logo-game-store.png";
import otherGameLogo from "../../imge/Logo-OtherGame.png";
import freefireImg   from "../../imge/Freefire.jpg";
import rovImg        from "../../imge/Rov.jpg";
import codImg        from "../../imge/Call of duty.jpg";
import pubgImg       from "../../imge/PubG.jpg";
import valorantImg   from "../../imge/Valolent.jpg";

const gameImages = {
  "Free Fire":           freefireImg,
  "ROV":                 rovImg,
  "Call of Duty Mobile": codImg,
  "PUBG Mobile":         pubgImg,
  "Valorant":            valorantImg,
};

const gameColors = {
  "Free Fire":           "#ff6b00",
  "ROV":                 "#e63946",
  "Call of Duty Mobile": "#4a9eff",
  "PUBG Mobile":         "#f5a623",
  "Valorant":            "#ff4655",
};

const badgeColors = {
  "ขายดี":   "bg-cyan-500 text-black",
  "ของแรร์": "bg-purple-500 text-white",
  "ของดี":   "bg-blue-500 text-white",
  "หายาก":  "bg-red-500 text-white",
  "เทพจัด":  "bg-orange-500 text-black",
  "ยอดนิยม": "bg-pink-500 text-white",
  "ใหม่":    "bg-green-500 text-black",
};

const defaultFeatured = [
  { id: 101, game: "Free Fire",           name: "Free Fire ไอดีเทพ EVO ครบ",       price: 990,  badge: "ขายดี",   description: "มีปืน EVO และสกินหายากจำนวนมาก",        featured: true },
  { id: 104, game: "PUBG Mobile",         name: "PUBG Mobile ไอดีมี X-Suit",       price: 4590, badge: "หายาก",  description: "มีชุด X-Suit และสกินปืนครบ",             featured: true },
  { id: 103, game: "Valorant",            name: "Valorant ไอดีมีสกิน Vandal",      price: 2590, badge: "ของดี",   description: "มีสกินพรีเมียมหลายชุด พร้อมแรงค์สูง",   featured: true },
  { id: 105, game: "Call of Duty Mobile", name: "CODM ไอดีมี Mythic หลายปืน",     price: 3990, badge: "เทพจัด", description: "มี Mythic และ Legendary จำนวนมาก",      featured: true },
];

const defaultReviews = [
  { id: 1, name: "คุณแบงค์", game: "Free Fire",   stars: 5, text: "ได้รหัสเร็วมาก ไม่ถึง 2 นาที ราคาถูกกว่าที่อื่นด้วย แนะนำเลย!", avatar: "🧑", date: "12 พ.ค. 2026" },
  { id: 2, name: "คุณมิ้น",  game: "ROV",          stars: 5, text: "ซื้อหลายครั้งแล้ว ไม่มีปัญหาเลย ระบบดีมาก ติดต่อง่าย",          avatar: "👩", date: "10 พ.ค. 2026" },
  { id: 3, name: "คุณต้อง",  game: "PUBG Mobile",  stars: 5, text: "ไอดีตรงปก สกินครบตามที่บอก คุ้มมากๆ จะกลับมาซื้ออีกแน่นอน",    avatar: "👦", date: "8 พ.ค. 2026"  },
  { id: 4, name: "คุณฝน",    game: "Valorant",     stars: 5, text: "ปลอดภัย ไม่โดนแบน รหัสได้ทันที พนักงานใจดีมากค่ะ",             avatar: "👧", date: "5 พ.ค. 2026"  },
];

const categories = [
  { name: "FREE FIRE",    subtitle: "เติมเพชร ฟีฟาย",  image: freefireImg, link: "/product/freefire/1", color: "#ff6b00" },
  { name: "ROV",          subtitle: "เติมคูปอง ROV",    image: rovImg,      link: "/product/rov/2", color: "#e63946" },
  { name: "CALL OF DUTY", subtitle: "COD POINTS",       image: codImg,      link: "/product/3", color: "#4a9eff" },
  { name: "PUBG MOBILE",  subtitle: "เติม UC PUBG",     image: pubgImg,     link: "/product/4", color: "#f5a623" },
  { name: "VALORANT",     subtitle: "เติม VP VALORANT", image: valorantImg, link: "/product/5", color: "#ff4655" },
];

const features = [
  { icon: "⚡", title: "รับรหัสทันที",  desc: "ระบบอัตโนมัติ 1–5 นาที" },
  { icon: "🛡️", title: "ปลอดภัย 100%", desc: "มีระบบยืนยันทุกรายการ"   },
  { icon: "🎧", title: "บริการ 24 ชม.", desc: "ทีมงานพร้อมช่วยเหลือ"    },
  { icon: "💰", title: "ราคาถูกที่สุด", desc: "ถูกกว่าทุกช่องทาง"       },
];

const faqs = [
  { q: "ได้รับสินค้าเร็วแค่ไหน?",           a: "ระบบส่งอัตโนมัติภายใน 1–5 นาทีหลังชำระเงินสำเร็จ ไม่ต้องรอแอดมิน"              },
  { q: "ชำระเงินด้วยอะไรได้บ้าง?",           a: "รองรับ PromptPay, TrueMoney Wallet และโอนผ่านธนาคารทุกแห่ง"                    },
  { q: "ซื้อแล้วปลอดภัยไหม? จะโดนแบนไหม?", a: "ปลอดภัย 100% ทุกรายการผ่านระบบตรวจสอบ ไม่มีการแชร์ข้อมูลให้บุคคลที่สาม"      },
  { q: "หากไม่ได้รับสินค้าต้องทำอย่างไร?",  a: "ติดต่อแอดมินผ่าน Line หรือ Facebook ได้เลย ทีมงานพร้อมช่วยเหลือตลอด 24 ชม." },
  { q: "สามารถคืนเงินได้ไหม?",              a: "หากสินค้าไม่ตรงตามที่ระบุ ยินดีคืนเงินหรือเปลี่ยนสินค้าให้ทันที"              },
];

export default function Home() {
  const [featuredAccounts, setFeaturedAccounts] = useState([]);
  const [openFaq,          setOpenFaq]          = useState(null);
  const [reviews,          setReviews]          = useState([]);
  const [reviewForm,       setReviewForm]       = useState({ name: "", game: "", stars: 5, text: "" });
  const [reviewSent,       setReviewSent]       = useState(false);
  const [hoverStar,        setHoverStar]        = useState(0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("gameAccounts")) || [];
      const featured = saved.filter((a) => a.featured).slice(0, 4);
      setFeaturedAccounts(featured.length >= 2 ? featured : defaultFeatured);
    } catch {
      setFeaturedAccounts(defaultFeatured);
    }
  }, []);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("siteReviews")) || [];
      setReviews(saved.length ? [...saved, ...defaultReviews] : defaultReviews);
    } catch {
      setReviews(defaultReviews);
    }
  }, []);

  const avgStars = reviews.length
    ? (reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(1)
    : "5.0";

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.name.trim() || !reviewForm.text.trim()) return;

    const newReview = {
      id:     Date.now(),
      name:   reviewForm.name.trim(),
      game:   reviewForm.game || "ทั่วไป",
      stars:  reviewForm.stars,
      text:   reviewForm.text.trim(),
      avatar: avatars[Math.floor(Math.random() * avatars.length)],
      date:   new Date().toLocaleDateString("th-TH", { year: "numeric", month: "short", day: "numeric" }),
    };

    const saved   = JSON.parse(localStorage.getItem("siteReviews")) || [];
    const updated = [newReview, ...saved];
    localStorage.setItem("siteReviews", JSON.stringify(updated));
    setReviews([newReview, ...reviews]);
    setReviewForm({ name: "", game: "", stars: 5, text: "" });
    setReviewSent(true);
    setTimeout(() => setReviewSent(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl opacity-80" style={{ animation: "softPulse 10s ease-in-out infinite" }} />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl opacity-80" style={{ animation: "softPulse 12s ease-in-out infinite alternate" }} />
        <div className="absolute bottom-0 left-1/2 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-3xl opacity-80" style={{ animation: "softPulse 14s ease-in-out infinite alternate" }} />
      </div>

      <style>{`
        @keyframes slideInDown {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slideInUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes softPulse {
          0%, 100% { transform: scale(1); opacity: 0.75; }
          50% { transform: scale(1.03); opacity: 0.92; }
        }
        @keyframes scaleGlow {
          0%, 100% { transform: scale(1); filter: brightness(1); }
          50% { transform: scale(1.06); filter: brightness(1.08); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
          @keyframes shineUp {
          0% {
            transform: translateY(100%);
            opacity: 0;
          }
          20% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-120%);
            opacity: 0;
          }
        }
      `}</style>

      <Header />

      {/* ══════════════ HERO ══════════════ */}
      <section className="relative mx-auto max-w-7xl px-6 pt-12 pb-8">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl opacity-80" style={{ animation: "softPulse 10s ease-in-out infinite" }} />
          <div className="absolute top-32 right-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl opacity-80" style={{ animation: "softPulse 12s ease-in-out infinite alternate" }} />
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-900/80 via-[#0a1428] to-slate-950/80 shadow-2xl backdrop-blur-xl">
          <div className="pointer-events-none absolute inset-0 opacity-40"
            style={{ backgroundImage: "radial-gradient(circle, rgba(34,211,238,0.2) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
          <div className="grid items-center lg:grid-cols-2 gap-8">
            <div className="relative p-10 lg:p-16 z-10">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-500/40 bg-cyan-500/15 px-4 py-2 text-xs font-black text-cyan-300 mb-8 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                🔥 เปิดบริการ 24 ชั่วโมง
              </div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                ซื้อรหัสเกม
                <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-cyan-200 to-blue-400 bg-clip-text text-transparent drop-shadow-lg">
                  ได้ทันที 24 ชั่วโมง
                </span>
              </h2>
              <p className="mt-6 text-lg text-slate-300 leading-relaxed font-medium">
                🚀 รวดเร็ว | 🛡️ ปลอดภัย | 💯 มั่นใจ ได้รหัส 100%<br />
                <span className="text-slate-400 text-base">ระบบอัตโนมัติ ไม่ต้องรอ ไม่ต้องติดต่อแอดมิน</span>
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["⚡ รับทันที","🛡️ ปลอดภัย","🎧 24 ชม.","💰 ราคาถูก"].map((f) => (
                  <span key={f} className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-bold text-cyan-200 backdrop-blur-sm">
                    {f}
                  </span>
                ))}
              </div>
              <Link to="/game-accounts" className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-500 px-10 py-4 text-lg font-black shadow-2xl shadow-cyan-500/40 transition-all hover:scale-105 hover:shadow-cyan-500/60 active:scale-95 text-black">
                เลือกซื้อสินค้าเลย
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                </svg>
              </Link>
            </div>
            <div className="relative flex items-center justify-center p-6 lg:p-8 min-h-[450px] z-10">

  {/* รูปใหญ่ขึ้น */}
  <div className="relative w-full max-w-[900px] overflow-hidden rounded-3xl">

    <img
      src={otherGameLogo}
      alt="Games"
      className="
        w-full
        h-auto
        object-contain
        drop-shadow-2xl
        drop-shadow-cyan-500/40
      "
    />

    {/* เอฟเฟกต์เงาวิ่งจากล่างขึ้นบน */}
    <div
      className="
        absolute
        inset-0
        pointer-events-none
        overflow-hidden
      "
    >
      <div
        className="
          absolute
          left-[-30%]
          w-[160%]
          h-[40%]
          bg-gradient-to-t
          from-transparent
          via-white/30
          to-transparent
          rotate-[-15deg]
        "
        style={{
          animation: "shineUp 4s linear infinite",
          filter: "blur(20px)"
        }}
      />
    </div>

  </div>

</div>
          </div>
        </div>
      </section>

      {/* ══════════════ FEATURES ══════════════ */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {features.map(({ icon, title, desc }, idx) => (
            <div key={title} className="group relative rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-slate-900 p-6 text-center hover:border-cyan-400/60 hover:from-cyan-500/20 transition-all duration-300 backdrop-blur-sm overflow-hidden"
              style={{ animation: `scaleIn 0.6s ease-out ${idx * 0.1}s both` }}>
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-600/0 group-hover:from-cyan-500/5 group-hover:to-blue-600/5 transition-all duration-300" />
              <div className="relative z-10 text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">{icon}</div>
              <p className="font-black text-white text-sm">{title}</p>
              <p className="mt-2 text-xs text-slate-400 group-hover:text-slate-300 transition-colors">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ CATEGORIES ══════════════ */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-4xl md:text-5xl font-black">🎮 หมวดหมู่เกม</h3>
            <p className="text-slate-400 text-sm mt-2">เลือกเกมที่คุณต้องการเติมเงินได้เลย</p>
          </div>
          <Link to="/game-accounts" className="hidden sm:flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors hover:translate-x-1">
            ดูทั้งหมด
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((item, idx) => (
            <Link key={item.name} to={item.link}
              className="group relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-slate-900/60 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 backdrop-blur-sm"
              style={{ animation: `slideInUp 0.6s ease-out ${idx * 0.1}s both` }}>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950 z-10" />
              <div className="overflow-hidden h-48">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125 group-hover:brightness-125" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-60 transition-all" />
              <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                <h4 className="text-lg font-extrabold text-white group-hover:text-cyan-200 transition-colors">{item.name}</h4>
                <p className="text-xs text-slate-300 mt-1">{item.subtitle}</p>
                <div className="mt-3.5 flex items-center gap-1.5 text-xs font-bold text-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-1 group-hover:translate-y-0">
                  เติมเงินเลย
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                  </svg>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ borderColor: item.color + "40" }} />
            </Link>
          ))}
        </div>
      </section>

      {/* ══════════════ ไอดีแนะนำ ══════════════ */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-1.5 h-8 rounded-full bg-gradient-to-b from-yellow-400 to-yellow-500" />
              <h3 className="text-4xl md:text-5xl font-black"> ไอดีแนะนำ</h3>
            </div>
            <p className="text-slate-400 text-sm">ไอดีคัดพิเศษ ตรวจสอบแล้ว พร้อมโอนทันที</p>
          </div>
          <Link to="/game-accounts" className="hidden sm:flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors hover:translate-x-1">
            ดูทั้งหมด
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {featuredAccounts.map((account, idx) => {
            const gameColor  = gameColors[account.game]  || "#22d3ee";
            const badgeCls   = badgeColors[account.badge] || "bg-slate-700 text-white";
            const coverImage = account.gameCover || gameImages[account.game];
            return (
              <Link key={account.id} to={`/account/${account.id}`}
                className="group relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-slate-900/60 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20 hover:border-cyan-400/50 flex flex-col backdrop-blur-sm"
                style={{ animation: `slideInUp 0.6s ease-out ${idx * 0.1}s both` }}>
                <div className="relative overflow-hidden h-44 bg-gradient-to-br from-slate-800 to-slate-900">
                  {coverImage
                    ? <img src={coverImage} alt={account.game} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125 group-hover:brightness-125" />
                    : <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-700 to-slate-800 text-5xl">🎮</div>
                  }
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent group-hover:via-slate-950/20 transition-all" />
                  {account.badge && (
                    <span className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-black shadow-lg transition-all group-hover:scale-110 ${badgeCls}`}>
                      {account.badge}
                    </span>
                  )}
                  <span className="absolute top-3 right-3 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-300 px-2.5 py-1 text-[10px] font-black text-slate-900 shadow-lg">
                    ⭐ แนะนำ
                  </span>
                </div>
                <div className="flex flex-col flex-1 p-5">
                  <p className="text-[10px] font-black uppercase tracking-widest mb-2 transition-colors" style={{ color: gameColor }}>
                    {account.game}
                  </p>
                  <h4 className="line-clamp-2 text-sm font-bold text-white leading-snug min-h-[40px] group-hover:text-cyan-200 transition-colors">{account.name}</h4>
                  <p className="mt-2 line-clamp-2 text-xs text-slate-400 group-hover:text-slate-300 leading-relaxed min-h-[32px] transition-colors">{account.description}</p>
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-800 group-hover:border-cyan-500/30 transition-colors">
                    <p className="text-lg font-black transition-colors" style={{ color: gameColor }}>฿{Number(account.price || 0).toLocaleString()}</p>
                    <span className="text-xs font-bold text-slate-500 group-hover:text-cyan-300 transition-all transform group-hover:translate-x-1">ดูรายละเอียด →</span>
                  </div>
                </div>
                <div className="h-1 w-full opacity-0 group-hover:opacity-100 transition-all" style={{ background: `linear-gradient(90deg, ${gameColor}00, ${gameColor}ff, ${gameColor}00)` }} />
              </Link>
            );
          })}
        </div>

        <div className="mt-7 text-center">
          <Link to="/game-accounts"
            className="inline-flex items-center gap-2 rounded-2xl border border-cyan-500/30 bg-cyan-500/5 px-8 py-3.5 text-sm font-black text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400/50 transition-all">
            ดูไอดีเกมทั้งหมด
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* ══════════════ CTA Banner ══════════════ */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="relative overflow-hidden rounded-3xl border border-cyan-500/40 bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-purple-600/20 p-12 text-center backdrop-blur-xl shadow-2xl shadow-cyan-500/20">
          <div className="pointer-events-none absolute inset-0 opacity-30"
            style={{ backgroundImage: "radial-gradient(circle, rgba(34,211,238,0.3) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
          <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity" style={{
            background: "radial-gradient(circle at 50% 50%, rgba(34,211,238,0.1) 0%, transparent 70%)"
          }} />
          <h3 className="relative text-3xl md:text-5xl font-black">พร้อมเติมเกมแล้วหรือยัง? 🎮</h3>
          <p className="relative mt-3 text-slate-300 text-lg">สมัครสมาชิกวันนี้ รับส่วนลดพิเศษสำหรับสมาชิกใหม่</p>
          <div className="relative mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/game-accounts" className="rounded-xl bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-500 px-10 py-4 font-black text-black hover:scale-105 transition-all shadow-lg shadow-cyan-500/40 hover:shadow-cyan-500/60 text-center">
              เลือกสินค้าเลย
            </Link>
            <Link to="/register" className="rounded-xl border-2 border-cyan-400/50 bg-cyan-400/10 px-10 py-4 font-bold text-white hover:border-cyan-300 hover:bg-cyan-400/20 transition-all text-center backdrop-blur-sm">
              สมัครสมาชิก
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer className="border-t border-cyan-500/20 mt-12 bg-gradient-to-b from-transparent to-slate-950/50">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid gap-10 sm:grid-cols-3">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src={logo} alt="Logo" className="h-12 w-12 rounded-lg object-cover border border-cyan-500/30 shadow-lg shadow-cyan-500/20" />
                <span className="text-xl font-extrabold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">GAMESTORE555</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">ร้านขายรหัสเกมออนไลน์ ระบบอัตโนมัติ รับรหัสทันที ปลอดภัย 100%</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4 text-lg">ลิงก์ด่วน</h4>
              <div className="space-y-3">
                {[
                ["หน้าแรก","/"],
                ["สินค้า","/game-accounts"],
                ["สุ่มรางวัล","/spin"],
                ["วิธีสั่งซื้อ","/how-to-order"],
                ["ติดต่อเรา","/contact"]
                ].map(([label, href]) => (
                  <Link key={href} to={href} className="block text-sm text-slate-400 hover:text-cyan-400 transition-colors font-medium">{label}</Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4 text-lg">ติดต่อเรา</h4>
              <div className="space-y-3 text-sm text-slate-400">
                <p className="hover:text-cyan-400 transition-colors">📱 Line: @gamestore555</p>
                <p className="hover:text-cyan-400 transition-colors">💬 Facebook: GAMESTORE555</p>
                <p className="hover:text-cyan-400 transition-colors">📧 Email: support@gamestore555.com</p>
                <p className="text-cyan-400 font-semibold">⏰ บริการ: 24 ชั่วโมง</p>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-cyan-500/20 pt-8 text-center text-xs text-slate-600">
            <p>© 2026 GAMESTORE555. All rights reserved. | ร้านขายรหัสเกมออนไลน์ที่เชื่อถือได้</p>
          </div>
        </div>
      </footer>

    </div>
  );
}