// src/pages/ProductDetail.jsx
import React, { useMemo, useState, useRef, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";

/* ───────── FREE FIRE ───────── */
import diamond1 from "../../imge/Fdaimond1.jpg";
import diamond2 from "../../imge/Fdaimond2.jpg";
import diamond3 from "../../imge/Fdaimond3.jpg";
import diamond4 from "../../imge/Fdaimond4.jpg";
import diamond5 from "../../imge/Fdaimond5.jpg";
import diamond6 from "../../imge/Fdaimond6.jpg";

/* ───────── ROV ───────── */
import cuponrov1 from "../../imge/cuponrov9.png";
import cuponrov2 from "../../imge/cuponrov35.png";
import cuponrov3 from "../../imge/cuponrov99.png";
import cuponrov4 from "../../imge/cuponrov251.jpg";
import cuponrov5 from "../../imge/cuponrov396.jpg";
import cuponrov6 from "../../imge/cuponrov683.jpg";
import cuponrov7 from "../../imge/cuponrov1751.jpg";
import cuponrov8 from "../../imge/cuponrov3595.jpg";
import cuponrov9 from "../../imge/cuponrov877.jpg";
/*----------logogame-----------*/
import rovLogo from "../../imge/Rov.jpg";
import pubgLogo from "../../imge/PubG.jpg";
import valorantLogo from "../../imge/Valolent.jpg";
import codLogo from "../../imge/Call of duty.jpg";
import freefireLogo from "../../imge/Freefire.jpg";


/* ═══════════════════════════════
   GAME CONFIG
═══════════════════════════════ */
const gameConfigs = {
 freefire: {
  name: "Free Fire",
  logo: freefireLogo,
  label: "FREE FIRE DIAMOND",
  color: "cyan",
  description: "เติมเพชร Free Fire ระบบอัตโนมัติ ได้รับภายใน 1–5 นาที",
},

rov: {
  name: "ROV",
  logo: rovLogo,
  label: "ROV COUPON",
  color: "red",
  description: "เติมคูปอง ROV ระบบอัตโนมัติ ได้รับภายใน 1–5 นาที",
},
  pubg: {
    name: "PUBG Mobile",
    logo: pubgLogo,
  },

  valorant: {
    name: "Valorant",
    logo: valorantLogo,
  },

  cod: {
    name: "Call Of Duty",
    logo: codLogo,
  },
};

const gameRoutes = {
  "Free Fire": "freefire",
  "ROV": "rov",
  "PUBG Mobile": "pubg",
  "Valorant": "valorant",
  "Call Of Duty": "cod",
};

const gameLogos = {
  "ROV": rovLogo,
  "Free Fire": freefireLogo,
  "PUBG Mobile": pubgLogo,
  "Valorant": valorantLogo,
  "Call Of Duty": codLogo,
};

const slugifyGame = (name) =>
  name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

const getDisplayNameFromRoute = (route, adminGames) => {
  const defaultName = Object.entries(gameRoutes).find(([, value]) => value === route)?.[0];
  if (defaultName) return defaultName;
  return adminGames.find((name) => slugifyGame(name) === route) || Object.keys(gameRoutes)[0];
};

const getGameIcon = (gameName) =>
  localStorage.getItem(`gameIcon_${gameName}`) || gameLogos[gameName] || null;

const getUnitLabel = (gameName) => {
  if (gameName === "ROV") return "คูปอง";
  if (gameName === "Valorant") return "VP";
  if (gameName === "Call Of Duty") return "COD";
  if (gameName === "PUBG Mobile") return "UC";
  if (gameName === "Free Fire") return "เพชร";
  return "รหัส";
};

function StoreStat({ icon, title, description }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4 text-center shadow-lg shadow-slate-950/20">
      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-2xl text-cyan-300">
        {icon}
      </div>
      <p className="font-black text-sm text-white">{title}</p>
      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </div>
  );
}

