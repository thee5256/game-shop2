// src/pages/GameAccountsPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import Header from "../components/Header";

import freefireImg from "../../imge/Freefire.jpg";
import rovImg from "../../imge/Rov.jpg";
import codImg from "../../imge/Call of duty.jpg";
import pubgImg from "../../imge/PubG.jpg";
import valorantImg from "../../imge/Valolent.jpg";

const GAME_TAGS_KEY = "gameTags";
const GAME_IMAGES_KEY = "gameTagImages";

// รูป default
const defaultGameImages = {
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
  {
    id: 102,
    game: "ROV",
    name: "ROV ไอดีมีสกิน Limited",
    price: 1490,
    badge: "ของแรร์",
    description: "ฮีโร่ครบ สกินเยอะ พร้อมเล่นได้ทันที",
    featured: false,
  },
  {
    id: 103,
    game: "Valorant",
    name: "Valorant ไอดีมีสกิน Vandal",
    price: 2590,
    badge: "ของดี",
    description: "มีสกินพรีเมียมหลายชุด พร้อมแรงค์สูง",
    featured: false,
  },
  {
    id: 104,
    game: "PUBG Mobile",
    name: "PUBG Mobile ไอดีมี X-Suit",
    price: 4590,
    badge: "หายาก",
    description: "มีชุด X-Suit และสกินปืนครบ",
    featured: true,
  },
  {
    id: 105,
    game: "Call of Duty Mobile",
    name: "CODM ไอดีมี Mythic หลายปืน",
    price: 3990,
    badge: "เทพจัด",
    description: "มี Mythic และ Legendary จำนวนมาก",
    featured: false,
  },
  {
    id: 106,
    game: "Free Fire",
    name: "Free Fire ไอดีมีสกิน Bundle ครบ",
    price: 1590,
    badge: "ยอดนิยม",
    description: "Bundle ครบทุกซีซั่น พร้อม EVO หลายชิ้น",
    featured: false,
  },
];

const badgeColors = {
  ขายดี: "bg-cyan-500 text-black",
  ของแรร์: "bg-purple-500 text-white",
  ของดี: "bg-blue-500 text-white",
  หายาก: "bg-red-500 text-white",
  เทพจัด: "bg-orange-500 text-black",
  ยอดนิยม: "bg-pink-500 text-white",
};

