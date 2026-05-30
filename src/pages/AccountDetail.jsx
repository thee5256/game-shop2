// src/pages/AccountDetail.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import freefireImg from "../../imge/Freefire.jpg";
import rovImg from "../../imge/Rov.jpg";
import codImg from "../../imge/Call of duty.jpg";
import pubgImg from "../../imge/PubG.jpg";
import valorantImg from "../../imge/Valolent.jpg";

const gameImages = {
  "Free Fire": freefireImg,
  ROV: rovImg,
  "Call of Duty Mobile": codImg,
  "PUBG Mobile": pubgImg,
  Valorant: valorantImg,
};

const gameColors = {
  "Free Fire": "#ff6b00",
  ROV: "#e63946",
  "Call of Duty Mobile": "#4a9eff",
  "PUBG Mobile": "#f5a623",
  Valorant: "#ff4655",
};

const badgeColors = {
  ขายดี: "bg-cyan-500 text-black",
  ของแรร์: "bg-purple-500 text-white",
  ของดี: "bg-blue-500 text-white",
  หายาก: "bg-red-500 text-white",
  เทพจัด: "bg-orange-500 text-black",
  ยอดนิยม: "bg-pink-500 text-white",
  ใหม่: "bg-green-500 text-black",
};

const defaultAccounts = [
  {
    id: 101,
    game: "Free Fire",
    name: "Free Fire ไอดีเทพ EVO ครบ",
    price: 990,
    badge: "ขายดี",
    description: "มีปืน EVO และสกินหายากจำนวนมาก",
    featured: true,
  },
];

