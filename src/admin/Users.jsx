import React, { useEffect, useMemo, useState } from "react";
import AdminLayout from "./AdminLayout";

const USER_STORAGE_KEY = "adminUsers";
const defaultUsers = [
  {
    id: 1,
    username: "Meryjane",
    email: "meryjane@example.com",
    role: "admin",
    status: "ใช้งานปกติ",
  },
  {
    id: 2,
    username: "Player01",
    email: "player01@example.com",
    role: "customer",
    status: "ใช้งานปกติ",
  },
  {
    id: 3,
    username: "GamerX",
    email: "gamerx@example.com",
    role: "customer",
    status: "ระงับการใช้งาน",
  },
];

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem(USER_STORAGE_KEY)) || [];
    setUsers(savedUsers.length ? savedUsers : defaultUsers);
  }, []);

  const filteredUsers = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return users;

    return users.filter(
      (user) =>
        user.username.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword) ||
        user.role.toLowerCase().includes(keyword) ||
        user.status.toLowerCase().includes(keyword)
    );
  }, [search, users]);

  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.status === "ใช้งานปกติ").length;
  const suspendedUsers = users.filter((user) => user.status !== "ใช้งานปกติ").length;

  return (
    <AdminLayout
      title="จัดการสมาชิก"
      subtitle="ตรวจสอบบัญชีสมาชิก และสถานะการใช้งานของลูกค้า"
      actionLink="/admin"
      actionLabel="กลับแดชบอร์ด"
    >
      <div className="mb-8 grid gap-3 sm:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-center">
          <p className="text-sm text-slate-400">สมาชิกทั้งหมด</p>
          <p className="mt-2 text-3xl font-black text-cyan-300">{totalUsers}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-center">
          <p className="text-sm text-slate-400">สมาชิกปกติ</p>
          <p className="mt-2 text-3xl font-black text-emerald-400">{activeUsers}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-center">
          <p className="text-sm text-slate-400">ระงับการใช้งาน</p>
          <p className="mt-2 text-3xl font-black text-yellow-400">{suspendedUsers}</p>
        </div>
      </div>

      <div className="mb-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold">ค้นหาสมาชิก</h2>
            <p className="text-sm text-slate-500">ค้นหาชื่อผู้ใช้ อีเมล หรือสถานะ</p>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหา..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400 sm:w-80"
          />
        </div>
      </div>

      <div className="glass overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead className="border-b border-slate-800 bg-slate-950/80">
              <tr>
                <th className="px-6 py-4 text-left">ชื่อผู้ใช้</th>
                <th className="px-6 py-4 text-left">อีเมล</th>
                <th className="px-6 py-4 text-left">สิทธิ์</th>
                <th className="px-6 py-4 text-left">สถานะ</th>
                <th className="px-6 py-4 text-left">จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-slate-500">ไม่พบสมาชิก</td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-slate-800/50 hover:bg-slate-950/50 transition-colors">
                    <td className="px-6 py-4 font-semibold">{user.username}</td>
                    <td className="px-6 py-4 text-slate-300">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${user.role === "admin" ? "bg-yellow-500 text-black" : "bg-cyan-500 text-black"}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${user.status === "ใช้งานปกติ" ? "bg-emerald-500 text-black" : "bg-red-500 text-white"}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="rounded-lg bg-yellow-500 px-3 py-1 text-sm font-semibold text-black hover:bg-yellow-400">แก้ไข</button>
                        <button className="rounded-lg bg-red-600 px-3 py-1 text-sm font-semibold hover:bg-red-500">ระงับ</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