export default function GameAccountsPage() {
  const [accounts, setAccounts] = useState([]);
  const [selectedGame, setSelectedGame] = useState("ทั้งหมด");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  // โหลด accounts
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("gameAccounts"));

    setAccounts(saved?.length ? saved : defaultAccounts);
  }, []);

  // โหลดหมวดเกม
  const customGameTags = useMemo(() => {
    return JSON.parse(localStorage.getItem(GAME_TAGS_KEY)) || [];
  }, []);

  // โหลดรูปจาก admin
  const customGameImages = useMemo(() => {
    return JSON.parse(localStorage.getItem(GAME_IMAGES_KEY)) || {};
  }, []);

  // รวมรูปเกมแบบแก้บัค
  const gameImageMap = useMemo(() => {
    // เริ่มจาก default
    const map = {
      ...defaultGameImages,
    };

    // เพิ่มรูป custom
    Object.entries(customGameImages).forEach(([gameName, image]) => {
      if (image) {
        map[gameName] = image;
      }
    });

    // ใช้ gameCover เฉพาะเกมใหม่
    accounts.forEach((a) => {
      const isDefaultGame = defaultGameImages[a.game];

      if (
        a.game &&
        !isDefaultGame &&
        !map[a.game] &&
        a.gameCover
      ) {
        map[a.game] = a.gameCover;
      }
    });

    return map;
  }, [accounts, customGameImages]);

  // รวมหมวดเกม
  const gameCategories = useMemo(() => {
    const all = [
      ...new Set([
        ...Object.keys(defaultGameImages),
        ...customGameTags,
        ...accounts.map((a) => a.game).filter(Boolean),
      ]),
    ];

    return ["ทั้งหมด", ...all];
  }, [accounts, customGameTags]);

  // filter
  const filteredAccounts = useMemo(() => {
    let list = accounts;

    if (selectedGame !== "ทั้งหมด") {
      list = list.filter((a) => a.game === selectedGame);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();

      list = list.filter(
        (a) =>
          a.name?.toLowerCase().includes(q) ||
          a.description?.toLowerCase().includes(q)
      );
    }

    return [...list].sort((a, b) => {
      if (sortBy === "featured") {
        return Number(b.featured || 0) - Number(a.featured || 0);
      }

      if (sortBy === "price_asc") {
        return (a.price || 0) - (b.price || 0);
      }

      if (sortBy === "price_desc") {
        return (b.price || 0) - (a.price || 0);
      }

      return 0;
    });
  }, [accounts, selectedGame, searchQuery, sortBy]);

  const gameCount = (game) =>
    game === "ทั้งหมด"
      ? accounts.length
      : accounts.filter((a) => a.game === game).length;

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute top-0 right-1/4 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-14">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold text-cyan-400">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              อัปเดตสินค้าทุกวัน
            </div>

            <h1 className="text-5xl font-black leading-tight lg:text-6xl">
              รวมรหัสเกม
              <span className="mt-1 block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                และไอดีเทพ
              </span>
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-slate-400">
              เลือกเกมที่คุณสนใจ แล้วดูเฉพาะไอดีเกมในหมวดนั้นได้ทันที
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-200">
            เลือกเกมที่สนใจ
          </h2>

          <span className="rounded-full border border-slate-700 bg-slate-900 px-4 py-1.5 text-xs font-bold text-slate-400">
            พบ {filteredAccounts.length} รายการ
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {gameCategories.map((game) => {
            const isActive = selectedGame === game;
            const image = gameImageMap[game];
            const color = gameColors[game] || "#22d3ee";
            const count = gameCount(game);

            return (
              <button
                key={game}
                onClick={() => setSelectedGame(game)}
                className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isActive
                    ? "scale-[1.04] shadow-xl border-opacity-80"
                    : "border-slate-700 hover:-translate-y-0.5 hover:border-slate-500"
                }`}
                style={
                  isActive
                    ? {
                        borderColor: color,
                        boxShadow: `0 0 20px ${color}40`,
                      }
                    : {}
                }
              >
                {/* ✅ ติ๊กถูก */}
                {isActive && (
                  <div className="absolute right-2 top-2 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-black text-black shadow-lg">
                    ✓
                  </div>
                )}

                {game === "ทั้งหมด" ? (
                  <div className="flex h-24 items-center justify-center bg-gradient-to-br from-cyan-500 to-blue-700">
                    <span className="text-4xl">🎮</span>
                  </div>
                ) : image ? (
                  <div className="relative h-24 overflow-hidden">
                    <img
                      src={image}
                      alt={game}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-black/20" />
                  </div>
                ) : (
                  <div className="flex h-24 items-center justify-center bg-slate-800 text-4xl">
                    🎮
                  </div>
                )}

                <div
                  className={`px-2 py-2.5 text-center text-xs font-bold ${
                    isActive
                      ? "text-white"
                      : "bg-slate-900 text-slate-300"
                  }`}
                  style={isActive ? { backgroundColor: color } : {}}
                >
                  <div className="truncate">{game}</div>

                  <div
                    className={`mt-0.5 text-[10px] ${
                      isActive ? "text-white/70" : "text-slate-500"
                    }`}
                  >
                    {count} รายการ
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search */}
      <section className="mx-auto max-w-7xl px-6 pb-7">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            placeholder="ค้นหาไอดีเกม..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
          >
            <option value="featured">แนะนำก่อน</option>
            <option value="price_asc">ราคาต่ำ</option>
            <option value="price_desc">ราคาสูง</option>
          </select>
        </div>
      </section>

      {/* Products */}
      <main className="mx-auto max-w-7xl px-6 pb-16">
        {filteredAccounts.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 py-20 text-center">
            <div className="mb-4 text-5xl">🔍</div>

            <p className="text-lg font-bold text-slate-300">
              ไม่พบสินค้าที่ตรงกัน
            </p>

            <p className="mt-1 text-sm text-slate-500">
              ลองเปลี่ยนคำค้นหาหรือเลือกหมวดหมู่อื่น
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filteredAccounts.map((account) => {
              const gameColor =
                gameColors[account.game] || "#22d3ee";

              const badgeCls =
                badgeColors[account.badge] ||
                "bg-slate-700 text-white";

              const coverImage =
                account.gameCover || gameImageMap[account.game];

              return (
                <div
                  key={account.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  {/* รูป */}
                  <div className="relative h-36 overflow-hidden">
                    {coverImage ? (
                      <img
                        src={coverImage}
                        alt={account.game}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-slate-800 text-5xl">
                        🎮
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />

                    <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
                      {account.badge && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-black shadow ${badgeCls}`}
                        >
                          {account.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-4">
                    <p
                      className="mb-1.5 text-[10px] font-black uppercase tracking-widest"
                      style={{ color: gameColor }}
                    >
                      {account.game}
                    </p>

                    <h2 className="line-clamp-2 min-h-[40px] text-sm font-bold leading-snug text-white">
                      {account.name}
                    </h2>

                    <p className="mt-2 line-clamp-2 min-h-[32px] text-xs leading-relaxed text-slate-400">
                      {account.description}
                    </p>

                    <div className="mt-auto pt-4">
                      <p
                        className="text-2xl font-black"
                        style={{ color: gameColor }}
                      >
                        ฿{Number(account.price || 0).toLocaleString()}
                      </p>

                      <Link
                        to={`/account/${account.id}`}
                        className="mt-3 block rounded-xl py-2.5 text-center text-sm font-black text-black transition-all hover:scale-[1.02]"
                        style={{ backgroundColor: gameColor }}
                      >
                        ดูรายละเอียด →
                      </Link>
                    </div>
                  </div>

                  <div
                    className="h-0.5 w-full opacity-60"
                    style={{ backgroundColor: gameColor }}
                  />
                </div>
              );
            })}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-600">
        © 2026 GAMESTORE555
      </footer>
    </div>
  );
}