// src/admin/ManageGames.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";

import freefireImg from "../../imge/Freefire.jpg";
import rovImg      from "../../imge/Rov.jpg";
import codImg      from "../../imge/Call of duty.jpg";
import pubgImg     from "../../imge/PubG.jpg";
import valorantImg from "../../imge/Valolent.jpg";

const GAME_TAGS_KEY    = "gameTags";
const GAME_IMAGES_KEY  = "gameTagImages"; // ✅ เก็บรูปแต่ละหมวด

const DEFAULT_GAME_TAGS = [
  "Free Fire",
  "ROV",
  "Valorant",
  "PUBG Mobile",
  "Call of Duty Mobile",
];

// รูป default ของเกมที่มีอยู่แล้ว
const DEFAULT_GAME_IMAGES = {
  "Free Fire":           freefireImg,
  "ROV":                 rovImg,
  "Valorant":            valorantImg,
  "PUBG Mobile":         pubgImg,
  "Call of Duty Mobile": codImg,
};

const gameEmojis = {
  "Free Fire":           "🔥",
  "ROV":                 "⚔️",
  "Valorant":            "🎯",
  "PUBG Mobile":         "🪖",
  "Call of Duty Mobile": "💣",
};

export default function ManageGames() {
  const [gameTags,    setGameTags]    = useState([]);
  const [gameImages,  setGameImages]  = useState({}); // { gameName: base64 | importedUrl }
  const [accounts,    setAccounts]    = useState([]);
  const [newGame,     setNewGame]     = useState("");
  const [newGameImg,  setNewGameImg]  = useState("");   // base64 รูปใหม่
  const [editingTag,  setEditingTag]  = useState(null); // { old, new, img }
  const [toast,       setToast]       = useState(null);
  const [deleteModal, setDeleteModal] = useState(null);

  const newFileRef  = useRef(null);
  const editFileRef = useRef(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  // ── โหลดข้อมูล ──────────────────────────────────────────────
  useEffect(() => {
    const savedTags  = JSON.parse(localStorage.getItem(GAME_TAGS_KEY))   || [];
    const savedImgs  = JSON.parse(localStorage.getItem(GAME_IMAGES_KEY)) || {};
    const savedAccs  = JSON.parse(localStorage.getItem("gameAccounts"))  || [];

    // ดึงเกมจาก gameAccounts ที่มีรูปใส่มาด้วย
    const fromAccs = [...new Set(savedAccs.map((a) => a.game).filter(Boolean))];

    // รวม tags
    const merged = [...new Set([...DEFAULT_GAME_TAGS, ...savedTags, ...fromAccs])].sort();
    setGameTags(merged);
    setAccounts(savedAccs);

    // รวมรูป: default → saved → จาก gameCover ของ account แรกในแต่ละเกม
    const imgMap = { ...DEFAULT_GAME_IMAGES };
    savedAccs.forEach((a) => {
      if (a.game && !imgMap[a.game] && a.gameCover) {
        imgMap[a.game] = a.gameCover;
      }
    });
    // override ด้วย savedImgs (ที่แอดมินตั้งเอง)
    Object.assign(imgMap, savedImgs);
    setGameImages(imgMap);

    localStorage.setItem(GAME_TAGS_KEY, JSON.stringify(merged));
  }, []);

  // ── save helpers ────────────────────────────────────────────
  const saveGameTags = (updated) => {
    const sorted = [...new Set(updated)].sort();
    localStorage.setItem(GAME_TAGS_KEY, JSON.stringify(sorted));
    setGameTags(sorted);
  };

  const saveGameImages = (updated) => {
    // กรองเฉพาะ base64 (ไม่เก็บ import url ของ default ลง localStorage)
    const toStore = {};
    Object.entries(updated).forEach(([k, v]) => {
      if (typeof v === "string" && v.startsWith("data:")) toStore[k] = v;
    });
    localStorage.setItem(GAME_IMAGES_KEY, JSON.stringify(toStore));
    setGameImages(updated);
  };

  // ── อัปโหลดรูป ───────────────────────────────────────────────
  const readFile = (file, cb) => {
    if (!file) return;
    const r = new FileReader();
    r.onloadend = () => cb(r.result);
    r.readAsDataURL(file);
  };

  const handleNewFileChange = (e) => {
    readFile(e.target.files?.[0], (b64) => setNewGameImg(b64));
  };

  const handleEditFileChange = (e) => {
    readFile(e.target.files?.[0], (b64) =>
      setEditingTag((p) => ({ ...p, img: b64 }))
    );
  };

  // ── เพิ่มหมวดใหม่ ────────────────────────────────────────────
  const handleAdd = () => {
    const tag = newGame.trim();
    if (!tag) return;
    if (gameTags.includes(tag)) { showToast("หมวดเกมนี้มีอยู่แล้ว", "error"); return; }

    saveGameTags([...gameTags, tag]);

    if (newGameImg) {
      saveGameImages({ ...gameImages, [tag]: newGameImg });
    }

    setNewGame("");
    setNewGameImg("");
    if (newFileRef.current) newFileRef.current.value = "";
    showToast(`เพิ่มหมวด "${tag}" สำเร็จ`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") { e.preventDefault(); handleAdd(); }
  };

  // ── ลบหมวด ───────────────────────────────────────────────────
  const handleDelete = (tag) => {
    saveGameTags(gameTags.filter((g) => g !== tag));
    const imgs = { ...gameImages };
    delete imgs[tag];
    saveGameImages(imgs);
    setDeleteModal(null);
    showToast(`ลบหมวด "${tag}" แล้ว`, "error");
  };

  // ── แก้ไขหมวด ────────────────────────────────────────────────
  const handleEditSave = () => {
    const newName = editingTag.new.trim();
    if (!newName) return;
    if (gameTags.includes(newName) && newName !== editingTag.old) {
      showToast("ชื่อนี้มีอยู่แล้ว", "error"); return;
    }

    // อัปเดต tags
    saveGameTags(gameTags.map((g) => g === editingTag.old ? newName : g));

    // อัปเดตรูป
    const imgs = { ...gameImages };
    if (editingTag.img) {
      // มีรูปใหม่ → ใช้รูปใหม่
      imgs[newName] = editingTag.img;
    } else if (imgs[editingTag.old]) {
      // เปลี่ยนชื่อ → ย้ายรูปไปชื่อใหม่
      imgs[newName] = imgs[editingTag.old];
    }
    if (newName !== editingTag.old) delete imgs[editingTag.old];
    saveGameImages(imgs);

    // อัปเดต gameAccounts
    const updatedAccs = accounts.map((a) =>
      a.game === editingTag.old ? { ...a, game: newName } : a
    );
    localStorage.setItem("gameAccounts", JSON.stringify(updatedAccs));
    setAccounts(updatedAccs);

    setEditingTag(null);
    if (editFileRef.current) editFileRef.current.value = "";
    showToast(`อัปเดตหมวด "${newName}" สำเร็จ`);
  };

  const accountCountOf = (game) => accounts.filter((a) => a.game === game).length;
  const isDefault      = (tag)  => DEFAULT_GAME_TAGS.includes(tag);

  const inputCls = "w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400 transition-colors placeholder:text-slate-600";

  return (
    <AdminLayout
      title="จัดการหมวดเกม"
      subtitle="เพิ่ม แก้ไข และเชื่อมโยงหมวดเกมกับสินค้าของคุณ"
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

      {/* Delete Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl max-w-sm w-full mx-4">
            <div className="text-4xl text-center mb-4">🗑️</div>
            <h3 className="text-lg font-black text-center text-white mb-2">ยืนยันการลบ</h3>
            <p className="text-sm text-slate-400 text-center mb-2">
              ลบหมวด "<span className="text-white font-bold">{deleteModal}</span>" หรือไม่?
            </p>
            {accountCountOf(deleteModal) > 0 && (
              <p className="text-xs text-yellow-400 text-center mb-4">
                ⚠️ มีไอดีเกม {accountCountOf(deleteModal)} รายการในหมวดนี้
              </p>
            )}
            <div className="flex gap-3">
              <button onClick={() => setDeleteModal(null)}
                className="flex-1 rounded-xl border border-slate-700 py-3 text-sm font-bold text-slate-300 hover:bg-slate-800 transition-colors">
                ยกเลิก
              </button>
              <button onClick={() => handleDelete(deleteModal)}
                className="flex-1 rounded-xl bg-red-500 py-3 text-sm font-bold text-white hover:bg-red-400 transition-colors">
                ลบเลย
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-6 py-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-white">จัดการหมวดเกม</h2>
          <p className="text-sm text-slate-400 mt-1">ตั้งค่าเกมและรูปปกหมวดเพื่อให้สินค้าแสดงได้สวยงาม</p>
        </div>
        <Link to="/admin/add-account"
          className="rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-bold text-black hover:bg-cyan-400 transition-all">
          + เพิ่มไอดีเกม
        </Link>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-10">

        {/* Page title */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white">🎮 จัดการหมวดเกม</h1>
          <p className="text-slate-500 text-sm mt-1">เพิ่ม แก้ไข ลบ และอัปโหลดรูปปกหมวดเกม</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">

          {/* ── ฟอร์มเพิ่มหมวดใหม่ ── */}
          <div className="lg:col-span-4">
            <div className="sticky top-20 rounded-2xl border border-slate-800 bg-slate-900 shadow-xl overflow-hidden">

              <div className="px-6 py-5 border-b border-slate-800 bg-cyan-500/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500 text-black flex items-center justify-center text-sm font-black">+</div>
                  <div>
                    <h2 className="font-black text-white">เพิ่มหมวดเกมใหม่</h2>
                    <p className="text-xs text-slate-500 mt-0.5">กรอกชื่อและเลือกรูปปก</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">

                {/* รูปปกหมวดเกม */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">รูปปกหมวดเกม</label>
                  <label className="flex flex-col items-center justify-center w-full rounded-xl border-2 border-dashed border-slate-700 bg-slate-950 cursor-pointer hover:border-cyan-500/50 hover:bg-slate-900 transition-colors overflow-hidden"
                    style={{ minHeight: "120px" }}>
                    <input ref={newFileRef} type="file" accept="image/*" onChange={handleNewFileChange} className="hidden" />
                    {newGameImg ? (
                      <div className="relative w-full">
                        <img src={newGameImg} alt="preview" className="w-full h-32 object-cover" />
                        <button type="button"
                          onClick={(e) => { e.preventDefault(); setNewGameImg(""); if (newFileRef.current) newFileRef.current.value = ""; }}
                          className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500/90 text-white text-xs font-black flex items-center justify-center">
                          ✕
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 py-6">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                        </svg>
                        <span className="text-xs text-slate-500">คลิกเพื่ออัปโหลดรูปปก</span>
                        <span className="text-[10px] text-slate-600">JPG, PNG, WEBP</span>
                      </div>
                    )}
                  </label>
                </div>

                {/* ชื่อหมวดเกม */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    ชื่อหมวดเกม <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={newGame}
                    onChange={(e) => setNewGame(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="เช่น Genshin Impact"
                    className={inputCls}
                  />
                </div>

                <button
                  onClick={handleAdd}
                  disabled={!newGame.trim()}
                  className="w-full rounded-xl bg-cyan-500 py-3.5 text-sm font-black text-black hover:bg-cyan-400 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20">
                  ➕ เพิ่มหมวดเกม
                </button>

                {/* Summary */}
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">สรุป</p>
                  {[
                    ["หมวดเกมทั้งหมด",  gameTags.length,  "text-white"],
                    ["ไอดีเกมทั้งหมด",  accounts.length,  "text-cyan-400"],
                    ["มีรูปปกแล้ว",      gameTags.filter((g) => gameImages[g]).length, "text-green-400"],
                    ["ยังไม่มีรูปปก",   gameTags.filter((g) => !gameImages[g]).length, "text-yellow-400"],
                  ].map(([label, val, cls]) => (
                    <div key={label} className="flex justify-between text-sm">
                      <span className="text-slate-400">{label}</span>
                      <span className={`font-black ${cls}`}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── รายการหมวดเกม ── */}
          <div className="lg:col-span-8">

            {/* Preview grid */}
            <div className="mb-6">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
                ตัวอย่างหมวดเกม ({gameTags.length})
              </h2>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                {gameTags.map((tag) => (
                  <div key={tag} className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900 shadow-lg">
                    <div className="h-16 relative overflow-hidden bg-slate-800">
                      {gameImages[tag] ? (
                        <img src={gameImages[tag]} alt={tag} className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-2xl bg-gradient-to-br from-slate-700 to-slate-900">
                          {gameEmojis[tag] || "🎮"}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div className="px-2 py-1.5 text-center">
                      <p className="text-[10px] font-bold text-slate-300 truncate">{tag}</p>
                      <p className="text-[9px] text-slate-500">{accountCountOf(tag)} ไอดี</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* รายการ list */}
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">จัดการหมวดเกม</h2>
            <div className="space-y-3">
              {gameTags.map((tag) => {
                const count  = accountCountOf(tag);
                const isEdit = editingTag?.old === tag;
                const locked = isDefault(tag);

                return (
                  <div key={tag}
                    className={`rounded-2xl border bg-slate-900 overflow-hidden transition-all ${
                      isEdit ? "border-cyan-500/50 bg-cyan-500/5" : "border-slate-800 hover:border-slate-700"
                    }`}>

                    {isEdit ? (
                      /* ── โหมดแก้ไข ── */
                      <div className="p-4 space-y-4">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm font-black text-cyan-400">กำลังแก้ไข:</span>
                          <span className="text-sm font-bold text-white">{editingTag.old}</span>
                        </div>

                        {/* อัปโหลดรูปใหม่ */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">รูปปกหมวดเกม</label>
                          <label className="flex items-center gap-3 w-full rounded-xl border border-dashed border-slate-700 bg-slate-950 p-3 cursor-pointer hover:border-cyan-500/50 transition-colors">
                            <input ref={editFileRef} type="file" accept="image/*" onChange={handleEditFileChange} className="hidden" />
                            {(editingTag.img || gameImages[editingTag.old]) ? (
                              <>
                                <img
                                  src={editingTag.img || gameImages[editingTag.old]}
                                  alt="preview"
                                  className="w-16 h-12 object-cover rounded-lg flex-shrink-0"
                                />
                                <div className="flex-1">
                                  <p className="text-xs font-bold text-slate-300">{editingTag.img ? "รูปใหม่" : "รูปปัจจุบัน"}</p>
                                  <p className="text-[10px] text-slate-500 mt-0.5">คลิกเพื่อเปลี่ยนรูป</p>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="w-16 h-12 rounded-lg bg-slate-800 flex items-center justify-center text-xl flex-shrink-0">
                                  {gameEmojis[tag] || "🎮"}
                                </div>
                                <div>
                                  <p className="text-xs font-bold text-slate-300">ยังไม่มีรูป</p>
                                  <p className="text-[10px] text-slate-500 mt-0.5">คลิกเพื่ออัปโหลด</p>
                                </div>
                              </>
                            )}
                          </label>
                          {editingTag.img && (
                            <button type="button"
                              onClick={() => { setEditingTag((p) => ({ ...p, img: "" })); if (editFileRef.current) editFileRef.current.value = ""; }}
                              className="text-xs text-red-400 hover:text-red-300 transition-colors">
                              ✕ ยกเลิกรูปใหม่
                            </button>
                          )}
                        </div>

                        {/* ชื่อใหม่ */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">ชื่อหมวดเกม</label>
                          <input
                            type="text"
                            value={editingTag.new}
                            onChange={(e) => setEditingTag((p) => ({ ...p, new: e.target.value }))}
                            onKeyDown={(e) => { if (e.key === "Enter") handleEditSave(); if (e.key === "Escape") setEditingTag(null); }}
                            className={inputCls}
                            autoFocus
                          />
                        </div>

                        <div className="flex gap-3">
                          <button onClick={handleEditSave}
                            className="flex-1 rounded-xl bg-cyan-500 py-3 text-sm font-black text-black hover:bg-cyan-400 transition-colors">
                            💾 บันทึก
                          </button>
                          <button onClick={() => { setEditingTag(null); if (editFileRef.current) editFileRef.current.value = ""; }}
                            className="rounded-xl border border-slate-700 px-5 text-sm font-bold text-slate-400 hover:bg-slate-800 transition-colors">
                            ยกเลิก
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* ── โหมดแสดงผล ── */
                      <div className="flex items-center gap-4 p-4">
                        {/* รูปปก */}
                        <div className="w-16 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-slate-800">
                          {gameImages[tag] ? (
                            <img src={gameImages[tag]} alt={tag} className="w-full h-full object-cover" />
                          ) : (
                            <div className="flex h-full items-center justify-center text-xl">
                              {gameEmojis[tag] || "🎮"}
                            </div>
                          )}
                        </div>

                        {/* ข้อมูล */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-white">{tag}</span>
                            {locked && (
                              <span className="text-[10px] border border-slate-700 text-slate-500 px-1.5 py-0.5 rounded-full">🔒 default</span>
                            )}
                            {!gameImages[tag] && (
                              <span className="text-[10px] border border-yellow-500/30 text-yellow-500 px-1.5 py-0.5 rounded-full">ไม่มีรูป</span>
                            )}
                            <span className={`text-[10px] rounded-full px-2 py-0.5 font-bold ${
                              count > 0 ? "bg-cyan-500/15 text-cyan-400" : "bg-slate-800 text-slate-500"
                            }`}>
                              {count > 0 ? `${count} ไอดี` : "ว่างเปล่า"}
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <Link to="/admin/add-account"
                            className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-400 hover:border-cyan-400 hover:text-cyan-400 transition-all whitespace-nowrap">
                            + ไอดี
                          </Link>
                          <button onClick={() => setEditingTag({ old: tag, new: tag, img: "" })}
                            className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-bold text-blue-400 hover:border-blue-400 hover:bg-blue-400/10 transition-all">
                            ✏️ แก้ไข
                          </button>
                          <button
                            onClick={() => locked ? showToast("หมวด default ไม่สามารถลบได้", "error") : setDeleteModal(tag)}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-all ${
                              locked
                                ? "border-slate-800 text-slate-600 cursor-not-allowed"
                                : "border-slate-700 text-red-400 hover:border-red-400 hover:bg-red-400/10"
                            }`}>
                            🗑
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}