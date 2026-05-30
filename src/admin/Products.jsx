// src/admin/Products.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";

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

const STORAGE_KEY       = "adminProducts";
const STORAGE_KEY_GAMES = "adminGames";

const defaultProducts = [
  { id: 1,  game: "Free Fire", diamonds: 100,  name: "100 เพชร",    price: 35,   stock: 999, image: diamond1,  popular: false, sortOrder: 1 },
  { id: 2,  game: "Free Fire", diamonds: 310,  name: "310 เพชร",    price: 99,   stock: 999, image: diamond2,  popular: false, sortOrder: 2 },
  { id: 3,  game: "Free Fire", diamonds: 520,  name: "520 เพชร",    price: 159,  stock: 999, image: diamond3,  popular: true,  sortOrder: 3 },
  { id: 4,  game: "Free Fire", diamonds: 1060, name: "1,060 เพชร",  price: 319,  stock: 999, image: diamond4,  popular: false, sortOrder: 4 },
  { id: 5,  game: "Free Fire", diamonds: 2180, name: "2,180 เพชร",  price: 639,  stock: 999, image: diamond5,  popular: false, sortOrder: 5 },
  { id: 6,  game: "Free Fire", diamonds: 5600, name: "5,600 เพชร",  price: 1599, stock: 999, image: diamond6,  popular: false, sortOrder: 6 },
  { id: 7,  game: "ROV",       diamonds: 9,    name: "9 คูปอง",     price: 9,    stock: 999, image: cuponrov1, popular: false, sortOrder: 1 },
  { id: 8,  game: "ROV",       diamonds: 35,   name: "35 คูปอง",    price: 35,   stock: 999, image: cuponrov2, popular: false, sortOrder: 2 },
  { id: 9,  game: "ROV",       diamonds: 99,   name: "99 คูปอง",    price: 99,   stock: 999, image: cuponrov3, popular: true,  sortOrder: 3 },
  { id: 10, game: "ROV",       diamonds: 251,  name: "251 คูปอง",   price: 251,  stock: 999, image: cuponrov4, popular: false, sortOrder: 4 },
  { id: 11, game: "ROV",       diamonds: 396,  name: "396 คูปอง",   price: 396,  stock: 999, image: cuponrov5, popular: false, sortOrder: 5 },
  { id: 12, game: "ROV",       diamonds: 683,  name: "683 คูปอง",   price: 683,  stock: 999, image: cuponrov6, popular: false, sortOrder: 6 },
  { id: 13, game: "ROV",       diamonds: 877,  name: "877 คูปอง",   price: 877,  stock: 999, image: cuponrov9, popular: false, sortOrder: 7 },
  { id: 14, game: "ROV",       diamonds: 1751, name: "1,751 คูปอง", price: 1751, stock: 999, image: cuponrov7, popular: false, sortOrder: 8 },
  { id: 15, game: "ROV",       diamonds: 3595, name: "3,595 คูปอง", price: 3595, stock: 999, image: cuponrov8, popular: false, sortOrder: 9 },
];

const DEFAULT_GAMES = ["Free Fire", "ROV", "PUBG Mobile", "Call of Duty Mobile", "Valorant"];