export default function ProductDetail() {
  const { game = "freefire", id } = useParams();
  const navigate = useNavigate();

  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 200;

      if (direction === "left") {
        scrollRef.current.scrollLeft -= scrollAmount;
      } else {
        scrollRef.current.scrollLeft += scrollAmount;
      }
    }
  };

  const [adminGames] = useState(
    JSON.parse(localStorage.getItem("adminGames")) || []
  );

  const availableGames = useMemo(() => {
    const baseGames = Object.keys(gameRoutes);
    return [...baseGames, ...adminGames.filter((gameName) => !baseGames.includes(gameName))];
  }, [adminGames]);

  const currentGameName = getDisplayNameFromRoute(game, adminGames);
  const currentGame =
    gameConfigs[game] || {
      name: currentGameName,
      logo: getGameIcon(currentGameName) || null,
      label: currentGameName.toUpperCase(),
      description: "ซื้อรหัสเกมออนไลน์ได้ทันที",
      color: "cyan",
    };

  const currentGameIcon = currentGame.logo || getGameIcon(currentGameName);

  const adminProducts =
    JSON.parse(localStorage.getItem("adminProducts")) || [];

  const packages = useMemo(() => {
    const currentCategory = currentGame.name;
    return adminProducts
      .filter((item) => item.game === currentCategory)
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
      .map((item) => ({
        id: item.id,
        title: item.name,
        amount: item.diamonds,
        unit: getUnitLabel(item.game),
        price: item.price,
        image: item.image,
        popular: item.popular,
      }));
  }, [adminProducts, currentGame]);

  const initialPackage =
  packages.find((p) => p.id === Number(id)) ||
  packages[0] ||
  {};

  const [selectedPackageId, setSelectedPackageId] = useState(
    initialPackage.id
  );
  useEffect(() => {
  if (id) {
    setSelectedPackageId(Number(id));
  }
}, [id]);

  const [playerUid, setPlayerUid] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const selectedPackage = useMemo(() => {
    return (
      packages.find((p) => p.id === selectedPackageId) || packages[0]
    );
  }, [selectedPackageId, packages]);

  const totalPrice = (selectedPackage?.price || 0) * quantity;

  /* ───────── SELECT PACKAGE ───────── */
  const handleSelectPackage = (pkg) => {
    setSelectedPackageId(pkg.id);
    const currentRoute = gameRoutes[currentGame.name] || slugifyGame(currentGame.name);
    navigate(`/product/${currentRoute}/${pkg.id}`);
  };

  /* ───────── BUY NOW ───────── */
  const handleBuyNow = () => {
    if (!playerUid.trim()) {
      alert("กรุณากรอก UID");
      return;
    }

    localStorage.setItem(
      "checkoutProduct",
      JSON.stringify({
        id: selectedPackage.id,
        game: currentGame.name,
        name: selectedPackage.title,
        amount: selectedPackage.amount,
        unit: selectedPackage.unit,
        price: selectedPackage.price,
        quantity,
        totalPrice,
        uid: playerUid,
        image: selectedPackage.image,
      })
    );

    navigate("/checkout");
  };

  /* ───────── ADD TO CART ───────── */
  const handleAddToCart = () => {
    const existing = JSON.parse(localStorage.getItem("cart")) || [];

    existing.push({
      id: selectedPackage.id,
      game: currentGame.name,
      name: selectedPackage.title,
      amount: selectedPackage.amount,
      unit: selectedPackage.unit,
      price: selectedPackage.price,
      quantity,
      totalPrice,
      uid: playerUid,
      image: selectedPackage.image,
    });

    localStorage.setItem("cart", JSON.stringify(existing));

    setAddedToCart(true);

    setTimeout(() => {
      setAddedToCart(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden">
      {/* BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <Header />

      {/* BREADCRUMB */}
      <div className="relative mx-auto max-w-7xl px-6 pt-6">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link
            to="/"
            className="hover:text-cyan-400 transition-colors"
          >
            หน้าแรก
          </Link>

          <span>/</span>

          <span className="text-slate-400">
            {currentGame.name}
          </span>

          <span>/</span>

          <span className="text-cyan-400">
            {selectedPackage?.amount?.toLocaleString?.() || 0}
            {selectedPackage.unit}
          </span>
        </div>
      </div>

      {/* MAIN */}
     <main className="relative mx-auto max-w-[1700px] px-6 py-6">
       <div className="grid gap-6 lg:grid-cols-[700px_1fr]">
          {/* LEFT */}
          <div className="space-y-2">

                    {/* GAME SELECT */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-4 backdrop-blur-xl relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-lg">เลือกเกม</h3>
                {/* ปุ่มเลื่อนซ้าย-ขวา */}
                <div className="flex gap-2">
                  <button onClick={() => scroll('left')} className="p-2 rounded-full bg-slate-800 hover:bg-slate-700">◀</button>
                  <button onClick={() => scroll('right')} className="p-2 rounded-full bg-slate-800 hover:bg-slate-700">▶</button>
                </div>
              </div>

              <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-2 scroll-smooth scrollbar-hide">
                {availableGames.map((gameName) => {
                  const iconSrc = getGameIcon(gameName);
                  const targetRoute = gameRoutes[gameName] || slugifyGame(gameName);

                  return (
                    <button
                      key={gameName}
                      onClick={() => navigate(`/product/${targetRoute}/1`)}
                      className="flex-shrink-0">
                      <div className={`w-24 h-24 rounded-2xl border-2 flex items-center justify-center overflow-hidden ${
                        currentGame.name === gameName ? "border-cyan-400" : "border-slate-700"
                      }`}>
                        {iconSrc ? (
                          <img
                            src={iconSrc}
                            alt={gameName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-slate-950 text-[10px] text-slate-500 px-2 text-center">
                            ไม่มีรูปภาพ
                          </div>
                        )}
                      </div>
                      <p className="text-xs mt-2 font-bold text-center">{gameName}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-4 backdrop-blur-xl">
              <h3 className="font-black text-lg mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 rounded-full bg-cyan-400" />
                รายละเอียดสินค้า
              </h3>

              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  ✅ {selectedPackage?.amount?.toLocaleString?.() || 0}
                  {selectedPackage.unit} เข้าบัญชีภายใน 1–5 นาที
                </li>

                <li>
                  ✅ ระบบเติมอัตโนมัติ ไม่ต้องส่งรหัสผ่าน
                </li>

                <li>
                  ✅ รองรับทุกเซิร์ฟเวอร์ในประเทศไทย
                </li>

                <li>
                  ✅ มีระบบตรวจสอบรายการย้อนหลัง
                </li>
              </ul>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <StoreStat icon="💎" title="เติมไวภายใน 5 นาที" description="รับโค้ดหรือไอเทมเร็วทันใจ" />
              <StoreStat icon="🛡️" title="ปลอดภัย 100%" description="ไม่ต้องส่งรหัสผ่านหรือข้อมูลสำคัญ" />
              <StoreStat icon="⚡" title="สโตร์ทันสมัย" description="รายการเกมอัปเดตใหม่ตลอด" />
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-3">
            {/* TITLE */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl shadow-xl">
              <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-xs tracking-widest text-cyan-400 font-black uppercase">
                    {currentGame.label}
                  </span>
                  <h1 className="mt-2 text-4xl font-black leading-tight">
                    {selectedPackage?.amount?.toLocaleString?.() || 0}
                    {selectedPackage.unit}
                  </h1>
                </div>
                {currentGameIcon && (
                  <div className="flex items-center gap-3 rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3">
                    <img src={currentGameIcon} alt={currentGame.name} className="h-16 w-16 rounded-3xl object-cover" />
                    <div>
                      <p className="text-sm font-black text-white">ร้านรหัสเกมออนไลน์</p>
                      <p className="text-xs text-slate-400">{currentGame.name}</p>
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-3 text-slate-400 text-sm">
                {currentGame.description}
              </p>

              <div className="mt-6 flex items-end gap-3">
                <span className="text-5xl font-black text-cyan-400">
                 {selectedPackage?.amount?.toLocaleString?.() || 0}
                </span>

                <span className="text-sm text-slate-500 mb-2">
                  / แพ็ก
                </span>
              </div>
            </div>

            {/* PACKAGE SELECT */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-xl">
              <h2 className="mb-5 text-sm font-bold text-slate-300">
                เลือกแพ็ก
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {packages.map((pkg) => {
                  const isSelected =
                    selectedPackage?.id === pkg.id;

                  return (
                    <button
                      key={pkg.id}
                      onClick={() => handleSelectPackage(pkg)}
                      className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isSelected
                          ? "border-cyan-400 bg-cyan-500/10 scale-[1.03]"
                          : "border-slate-700 bg-slate-950 hover:border-slate-500"
                      }`}
                    >
                      {pkg.popular && (
                        <div className="absolute top-0 left-0 right-0 bg-cyan-400 text-black text-[10px] font-black py-1 z-10">
                          🔥 ยอดนิยม
                        </div>
                      )}

                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        className={`w-full object-cover ${
                        pkg.popular ? "h-20 mt-4" : "h-24"
                      }`}
                      />

                      <div className="p-3 text-center">
                        <p className="text-xs font-bold text-white">
                          {pkg.amount?.toLocaleString?.() || 0}
                        </p>

                        <p className="text-[11px] text-slate-400">
                          {pkg.unit}
                        </p>

                        <p className="mt-1 text-sm font-black text-cyan-400">
                          {pkg.amount?.toLocaleString?.() || 0}
                        </p>
                      </div>

                      {isSelected && (
                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-cyan-400 text-black text-[10px] font-black flex items-center justify-center">
                          ✓
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* UID */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-xl">
              <h2 className="text-sm font-bold mb-4">
                ข้อมูลการเติม
              </h2>

              <div>
                <label className="text-xs text-slate-400">
                  UID หรือข้อมูลที่ใช้เติม
                </label>

                <input
                  type="text"
                  value={playerUid}
                  onChange={(e) =>
                    setPlayerUid(e.target.value)
                  }
                  placeholder="กรอก UID ของคุณ"
                  className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-cyan-400"
                />
              </div>

              <div className="mt-5">
                <label className="text-xs text-slate-400">
                  จำนวน
                </label>

                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={() =>
                      setQuantity((q) => Math.max(1, q - 1))
                    }
                    className="w-11 h-11 rounded-xl border border-slate-700 bg-slate-950 text-lg font-black"
                  >
                    −
                  </button>

                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(
                        Math.max(1, Number(e.target.value))
                      )
                    }
                    className="flex-1 rounded-xl border border-slate-700 bg-slate-950 py-3 text-center"
                  />

                  <button
                    onClick={() =>
                      setQuantity((q) => q + 1)
                    }
                    className="w-11 h-11 rounded-xl border border-slate-700 bg-slate-950 text-lg font-black"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* TOTAL */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-xl">
              <div className="rounded-2xl border border-slate-800 bg-slate-950 px-5 py-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">
                    ยอดรวมทั้งหมด
                  </p>

                  <p className="text-xs text-slate-600 mt-1">
                    {selectedPackage?.amount?.toLocaleString?.() || 0}
                    {selectedPackage.unit} × {quantity}
                  </p>
                </div>

                <p className="text-4xl font-black text-cyan-400">
                  ฿{totalPrice.toLocaleString()}
                </p>
              </div>

              {/* BUY */}
              <button
                onClick={handleBuyNow}
                className="mt-5 w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-cyan-400 py-4 text-lg font-black text-black shadow-xl shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                ซื้อสินค้าทันที
              </button>

              {/* CART */}
              <button
                onClick={handleAddToCart}
                className={`mt-3 w-full rounded-2xl border py-4 text-sm font-bold transition-all ${
                  addedToCart
                    ? "border-green-500/30 bg-green-500/10 text-green-400"
                    : "border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500"
                }`}
              >
                {addedToCart
                  ? "✓ เพิ่มลงตะกร้าแล้ว"
                  : "เพิ่มลงตะกร้า"}
              </button>

              <p className="text-center text-xs text-slate-600 mt-4">
                🔒 ชำระเงินปลอดภัย · คืนเงินหากไม่ได้รับสินค้า
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}