export default function AccountDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [account, setAccount] = useState(null);
  const [related, setRelated] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("gameAccounts"));
    const all = saved?.length ? saved : defaultAccounts;
    const found = all.find((a) => String(a.id) === String(id));

    if (!found) {
      navigate("/game-accounts");
      return;
    }

    setAccount(found);

    setRelated(
      all
        .filter(
          (a) =>
            a.game === found.game &&
            String(a.id) !== String(id)
        )
        .slice(0, 4)
    );

    let images = [];

    // ใช้ screenshots จาก AddAccount.jsx
    if (
      Array.isArray(found.screenshots) &&
      found.screenshots.length > 0
    ) {
      images = found.screenshots.filter(Boolean);
    }

    // รองรับ imageGallery ชื่อเก่า
    if (
      images.length === 0 &&
      Array.isArray(found.imageGallery) &&
      found.imageGallery.length > 0
    ) {
      images = found.imageGallery.filter(Boolean);
    }

    // เพิ่ม gameCover เป็นรูปแรก
    if (found.gameCover) {
      if (!images.includes(found.gameCover)) {
        images.unshift(found.gameCover);
      }
    }

    // ถ้าไม่มีรูปเลย ใช้รูป default
    if (images.length === 0 && gameImages[found.game]) {
      images = [gameImages[found.game]];
    }

    setGalleryImages(images);
    setCurrentImageIndex(0);
  }, [id, navigate]);

  const nextImage = () => {
    if (galleryImages.length <= 1) return;
    setCurrentImageIndex(
      (prev) => (prev + 1) % galleryImages.length
    );
  };

  const prevImage = () => {
    if (galleryImages.length <= 1) return;
    setCurrentImageIndex(
      (prev) =>
        (prev - 1 + galleryImages.length) %
        galleryImages.length
    );
  };

  const currentImage = useMemo(() => {
    return (
      galleryImages[currentImageIndex] ||
      account?.gameCover ||
      gameImages[account?.game] ||
      ""
    );
  }, [galleryImages, currentImageIndex, account]);

  const handleBuy = () => {
    if (!account) return;

    localStorage.setItem(
      "checkoutProduct",
      JSON.stringify({
        id: account.id,
        name: account.name,
        price: account.price,
        totalPrice: account.price,
        image: currentImage,
      })
    );

    navigate("/checkout");
  };

  if (!account) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center text-white">
        กำลังโหลด...
      </div>
    );
  }

  const gameColor =
    gameColors[account.game] || "#22d3ee";

  const badgeCls =
    badgeColors[account.badge] ||
    "bg-slate-700 text-white";

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-black/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <Link
            to="/"
            className="text-2xl font-extrabold text-cyan-400"
          >
            GameStore
          </Link>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-6 pt-6">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link to="/">หน้าแรก</Link>
          <span>/</span>
          <Link to="/game-accounts">รหัสเกม</Link>
          <span>/</span>
          <span className="text-slate-400">
            {account.name}
          </span>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* รูปสินค้า */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl aspect-video">
              {currentImage ? (
                <img
                  src={currentImage}
                  alt={account.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-8xl">
                  🎮
                </div>
              )}              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent pointer-events-none" />

              {/* Badge */}
              <div className="absolute top-4 left-4 flex gap-2">
                {account.badge && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-black shadow-lg ${badgeCls}`}
                  >
                    {account.badge}
                  </span>
                )}

                {account.featured && (
                  <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-black text-black shadow-lg">
                    ⭐ แนะนำ
                  </span>
                )}
              </div>

              {/* ปุ่มเลื่อนรูป ซ้าย-ขวา */}
              {galleryImages.length > 1 && (
                <>
                  {/* ปุ่มก่อนหน้า */}
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white text-2xl font-bold transition-all"
                  >
                    ‹
                  </button>

                  {/* ปุ่มถัดไป */}
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white text-2xl font-bold transition-all"
                  >
                    ›
                  </button>
                </>
              )}

              {/* ตัวเลขบอกตำแหน่งรูป */}
              {galleryImages.length > 1 && (
                <div className="absolute bottom-4 right-4 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-white">
                  {currentImageIndex + 1} / {galleryImages.length}
                </div>
              )}
            </div>

            {/* Thumbnail รูปย่อย */}
            {galleryImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {galleryImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                      currentImageIndex === index
                        ? "border-cyan-400 scale-105"
                        : "border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`รูปที่ ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* กล่องการันตี */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  icon: "🔒",
                  label: "ปลอดภัย",
                  sub: "100% ตรวจสอบแล้ว",
                },
                {
                  icon: "⚡",
                  label: "โอนทันที",
                  sub: "หลังชำระเงิน",
                },
                {
                  icon: "💬",
                  label: "ซัพพอร์ต",
                  sub: "ตลอด 24 ชม.",
                },
              ].map(({ icon, label, sub }) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center"
                >
                  <div className="text-2xl mb-1">{icon}</div>
                  <p className="text-xs font-bold text-white">
                    {label}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ข้อมูลสินค้า */}
          <div className="lg:col-span-7 space-y-5">
            {/* ชื่อและราคา */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: `${gameColor}25`,
                    color: gameColor,
                  }}
                >
                  {account.game}
                </span>

                {account.badge && (
                  <span
                    className={`text-xs font-black px-3 py-1 rounded-full ${badgeCls}`}
                  >
                    {account.badge}
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-black text-white leading-snug lg:text-3xl">
                {account.name}
              </h1>

              <div className="mt-5 flex items-end gap-3">
                <p
                  className="text-5xl font-black"
                  style={{ color: gameColor }}
                >
                  ฿{Number(account.price).toLocaleString()}
                </p>
                <p className="text-slate-500 mb-2 text-sm">
                  บาท
                </p>
              </div>
            </div>
                        {/* รายละเอียดสินค้า */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
              <h2 className="text-sm font-black text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span
                  className="w-1 h-4 rounded-full"
                  style={{
                    backgroundColor: gameColor,
                  }}
                />
                รายละเอียดสินค้า
              </h2>

              <p className="text-slate-300 leading-relaxed text-sm whitespace-pre-line">
                {account.description ||
                  "ไม่มีรายละเอียดเพิ่มเติม"}
              </p>
            </div>

            {/* ข้อมูลทั่วไป */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
              <h2 className="text-sm font-black text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span
                  className="w-1 h-4 rounded-full"
                  style={{
                    backgroundColor: gameColor,
                  }}
                />
                ข้อมูลทั่วไป
              </h2>

              <div className="space-y-3">
                {[
                  ["หมวดหมู่", account.game || "-"],
                  ["ประเภท", "ไอดีเกม / รหัสเกม"],
                  ["สถานะ", "พร้อมโอน"],
                  [
                    "การรับประกัน",
                    "รับประกันความถูกต้อง 100%",
                  ],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between items-center text-sm py-2 border-b border-slate-800 last:border-0"
                  >
                    <span className="text-slate-500">
                      {label}
                    </span>
                    <span className="text-white font-medium">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* กล่องซื้อสินค้า */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
              <div className="flex justify-between items-center mb-5">
                <span className="text-slate-400 font-medium">
                  ราคารวม
                </span>
                <p
                  className="text-4xl font-black"
                  style={{ color: gameColor }}
                >
                  ฿{Number(account.price).toLocaleString()}
                </p>
              </div>

              <button
                onClick={handleBuy}
                className="w-full rounded-xl py-4 text-base font-black text-black transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                style={{
                  backgroundColor: gameColor,
                  boxShadow: `0 8px 25px ${gameColor}40`,
                }}
              >
                ซื้อสินค้าทันที →
              </button>

              <p className="mt-3 text-center text-xs text-slate-600">
                🔒 ชำระเงินปลอดภัย · รับสินค้าทันทีหลังชำระ
              </p>
            </div>
          </div>
        </div>

        {/* สินค้าที่เกี่ยวข้อง */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-black text-white mb-5">
              สินค้าอื่นในหมวด
              <span
                className="ml-2 text-sm font-bold"
                style={{ color: gameColor }}
              >
                {account.game}
              </span>
            </h2>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {related.map((item) => {
                const itemColor =
                  gameColors[item.game] || "#22d3ee";

                const itemBadgeCls =
                  badgeColors[item.badge] ||
                  "bg-slate-700 text-white";

                const itemImage =
                  item.gameCover ||
                  gameImages[item.game];

                return (
                  <Link
                    key={item.id}
                    to={`/account/${item.id}`}
                    className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
                  >
                    <div className="relative h-32 overflow-hidden">
                      {itemImage ? (
                        <img
                          src={itemImage}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-slate-800 text-4xl">
                          🎮
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />

                      {item.badge && (
                        <span
                          className={`absolute top-2 left-2 rounded-full px-2 py-0.5 text-[9px] font-black ${itemBadgeCls}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-3 flex flex-col flex-1">
                      <p
                        className="text-[9px] font-black uppercase tracking-wider mb-1"
                        style={{ color: itemColor }}
                      >
                        {item.game}
                      </p>

                      <p className="text-xs font-bold text-white line-clamp-2 leading-snug flex-1">
                        {item.name}
                      </p>

                      <p
                        className="text-base font-black mt-2"
                        style={{ color: itemColor }}
                      >
                        ฿{Number(item.price).toLocaleString()}
                      </p>
                    </div>

                    <div
                      className="h-0.5 w-full opacity-50"
                      style={{
                        backgroundColor: itemColor,
                      }}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-12 py-8 text-center text-sm text-slate-600">
        © 2026 GAMESTORE555 · ร้านขายรหัสเกมออนไลน์ที่เชื่อถือได้
      </footer>
    </div>
  );
}