// ── Modal เพิ่ม/แก้ไขสินค้า ──────────────────────────────────
function ProductModal({ product, onSave, onClose }) {
  const [form, setForm] = useState({
    name:      product?.name      || "",
    diamonds:  product?.diamonds  || "",
    price:     product?.price     || "",
    stock:     product?.stock     || 999,
    image:     product?.image     || "",
    popular:   product?.popular   || false,
    sortOrder: product?.sortOrder || 0,
  });

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm((p) => ({ ...p, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) return;
    onSave({
      ...form,
      diamonds:  Number(form.diamonds)  || 0,
      price:     Number(form.price),
      stock:     Number(form.stock)     || 999,
      sortOrder: Number(form.sortOrder) || 0,
    });
  };

  const inputCls = "w-full rounded-xl border border-slate-700 bg-[#030614] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400 transition-colors placeholder:text-slate-600";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#070c1e] shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-800 bg-cyan-500/5 flex items-center justify-between">
          <h2 className="font-black text-white">{product ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors flex items-center justify-center text-sm font-black">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* รูปสินค้า */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">รูปสินค้า</label>
            <label className="flex flex-col items-center justify-center w-full rounded-xl border-2 border-dashed border-slate-700 bg-[#030614] cursor-pointer hover:border-cyan-500/50 transition-colors overflow-hidden" style={{ minHeight: 100 }}>
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
              {form.image ? (
                <img src={form.image} alt="preview" className="w-full h-28 object-cover" />
              ) : (
                <div className="flex flex-col items-center py-5 gap-1">
                  <span className="text-2xl text-slate-600">🖼️</span>
                  <span className="text-xs text-slate-500">คลิกเพื่ออัปโหลด</span>
                </div>
              )}
            </label>
          </div>

          {/* ชื่อสินค้า */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">ชื่อสินค้า <span className="text-red-400">*</span></label>
            <input type="text" placeholder="เช่น 310 เพชร" value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className={inputCls} />
          </div>

          {/* จำนวน + ราคา */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">จำนวน 💎</label>
              <input type="number" placeholder="310" value={form.diamonds}
                onChange={(e) => setForm((p) => ({ ...p, diamonds: e.target.value }))} className={inputCls} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">ราคา (฿) <span className="text-red-400">*</span></label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-bold">฿</span>
                <input type="number" placeholder="99" value={form.price}
                  onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} className={`${inputCls} pl-7`} />
              </div>
            </div>
          </div>

          {/* สต็อก + ลำดับ */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">สต็อก</label>
              <input type="number" placeholder="999" value={form.stock}
                onChange={(e) => setForm((p) => ({ ...p, stock: e.target.value }))} className={inputCls} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">ลำดับแสดง</label>
              <input type="number" placeholder="1" value={form.sortOrder}
                onChange={(e) => setForm((p) => ({ ...p, sortOrder: e.target.value }))} className={inputCls} />
            </div>
          </div>

          {/* ยอดนิยม */}
          <label className="flex items-center gap-3 cursor-pointer">
            <div className={`w-10 h-6 rounded-full transition-all relative flex-shrink-0 ${form.popular ? "bg-yellow-400" : "bg-slate-700"}`}>
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${form.popular ? "left-5" : "left-1"}`} />
              <input type="checkbox" checked={form.popular}
                onChange={(e) => setForm((p) => ({ ...p, popular: e.target.checked }))} className="hidden" />
            </div>
            <span className="text-sm font-bold text-slate-300">🔥 ตั้งเป็นยอดนิยม</span>
          </label>

          <div className="flex gap-3 pt-2">
            <button type="submit"
              disabled={!form.name.trim() || !form.price}
              className="flex-1 rounded-xl py-3.5 text-sm font-black text-black bg-cyan-500 hover:bg-cyan-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20">
              {product ? "💾 บันทึก" : "➕ เพิ่มสินค้า"}
            </button>
            <button type="button" onClick={onClose}
              className="rounded-xl border border-slate-700 px-5 text-sm font-bold text-slate-400 hover:bg-slate-800 transition-all">
              ยกเลิก
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Modal เพิ่มเกมใหม่ ────────────────────────────────────────
function AddGameModal({ onSave, onClose }) {
  const [name,  setName]  = useState("");
  const [image, setImage] = useState("");

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-700 bg-[#070c1e] shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-800 bg-cyan-500/5 flex items-center justify-between">
          <h2 className="font-black text-white">🎮 เพิ่มเกมใหม่</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors flex items-center justify-center text-sm font-black">✕</button>
        </div>

        <div className="p-6 space-y-4">
          {/* รูปเกม */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">รูปปกเกม</label>
            <label className="flex flex-col items-center justify-center w-full rounded-xl border-2 border-dashed border-slate-700 bg-[#030614] cursor-pointer hover:border-cyan-500/50 transition-colors overflow-hidden" style={{ minHeight: 100 }}>
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
              {image ? (
                <img src={image} alt="preview" className="w-full h-28 object-cover" />
              ) : (
                <div className="flex flex-col items-center py-5 gap-1">
                  <span className="text-3xl text-slate-600">🎮</span>
                  <span className="text-xs text-slate-500">คลิกเพื่ออัปโหลดรูปเกม</span>
                </div>
              )}
            </label>
          </div>

          {/* ชื่อเกม */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">ชื่อเกม <span className="text-red-400">*</span></label>
            <input
              type="text"
              placeholder="เช่น Genshin Impact"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (name.trim()) onSave(name, image); } }}
              className="w-full rounded-xl border border-slate-700 bg-[#030614] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400 transition-colors placeholder:text-slate-600"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => { if (name.trim()) onSave(name, image); }}
              disabled={!name.trim()}
              className="flex-1 rounded-xl bg-cyan-500 py-3.5 text-sm font-black text-black hover:bg-cyan-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20">
              ➕ เพิ่มเกม
            </button>
            <button onClick={onClose}
              className="rounded-xl border border-slate-700 px-5 text-sm font-bold text-slate-400 hover:bg-slate-800 transition-all">
              ยกเลิก
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── หน้าหลัก ─────────────────────────────────────────────────
export default function Products() {
  const [products,           setProducts]           = useState([]);
  const [gamesList,          setGamesList]          = useState([]);
  const [selectedGame,       setSelectedGame]       = useState("Free Fire");
  const [modal,              setModal]              = useState(null);
  const [deleteModal,        setDeleteModal]        = useState(null);
  const [isAddGameModalOpen, setIsAddGameModalOpen] = useState(false); // ✅ แก้แล้ว
  const [toast,              setToast]              = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  // ── โหลดข้อมูล ──────────────────────────────────────────────
  useEffect(() => {
    const saved      = JSON.parse(localStorage.getItem(STORAGE_KEY))       || [];
    const savedGames = JSON.parse(localStorage.getItem(STORAGE_KEY_GAMES)) || [];

    if (saved.length > 0) {
      setProducts(saved);
    } else {
      // ใช้ค่า default แต่กรองรูป imported ออก (เก็บเป็น object reference ไม่ได้)
      setProducts(defaultProducts);
      // ไม่บันทึก default ลง localStorage เพราะรูป import ไม่ serialize ได้
    }

    setGamesList(savedGames.length > 0 ? savedGames : DEFAULT_GAMES);
  }, []);

  // ── save helpers ─────────────────────────────────────────────
  const saveProducts = (updated) => {
    // กรองเฉพาะ product ที่ image เป็น base64 หรือ string url (ไม่ใช่ object)
    const toStore = updated.map((p) => ({
      ...p,
      image: typeof p.image === "string" ? p.image : "",
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    setProducts(updated);
  };

  // ── เพิ่ม/แก้ไขสินค้า ────────────────────────────────────────
  const handleSave = (data) => {
    if (modal?.mode === "edit" && modal.product) {
      const updated = products.map((p) =>
        p.id === modal.product.id ? { ...p, ...data } : p
      );
      saveProducts(updated);
      showToast("แก้ไขสินค้าสำเร็จ ✓");
    } else {
      const newProduct = {
        id: Date.now(),
        game: selectedGame,
        ...data,
      };
      saveProducts([...products, newProduct]);
      showToast("เพิ่มสินค้าสำเร็จ ✓");
    }
    setModal(null);
  };

  // ── ลบสินค้า ─────────────────────────────────────────────────
  const handleDelete = (id) => {
    saveProducts(products.filter((p) => p.id !== id));
    setDeleteModal(null);
    showToast("ลบสินค้าแล้ว", "error");
  };

  // ── เพิ่มเกมใหม่ ─────────────────────────────────────────────  // ✅ แก้แล้ว
  const handleSaveNewGame = (name, image) => {
    if (!name || !name.trim()) return;
    const trimmed = name.trim();
    if (!gamesList.includes(trimmed)) {
      const updatedGames = [...gamesList, trimmed];
      setGamesList(updatedGames);
      localStorage.setItem(STORAGE_KEY_GAMES, JSON.stringify(updatedGames));
    }
    if (image) localStorage.setItem(`gameIcon_${trimmed}`, image);
    setSelectedGame(trimmed);
    setIsAddGameModalOpen(false);
    showToast(`เพิ่มเกม "${trimmed}" สำเร็จ`);
  };

  // ── ลบเกม ────────────────────────────────────────────────────
  const handleDeleteGame = (game) => {
    if (DEFAULT_GAMES.includes(game)) {
      showToast("ไม่สามารถลบเกม default ได้", "error"); return;
    }
    if (!window.confirm(`ลบเกม "${game}" หรือไม่?`)) return;
    const updated = gamesList.filter((g) => g !== game);
    setGamesList(updated);
    localStorage.setItem(STORAGE_KEY_GAMES, JSON.stringify(updated));
    localStorage.removeItem(`gameIcon_${game}`);
    setSelectedGame(updated[0] || "Free Fire");
    showToast(`ลบเกม "${game}" แล้ว`, "error");
  };

  // ── สินค้าที่กรองและเรียงแล้ว ────────────────────────────────
  const filteredProducts = useMemo(() =>
    products
      .filter((p) => p.game === selectedGame)
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)),
    [products, selectedGame]
  );

  return (
    <AdminLayout
      title="จัดการสินค้า"
      subtitle="เพิ่ม แก้ไข และจัดการสินค้าในสต็อกทั้งหมด"
      actionLink="/admin"
      actionLabel="กลับแดชบอร์ด"
    >
      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 rounded-xl px-5 py-3.5 shadow-2xl text-sm font-bold ${
          toast.type === "error" ? "bg-red-500 text-white" : "bg-green-500 text-black"
        }`}>
          {toast.type === "error" ? "⚠️" : "✅"} {toast.msg}
        </div>
      )}

      {/* Modal เพิ่ม/แก้ไขสินค้า */}
      {modal && (
        <ProductModal
          product={modal.product}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      {/* Modal เพิ่มเกมใหม่ ✅ แก้แล้ว */}
      {isAddGameModalOpen && (
        <AddGameModal
          onSave={handleSaveNewGame}
          onClose={() => setIsAddGameModalOpen(false)}
        />
      )}

      {/* Delete Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-sm rounded-3xl border border-red-500/30 bg-[#070c1e] p-6 shadow-2xl text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 mb-4 text-red-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
              </svg>
            </div>
            <h2 className="text-xl font-black text-white">ยืนยันการลบ</h2>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              ลบแพ็กเกจ "<span className="text-red-400 font-black">{deleteModal.name}</span>" หรือไม่?
              <span className="block text-[11px] text-slate-500 mt-1">⚠️ ไม่สามารถกู้คืนได้</span>
            </p>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setDeleteModal(null)}
                className="flex-1 rounded-2xl border border-slate-700 bg-slate-800/50 py-3 font-bold text-white hover:bg-slate-700 transition-colors">
                ยกเลิก
              </button>
              <button onClick={() => handleDelete(deleteModal.id)}
                className="flex-1 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 py-3 font-black text-white shadow-lg shadow-red-500/30 hover:scale-[1.02] transition-all">
                ลบเลย
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6 py-8">

        {/* Game Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {gamesList.map((game) => {
            const savedImage = localStorage.getItem(`gameIcon_${game}`);
            const isSelected = selectedGame === game;
            return (
              <div key={game} className="relative group">
                <button
                  onClick={() => setSelectedGame(game)}
                  className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-black transition-all ${
                    isSelected
                      ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/20"
                      : "border border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500 hover:text-slate-200"
                  }`}>
                  {savedImage && (
                    <img src={savedImage} alt={game} className="w-5 h-5 rounded-full object-cover flex-shrink-0" />
                  )}
                  {game}
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isSelected ? "bg-black/20 text-black" : "bg-slate-800 text-slate-500"
                  }`}>
                    {products.filter((p) => p.game === game).length}
                  </span>
                </button>
                {/* ปุ่มลบเกม (โชว์เมื่อ hover) */}
                {!DEFAULT_GAMES.includes(game) && (
                  <button
                    onClick={() => handleDeleteGame(game)}
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-black hidden group-hover:flex items-center justify-center shadow">
                    ✕
                  </button>
                )}
              </div>
            );
          })}

          {/* ปุ่มเพิ่มเกมใหม่ ✅ แก้แล้ว */}
          <button
            onClick={() => setIsAddGameModalOpen(true)}
            className="rounded-2xl border border-dashed border-cyan-500/50 px-4 py-2.5 text-sm font-black text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 transition-all flex items-center gap-2">
            + เพิ่มเกมใหม่
          </button>
        </div>

        {/* Title + Add button */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-white">{selectedGame}</h2>
            <p className="text-slate-500 text-sm mt-0.5">
              {filteredProducts.length} รายการ ·
              สต็อกรวม <span className="text-white font-bold">{filteredProducts.reduce((s, p) => s + (p.stock || 0), 0)}</span>
            </p>
          </div>
          <button
            onClick={() => setModal({ mode: "add" })}
            className="flex items-center gap-2 rounded-2xl bg-cyan-500 hover:bg-cyan-400 px-5 py-2.5 text-sm font-black text-black transition-all hover:scale-[1.02] shadow-lg shadow-cyan-500/20">
            + เพิ่มสินค้า
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {filteredProducts.map((product) => (
            <div key={product.id}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-slate-700 hover:shadow-xl flex flex-col">

              {/* รูป */}
              <div className="relative overflow-hidden bg-slate-800" style={{ aspectRatio: "4/3" }}>
                {product.image ? (
                  <img src={product.image} alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                ) : (
                  <div className="flex h-full items-center justify-center text-4xl bg-gradient-to-br from-slate-700 to-slate-900">
                    💎
                  </div>
                )}
                {product.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-yellow-400 text-black text-[9px] font-black text-center py-0.5">
                    🔥 ยอดนิยม
                  </div>
                )}
                <div className={`absolute bottom-1.5 right-1.5 rounded-full px-1.5 py-0.5 text-[9px] font-black ${
                  (product.stock || 0) > 50 ? "bg-green-500 text-black" :
                  (product.stock || 0) > 10 ? "bg-yellow-400 text-black" : "bg-red-500 text-white"
                }`}>
                  {(product.stock || 0) > 0 ? `${product.stock}` : "หมด"}
                </div>
              </div>

              {/* ข้อมูล */}
              <div className="p-3 flex flex-col flex-1">
                <p className="text-[10px] font-black text-cyan-400">
                  {product.diamonds ? `${Number(product.diamonds).toLocaleString()} 💎` : product.name}
                </p>
                <h3 className="font-bold text-sm text-white mt-0.5 truncate">{product.name}</h3>
                <p className="text-base font-black text-cyan-400 mt-1">
                  ฿{Number(product.price).toLocaleString()}
                </p>
                <p className="text-[10px] text-slate-600 mt-0.5">ลำดับ {product.sortOrder || 0}</p>

                <div className="grid grid-cols-2 gap-1.5 mt-3">
                  <button onClick={() => setModal({ mode: "edit", product })}
                    className="rounded-lg bg-blue-500/20 border border-blue-500/30 py-1.5 text-xs font-bold text-blue-400 hover:bg-blue-500/30 transition-colors">
                    ✏️ แก้ไข
                  </button>
                  <button onClick={() => setDeleteModal(product)}
                    className="rounded-lg bg-red-500/10 border border-red-500/20 py-1.5 text-xs font-bold text-red-400 hover:bg-red-500/20 transition-colors">
                    🗑 ลบ
                  </button>
                </div>
              </div>

              <div className="h-0.5 w-full bg-cyan-500/20" />
            </div>
          ))}

          {/* Card เพิ่มสินค้า */}
          <button
            onClick={() => setModal({ mode: "add" })}
            className="rounded-2xl border-2 border-dashed border-slate-700 bg-slate-900/40 hover:border-cyan-500/50 hover:bg-slate-900 transition-all flex flex-col items-center justify-center gap-2 min-h-[180px] cursor-pointer">
            <span className="w-10 h-10 rounded-full border-2 border-dashed border-slate-600 flex items-center justify-center text-xl text-slate-500">+</span>
            <span className="text-xs font-bold text-slate-500">เพิ่มสินค้า</span>
          </button>
        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-900/60 py-16 text-center">
            <div className="text-4xl mb-3">📦</div>
            <p className="font-bold text-slate-400">ยังไม่มีสินค้าใน {selectedGame}</p>
            <p className="text-xs text-slate-600 mt-1">กดปุ่ม + เพิ่มสินค้า</p>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}