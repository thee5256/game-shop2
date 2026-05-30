// src/pages/AddAccount.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";

const STORAGE_KEY   = "gameAccounts";
const GAME_STORAGE_KEY = "gameCategories";
const BADGE_OPTIONS     = ["ขายดี","ของแรร์","ของดี","หายาก","เทพจัด","ยอดนิยม","ใหม่"];

const badgeColors = {
  "ขายดี":   "bg-cyan-500 text-black",
  "ของแรร์": "bg-purple-500 text-white",
  "ของดี":   "bg-blue-500 text-white",
  "หายาก":  "bg-red-500 text-white",
  "เทพจัด":  "bg-orange-500 text-black",
  "ยอดนิยม": "bg-pink-500 text-white",
  "ใหม่":    "bg-green-500 text-black",
};

const emptyForm = {
  game: "", gameCover: "", name: "",
  price: "", badge: "", description: "",
  featured: false,
  screenshots: [], // ✅ รูปตัวอย่างไอดี
};

const Field = ({ label, required, children }) => (
  <div className="space-y-1.5">
    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
      {label}{required && <span className="text-red-400 ml-1">*</span>}
    </label>
    {children}
  </div>
);

const inputCls = "w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400 transition-colors placeholder:text-slate-600";

export default function AddAccount() {
  const [accounts,      setAccounts]      = useState([]);
  const [editingId,     setEditingId]     = useState(null);
  const [gameTags,      setGameTags]      = useState([]);
  const [search,        setSearch]        = useState("");
  const [formData,      setFormData]      = useState(emptyForm);
  const [toast,         setToast]         = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [lightbox,      setLightbox]      = useState(null); // index ของรูปที่กด preview

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  useEffect(() => {
    try {
      const savedAccounts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      const savedGames = JSON.parse(localStorage.getItem(GAME_STORAGE_KEY)) || [];

      const validAccounts = Array.isArray(savedAccounts) ? savedAccounts : [];
      let validGames = Array.isArray(savedGames) ? savedGames : [];

      // ✅ [ส่วนที่แก้ไข] เพิ่มแท็กเกมพื้นฐาน และดึงแท็กเกมที่ "เคยมี" อยู่ในระบบมารวมให้เลือกอัตโนมัติ
      if (validGames.length === 0) {
        validGames = ["ROV", "Free Fire", "Valorant", "Genshin Impact", "Roblox"];
      }
      // ค้นหาหมวดเกมที่เคยใช้ในบัญชีสินค้าเก่าๆ มารวมด้วย ป้องกันแท็กหาย
      const existingGamesInAccounts = [...new Set(validAccounts.map(a => a.game).filter(Boolean))];
      const mergedGames = [...new Set([...validGames, ...existingGamesInAccounts])];

      setAccounts(validAccounts);
      setGameTags(mergedGames);
    } catch (err) {
      console.error("โหลดข้อมูล localStorage ไม่สำเร็จ", err);
      setAccounts([]);
      setGameTags([]);
    }
  }, []);

  const saveAccounts = (u) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    setAccounts(u);
  };

  const convertToBase64 = (file) =>
    new Promise((res, rej) => {
      const r = new FileReader();
      r.readAsDataURL(file);
      r.onload  = () => res(r.result);
      r.onerror = rej;
    });

  const handleChange = async (e) => {
    const { name, value, type, checked, files } = e.target;
    if (name === "gameCover" && files?.[0]) {
      const b64 = await convertToBase64(files[0]);
      setFormData((p) => ({ ...p, gameCover: b64 }));
      return;
    }
    setFormData((p) => ({
      ...p,
      [name]:
        type === "checkbox" ? checked
        : name === "price"  ? value.replace(/[^0-9]/g, "")
        : value,
    }));
  };

  // ✅ อัปโหลดรูปตัวอย่างหลายรูป
  const handleScreenshotsUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const MAX = 10;
    const current = formData.screenshots?.length || 0;
    const allowed = files.slice(0, MAX - current);

    if (files.length > allowed.length) {
      showToast(`อัปโหลดได้สูงสุด ${MAX} รูป`, "error");
    }

    const b64s = await Promise.all(allowed.map(convertToBase64));
    setFormData((p) => ({
      ...p,
      screenshots: [...(p.screenshots || []), ...b64s],
    }));

    // reset input เพื่อให้เลือกไฟล์เดิมซ้ำได้
    e.target.value = "";
  };

  const removeScreenshot = (idx) => {
    setFormData((p) => ({
      ...p,
      screenshots: p.screenshots.filter((_, i) => i !== idx),
    }));
  };

  const moveScreenshot = (idx, dir) => {
    const arr = [...formData.screenshots];
    const to  = idx + dir;
    if (to < 0 || to >= arr.length) return;
    [arr[idx], arr[to]] = [arr[to], arr[idx]];
    setFormData((p) => ({ ...p, screenshots: arr }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setLightbox(null);
    const fi = document.getElementById("gameCover");
    if (fi) fi.value = "";
    const si = document.getElementById("screenshots");
    if (si) si.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.game || !formData.name.trim() || !formData.price) {
      showToast("กรุณากรอกข้อมูลให้ครบ", "error"); return;
    }

    let updated = [...accounts];
    if (editingId) {
      updated = updated.map((item) =>
        item.id === editingId ? { ...item, ...formData, price: Number(formData.price) } : item
      );
      showToast("แก้ไขสินค้าสำเร็จ ✓");
    } else {
      updated.unshift({ id: Date.now(), ...formData, price: Number(formData.price) });
      showToast("เพิ่มสินค้าสำเร็จ ✓");
    }
    saveAccounts(updated);
    resetForm();
  };

  const handleDelete = (id) => {
    const updated = accounts.filter((a) => a.id !== id);
    saveAccounts(updated);
    if (editingId === id) resetForm();
    setDeleteConfirm(null);
    showToast("ลบสินค้าแล้ว", "error");
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      game:        item.game        || "",
      gameCover:   item.gameCover   || "",
      name:        item.name        || "",
      price:       item.price       || "",
      badge:       item.badge       || "",
      description: item.description || "",
      featured:    item.featured    || false,
      screenshots: item.screenshots || [],
    });
    const fi = document.getElementById("gameCover");
    if (fi) fi.value = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleFeatured = (id) => {
    saveAccounts(accounts.map((a) => a.id === id ? { ...a, featured: !a.featured } : a));
  };

  const filteredAccounts = useMemo(() => {
    if (!search.trim()) return accounts;
    const kw = search.toLowerCase();
    return accounts.filter(
      (a) => a.name?.toLowerCase().includes(kw) || a.game?.toLowerCase().includes(kw)
    );
  }, [accounts, search]);

  const screenshots = formData.screenshots || [];

  return (
    <AdminLayout
      title="จัดการไอดีเกม"
      subtitle="เพิ่ม แก้ไข และจัดการบัญชีเกมได้อย่างเป็นระบบ"
      actionLink="/admin"
      actionLabel="กลับแดชบอร์ด"
    >

      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 rounded-xl px-5 py-3.5 shadow-2xl text-sm font-bold ${
          toast.type === "error" ? "bg-red-500 text-white" : "bg-green-500 text-black"
        }`}>
          <span>{toast.type === "error" ? "⚠️" : "✅"}</span>
          {toast.msg}
        </div>
      )}

      {/* Lightbox */}
      {lightbox !== null && screenshots[lightbox] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-4xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={screenshots[lightbox]}
              alt={`screenshot-${lightbox}`}
              className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
            />
            {/* prev / next */}
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setLightbox((i) => Math.max(0, i - 1))}
                disabled={lightbox === 0}
                className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-bold text-white disabled:opacity-30 hover:bg-slate-800 transition-colors"
              >
                ← ก่อนหน้า
              </button>
              <span className="text-slate-400 text-sm self-center">
                {lightbox + 1} / {screenshots.length}
              </span>
              <button
                onClick={() => setLightbox((i) => Math.min(screenshots.length - 1, i + 1))}
                disabled={lightbox === screenshots.length - 1}
                className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-bold text-white disabled:opacity-30 hover:bg-slate-800 transition-colors"
              >
                ถัดไป →
              </button>
            </div>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-red-500 text-white font-black text-sm flex items-center justify-center hover:bg-red-400 transition-colors shadow-lg"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl max-w-sm w-full mx-4">
            <div className="text-4xl text-center mb-4">🗑️</div>
            <h3 className="text-lg font-black text-center text-white mb-2">ยืนยันการลบ</h3>
            <p className="text-sm text-slate-400 text-center mb-6">
              ต้องการลบสินค้า "
              <span className="text-white font-bold">{deleteConfirm.name}</span>
              " หรือไม่?
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)}
                className="flex-1 rounded-xl border border-slate-700 py-3 text-sm font-bold text-slate-300 hover:bg-slate-800 transition-colors">
                ยกเลิก
              </button>
              <button onClick={() => handleDelete(deleteConfirm.id)}
                className="flex-1 rounded-xl bg-red-500 py-3 text-sm font-bold text-white hover:bg-red-400 transition-colors">
                ลบเลย
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header actions */}
      <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-white">จัดการไอดีเกม</h2>
          <p className="text-sm text-slate-400 mt-1">จัดการสินค้าเกมทั้งหมดในระบบของคุณ</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/admin/manage-games" className="rounded-2xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-300 hover:border-cyan-400 hover:text-cyan-300 transition-all">
            🎮 จัดการหมวดเกม
          </Link>
          <Link to="/game-accounts" className="rounded-2xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-300 hover:border-cyan-400 hover:text-cyan-300 transition-all">
            ดูหน้าสินค้า
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-8 lg:grid-cols-12">

          {/* ── ฟอร์ม ── */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/95 shadow-2xl backdrop-blur-xl">

              {/* glow background */}
              <div className={`absolute inset-0 opacity-10 pointer-events-none ${
                editingId
                  ? "bg-gradient-to-br from-blue-500 via-transparent to-cyan-500"
                  : "bg-gradient-to-br from-cyan-500 via-transparent to-blue-500"
              }`} />

              {/* Form header */}
              <div
                className={`relative border-b border-slate-800 px-6 py-5 ${
                  editingId ? "bg-blue-500/10" : "bg-cyan-500/5"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* icon */}
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-black shadow-lg transition-all ${
                      editingId
                        ? "bg-blue-500 text-white shadow-blue-500/30"
                        : "bg-cyan-500 text-black shadow-cyan-500/30"
                    }`}
                  >
                    {editingId ? "✏️" : "+"}
                  </div>

                  {/* title */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h1 className="text-lg font-black text-white">
                        {editingId ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}
                      </h1>
                      {editingId && (
                        <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-black text-blue-400 border border-blue-500/30">
                          EDIT MODE
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {editingId
                        ? "แก้ไขข้อมูลสินค้าแล้วกดบันทึก"
                        : "กรอกข้อมูลสินค้าเพื่อเพิ่มเข้าระบบ"}
                    </p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {/* เลือกเกม */}
                <Field label="เกม" required>
                  <select name="game" value={formData.game} onChange={handleChange} className={inputCls}>
                    <option value="">-- เลือกเกม --</option>
                    {gameTags.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
                  </select>
                </Field>

                {/* ── รูปปกไอดีเกม ── */}
                <Field label="รูปปกไอดีเกม">
                  <p className="text-[10px] text-slate-500 mb-2">
                    ใช้แสดงเป็นรูปหน้าปกของสินค้านี้ (1 รูป)
                  </p>

                  <label className="flex flex-col items-center justify-center gap-2 w-full rounded-xl border-2 border-dashed border-slate-700 bg-slate-950 py-4 cursor-pointer hover:border-cyan-500/50 hover:bg-slate-900 transition-colors overflow-hidden">
                    <input
                      id="gameCover"
                      type="file"
                      name="gameCover"
                      accept="image/*"
                      onChange={handleChange}
                      className="hidden"
                    />
                    {formData.gameCover ? (
                      <div className="relative w-full">
                        <img
                          loading="lazy"
                          src={formData.gameCover}
                          alt="cover-preview"
                          className="h-36 w-full object-cover rounded-lg"
                          onError={(e) => {
                            e.target.src =
                              "https://placehold.co/600x400/0f172a/475569?text=No+Image";
                          }}
                        />
                        <div className="absolute bottom-2 right-2 rounded-lg bg-black/70 px-2 py-1 text-[10px] font-bold text-white backdrop-blur">
                          รูปปกไอดี
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-7 w-7 text-slate-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <div className="text-center">
                          <p className="text-xs font-bold text-slate-400">
                            คลิกเพื่ออัปโหลดรูปหน้าปก
                          </p>
                          <p className="text-[10px] text-slate-600 mt-1">
                            JPG, PNG, WEBP
                          </p>
                        </div>
                      </>
                    )}
                  </label>

                  {formData.gameCover && (
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((p) => ({ ...p, gameCover: "" }))
                      }
                      className="mt-2 text-xs text-red-400 hover:text-red-300 transition-colors"
                    >
                      ✕ ลบรูปหน้าปก
                    </button>
                  )}
                </Field>

                {/* ── รูปตัวอย่างไอดีเกม (หลายรูป) ── */}
                <Field label="รูปตัวอย่างไอดีเกม">
                  <p className="text-[10px] text-slate-500 mb-2">
                    แสดงในหน้ารายละเอียดสินค้า · อัปโหลดได้สูงสุด 10 รูป
                    <span className="ml-2 text-cyan-400 font-bold">({screenshots.length}/10)</span>
                  </p>

                  {/* Grid รูปที่อัปโหลดแล้ว */}
                  {screenshots.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {screenshots.map((src, idx) => (
                        <div key={idx} className="relative group rounded-xl overflow-hidden border border-slate-700 bg-slate-950 aspect-video">
                          <img
                            src={src}
                            alt={`screenshot-${idx}`}
                            className="w-full h-full object-cover cursor-pointer"
                            onClick={() => setLightbox(idx)}
                          />
                          {/* overlay actions */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                            {/* ขยับซ้าย */}
                            <button type="button" onClick={() => moveScreenshot(idx, -1)}
                              disabled={idx === 0}
                              className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/40 text-white text-xs font-bold disabled:opacity-30 transition-colors flex items-center justify-center">
                              ←
                            </button>
                            {/* preview */}
                            <button type="button" onClick={() => setLightbox(idx)}
                              className="w-7 h-7 rounded-lg bg-cyan-500/80 hover:bg-cyan-500 text-black text-xs font-bold transition-colors flex items-center justify-center">
                              🔍
                            </button>
                            {/* ลบ */}
                            <button type="button" onClick={() => removeScreenshot(idx)}
                              className="w-7 h-7 rounded-lg bg-red-500/80 hover:bg-red-500 text-white text-xs font-bold transition-colors flex items-center justify-center">
                              ✕
                            </button>
                            {/* ขยับขวา */}
                            <button type="button" onClick={() => moveScreenshot(idx, 1)}
                              disabled={idx === screenshots.length - 1}
                              className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/40 text-white text-xs font-bold disabled:opacity-30 transition-colors flex items-center justify-center">
                              →
                            </button>
                          </div>
                          {/* ลำดับ */}
                          <div className="absolute top-1 left-1 w-5 h-5 rounded-full bg-black/70 text-white text-[9px] font-black flex items-center justify-center">
                            {idx + 1}
                          </div>
                        </div>
                      ))}

                      {/* ปุ่มเพิ่มรูปใน grid */}
                      {screenshots.length < 10 && (
                        <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 bg-slate-950 aspect-video cursor-pointer hover:border-cyan-500/50 hover:bg-slate-900 transition-colors">
                          <input id="screenshots" type="file" accept="image/*" multiple onChange={handleScreenshotsUpload} className="hidden" />
                          <span className="text-2xl text-slate-600">+</span>
                          <span className="text-[10px] text-slate-600 mt-1">เพิ่มรูป</span>
                        </label>
                      )}
                    </div>
                  )}

                  {/* ปุ่มอัปโหลดตอนยังไม่มีรูป */}
                  {screenshots.length === 0 && (
                    <label className="flex flex-col items-center justify-center gap-2 w-full rounded-xl border-2 border-dashed border-slate-700 bg-slate-950 py-6 cursor-pointer hover:border-cyan-500/50 hover:bg-slate-900 transition-colors">
                      <input id="screenshots" type="file" accept="image/*" multiple onChange={handleScreenshotsUpload} className="hidden" />
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                      </svg>
                      <div className="text-center">
                        <p className="text-xs text-slate-400 font-bold">คลิกเพื่ออัปโหลดรูปตัวอย่าง</p>
                        <p className="text-[10px] text-slate-600 mt-0.5">เลือกได้หลายรูปพร้อมกัน · JPG, PNG, WEBP</p>
                      </div>
                    </label>
                  )}

                  {screenshots.length > 0 && (
                    <button type="button" onClick={() => setFormData((p) => ({ ...p, screenshots: [] }))}
                      className="mt-1 text-xs text-red-400 hover:text-red-300 transition-colors">
                      ✕ ลบรูปตัวอย่างทั้งหมด
                    </button>
                  )}
                </Field>

                {/* ชื่อสินค้า */}
                <Field label="ชื่อสินค้า" required>
                  <input type="text" name="name" placeholder="เช่น Free Fire ไอดีเทพ EVO ครบ"
                    value={formData.name} onChange={handleChange} className={inputCls} />
                </Field>

                {/* ราคา */}
                <Field label="ราคา (บาท)" required>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">฿</span>
                    <input type="text" name="price" placeholder="0"
                      value={formData.price} onChange={handleChange} className={`${inputCls} pl-8`} />
                  </div>
                </Field>

                {/* Badge */}
                <Field label="ป้ายกำกับ">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {BADGE_OPTIONS.map((b) => {
                      const active = formData.badge === b;

                      return (
                        <button
                          key={b}
                          type="button"
                          onClick={() =>
                            setFormData((p) => ({
                              ...p,
                              badge: active ? "" : b,
                            }))
                          }
                          className={`
                            relative overflow-hidden rounded-full px-4 py-1.5
                            text-xs font-black transition-all duration-200
                            border
                            ${
                              active
                                ? `${badgeColors[b] || "bg-slate-500 text-white"} border-transparent scale-105 shadow-lg`
                                : "border-slate-700 bg-slate-950 text-slate-400 hover:border-slate-500 hover:bg-slate-900 hover:text-white"
                            }
                          `}
                        >
                          {active && (
                            <span className="absolute inset-0 bg-white/10 animate-pulse" />
                          )}

                          <span className="relative z-10">{b}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      name="badge"
                      placeholder="หรือพิมพ์ป้ายเอง..."
                      value={formData.badge}
                      onChange={handleChange}
                      className={`${inputCls} pr-10`}
                      maxLength={20}
                    />

                    {formData.badge && (
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((p) => ({
                            ...p,
                            badge: "",
                          }))
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-red-400 transition-colors"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  <p className="mt-2 text-[10px] text-slate-600">
                    เลือกป้ายสำเร็จรูป หรือพิมพ์ป้ายเองได้
                  </p>
                </Field>

                {/* รายละเอียด */}
                <Field label="รายละเอียด">
                  <textarea rows="3" name="description" placeholder="อธิบายรายละเอียดสินค้า..."
                    value={formData.description} onChange={handleChange} className={`${inputCls} resize-none`} />
                </Field>

                {/* Featured toggle */}
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-10 h-6 rounded-full transition-all relative flex-shrink-0 ${formData.featured ? "bg-yellow-400" : "bg-slate-700"}`}>
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${formData.featured ? "left-5" : "left-1"}`} />
                    <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} className="hidden" />
                  </div>
                  <span className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">
                    ⭐ ตั้งเป็นสินค้าแนะนำ
                  </span>
                </label>

                {/* Submit */}
                <div className="flex gap-3 pt-2">
                  <button type="submit"
                    className={`flex-1 rounded-xl py-3.5 text-sm font-black transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg ${
                      editingId ? "bg-blue-500 hover:bg-blue-400 shadow-blue-500/20 text-white" : "bg-cyan-500 hover:bg-cyan-400 shadow-cyan-500/20 text-black"
                    }`}>
                    {editingId ? "💾 บันทึกการแก้ไข" : "➕ เพิ่มสินค้า"}
                  </button>
                  {editingId && (
                    <button type="button" onClick={resetForm}
                      className="rounded-xl border border-slate-700 px-4 text-sm font-bold text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
                      ยกเลิก
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* ── รายการสินค้า ── */}
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-black text-white">รายการสินค้าทั้งหมด</h2>
                <p className="text-xs text-slate-500 mt-0.5">{accounts.length} รายการ</p>
              </div>
              <div className="relative w-full sm:w-64">
                <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                <input type="text" placeholder="ค้นหาสินค้า..." value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 pl-9 pr-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400 transition-colors" />
              </div>
            </div>

            {filteredAccounts.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 py-16 text-center">
                <div className="text-4xl mb-3">📦</div>
                <p className="font-bold text-slate-400">ไม่พบสินค้า</p>
                <p className="text-xs text-slate-600 mt-1">ลองเปลี่ยนคำค้นหา</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredAccounts.map((item) => (
                  <div key={item.id}
                    className={`rounded-2xl border bg-slate-900 p-4 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                      editingId === item.id ? "border-blue-500/50 bg-blue-500/5" : "border-slate-800 hover:border-slate-700"
                    }`}>
                    <div className="flex items-center gap-4 flex-1 w-full">
                      {/* รูปปก */}
                      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-slate-800">
                        {item.gameCover
                          ? <img src={item.gameCover} alt={item.game} className="w-full h-full object-cover"/>
                          : <div className="w-full h-full flex items-center justify-center text-2xl">🎮</div>
                        }
                      </div>

                      {/* ✅ [ส่วนที่ซ่อมแซมให้] เติมโค้ดที่ถูกตัดขาดไปให้สมบูรณ์ */}
                      <div className="flex-1 overflow-hidden">
                        <h3 className="text-sm font-bold text-white truncate">{item.name}</h3>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          {item.game && (
                            <span className="text-xs font-bold text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-md border border-cyan-400/20">
                              {item.game}
                            </span>
                          )}
                          <span className="text-xs font-bold text-green-400">฿{item.price?.toLocaleString()}</span>
                          {item.badge && (
                            <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                              {item.badge}
                            </span>
                          )}
                          {item.featured && (
                            <span className="text-[10px] bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-1.5 py-0.5 rounded">
                              ⭐ แนะนำ
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 sm:w-auto w-full justify-end">
                      <button onClick={() => toggleFeatured(item.id)} className={`p-2 rounded-xl border transition-colors ${item.featured ? "bg-yellow-500/20 border-yellow-500/50 text-yellow-400" : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"}`} title="ตั้งเป็นสินค้าแนะนำ">
                        ⭐
                      </button>
                      <button onClick={() => handleEdit(item)} className="p-2 rounded-xl bg-blue-500/20 border border-blue-500/50 text-blue-400 hover:bg-blue-500 hover:text-white transition-colors">
                        ✏️ แก้ไข
                      </button>
                      <button onClick={() => setDeleteConfirm({ id: item.id, name: item.name })} className="p-2 rounded-xl bg-red-500/20 border border-red-500/50 text-red-400 hover:bg-red-500 hover:text-white transition-colors">
                        🗑️ ลบ
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}