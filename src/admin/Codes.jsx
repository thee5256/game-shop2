import React, { useEffect, useMemo, useState } from "react";
import AdminLayout from "./AdminLayout";

const STORAGE_KEY = "gameCodes";
const GAME_STORAGE_KEY = "gameCategories";
const emptyForm = {
  game: "",
  account: "",
  code: "",
  status: "ยังไม่ใช้งาน",
};

export default function Codes() {
  const [codes, setCodes] = useState([]);
  const [games, setGames] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const savedCodes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const savedGames = JSON.parse(localStorage.getItem(GAME_STORAGE_KEY)) || [];
    setCodes(savedCodes);
    setGames(savedGames);
  }, []);

  const saveCodes = (updated) => {
    setCodes(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.game || !formData.account || !formData.code) {
      alert("กรอกข้อมูลให้ครบ");
      return;
    }
    let updated = [...codes];
    if (editingId) {
      updated = updated.map((item) =>
        item.id === editingId ? { ...item, ...formData } : item
      );
    } else {
      updated.unshift({ id: Date.now(), ...formData });
    }
    saveCodes(updated);
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleDelete = (id) => {
    saveCodes(codes.filter((i) => i.id !== id));
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({ game: item.game, account: item.account, code: item.code, status: item.status });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleStatus = (id) => {
    const updated = codes.map((item) =>
      item.id === id
        ? { ...item, status: item.status === "ยังไม่ใช้งาน" ? "ใช้งานแล้ว" : "ยังไม่ใช้งาน" }
        : item
    );
    saveCodes(updated);
  };

  const filteredCodes = useMemo(() => {
    if (!search.trim()) return codes;
    const kw = search.toLowerCase();
    return codes.filter(
      (item) =>
        item.game.toLowerCase().includes(kw) ||
        item.account.toLowerCase().includes(kw) ||
        item.code.toLowerCase().includes(kw)
    );
  }, [codes, search]);

  return (
    <AdminLayout
      title="จัดการรหัสเกม"
      subtitle="เพิ่มแก้ไข ลบ และตรวจสอบสถานะรหัสเกมได้จากที่เดียว"
      actionLink="/admin"
      actionLabel="กลับแดชบอร์ด"
    >
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-center">
          <p className="text-sm text-slate-400">รหัสทั้งหมด</p>
          <p className="mt-2 text-3xl font-black text-white">{codes.length}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-center">
          <p className="text-sm text-slate-400">ยังไม่ใช้งาน</p>
          <p className="mt-2 text-3xl font-black text-emerald-400">{codes.filter((item) => item.status === "ยังไม่ใช้งาน").length}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-center">
          <p className="text-sm text-slate-400">ใช้งานแล้ว</p>
          <p className="mt-2 text-3xl font-black text-red-400">{codes.filter((item) => item.status === "ใช้งานแล้ว").length}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-center">
          <p className="text-sm text-slate-400">เกมที่มีรหัส</p>
          <p className="mt-2 text-3xl font-black text-cyan-300">{[...new Set(codes.map((item) => item.game))].length}</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="sticky top-20 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <h2 className="mb-6 text-2xl font-black">{editingId ? "แก้ไขรหัสเกม" : "เพิ่มรหัสเกม"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-400">หมวดเกม</label>
                <select name="game" value={formData.game} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400">
                  <option value="">-- เลือกเกม --</option>
                  {games.map((game) => (
                    <option key={game} value={game}>{game}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-400">ไอดีเกม</label>
                <input type="text" name="account" value={formData.account} onChange={handleChange} placeholder="เช่น UID 123456" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-400">รหัสสำหรับลูกค้า</label>
                <textarea rows="4" name="code" value={formData.code} onChange={handleChange} placeholder="ใส่รหัสเกม..." className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-400">สถานะ</label>
                <select name="status" value={formData.status} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400">
                  <option value="ยังไม่ใช้งาน">ยังไม่ใช้งาน</option>
                  <option value="ใช้งานแล้ว">ใช้งานแล้ว</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 rounded-xl bg-cyan-500 py-3 font-bold text-black hover:bg-cyan-400 transition">{editingId ? "บันทึกการแก้ไข" : "เพิ่มรหัสเกม"}</button>
                {editingId && (
                  <button type="button" onClick={() => { setEditingId(null); setFormData(emptyForm); }} className="rounded-xl border border-slate-700 px-4 py-3 hover:bg-slate-800">ยกเลิก</button>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h1 className="text-3xl font-black">คลังรหัสสินค้า</h1>
            <input type="text" placeholder="ค้นหา..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-cyan-400 md:w-72" />
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead className="border-b border-slate-800 bg-slate-950">
                  <tr>
                    <th className="px-6 py-4 text-left">เกม</th>
                    <th className="px-6 py-4 text-left">ไอดีเกม</th>
                    <th className="px-6 py-4 text-left">รหัส</th>
                    <th className="px-6 py-4 text-left">สถานะ</th>
                    <th className="px-6 py-4 text-left">จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCodes.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-6 py-10 text-center text-slate-500">ไม่มีข้อมูล</td>
                    </tr>
                  ) : (
                    filteredCodes.map((item) => (
                      <tr key={item.id} className="border-b border-slate-800/50 hover:bg-slate-950/50 transition-colors">
                        <td className="px-6 py-4 font-bold text-cyan-400">{item.game}</td>
                        <td className="px-6 py-4">{item.account}</td>
                        <td className="px-6 py-4 font-mono text-sm text-green-400">{item.code}</td>
                        <td className="px-6 py-4">
                          <button onClick={() => toggleStatus(item.id)} className={`rounded-full px-3 py-1 text-xs font-bold ${item.status === "ยังไม่ใช้งาน" ? "bg-green-500 text-black" : "bg-red-500 text-white"}`}>
                            {item.status}
                          </button>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button onClick={() => handleEdit(item)} className="rounded-lg bg-blue-600 px-3 py-1 text-sm font-semibold hover:bg-blue-500">แก้ไข</button>
                            <button onClick={() => handleDelete(item.id)} className="rounded-lg bg-red-600 px-3 py-1 text-sm font-semibold hover:bg-red-500">ลบ</button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
