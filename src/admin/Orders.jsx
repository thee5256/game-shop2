import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";

const STORAGE_KEY = "orders";
const STATUS_OPTIONS = ["ทั้งหมด", "สำเร็จ", "รอตรวจสอบ", "รอดำเนินการ", "ยกเลิก"];

const safeNum = (value) => {
  const number = Number(value);
  return Number.isNaN(number) ? 0 : number;
};

const safeStr = (value) => (typeof value === "string" || typeof value === "number" ? String(value) : "");

const getOrderTotal = (order) => {
  if (!order) return 0;
  if (order.total) return safeNum(order.total);
  if (order.product && typeof order.product === "object") {
    return safeNum(order.product.totalPrice || order.product.price || 0);
  }
  return 0;
};

const parseDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const formatDate = (value) => {
  const date = parseDate(value);
  if (!date) return "ไม่ระบุ";
  return date.toLocaleDateString("th-TH", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    maximumFractionDigits: 0,
  }).format(amount);

const getProductName = (order) => {
  if (!order.product) return "ไม่ระบุสินค้า";
  if (typeof order.product === "string") return order.product;
  if (typeof order.product === "object") return safeStr(order.product.name) || "ไม่ระบุสินค้า";
  return "ไม่ระบุสินค้า";
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [filterStatus, setFilterStatus] = useState("ทั้งหมด");
  const [searchQuery, setSearchQuery] = useState("");
  const [emailFilter, setEmailFilter] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      setOrders(Array.isArray(saved) ? saved : []);
    } catch {
      setOrders([]);
    }
  }, []);

  const summary = useMemo(() => {
    const totals = {
      total: orders.length,
      revenue: 0,
      complete: 0,
      pending: 0,
      reviewing: 0,
      canceled: 0,
    };
    orders.forEach((order) => {
      const amount = getOrderTotal(order);
      totals.revenue += amount;
      if (order.status === "สำเร็จ") totals.complete += 1;
      if (order.status === "รอดำเนินการ") totals.pending += 1;
      if (order.status === "รอตรวจสอบ") totals.reviewing += 1;
      if (order.status === "ยกเลิก") totals.canceled += 1;
    });
    return totals;
  }, [orders]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const byStatus =
        filterStatus === "ทั้งหมด" || order.status === filterStatus;
      const byEmail = emailFilter.trim()
        ? safeStr(order.email).toLowerCase().includes(emailFilter.toLowerCase())
        : true;
      const bySearch = searchQuery.trim()
        ? [safeStr(order.id), safeStr(order.customerName), getProductName(order)]
            .some((field) => field.toLowerCase().includes(searchQuery.toLowerCase()))
        : true;
      return byStatus && byEmail && bySearch;
    });
  }, [orders, filterStatus, searchQuery, emailFilter]);

  return (
    <AdminLayout
      title="จัดการคำสั่งซื้อ"
      subtitle="เรียกดู แก้ไขสถานะ และค้นหาคำสั่งซื้อทั้งหมดในระบบ"
      actionLink="/admin"
      actionLabel="กลับแดชบอร์ด"
    >
      <div className="mb-8 grid gap-4 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-center">
          <p className="text-sm text-slate-400">คำสั่งซื้อทั้งหมด</p>
          <p className="mt-2 text-3xl font-black text-white">{summary.total}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-center">
          <p className="text-sm text-slate-400">ยอดขายรวม</p>
          <p className="mt-2 text-3xl font-black text-cyan-300">{formatCurrency(summary.revenue)}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-center">
          <p className="text-sm text-slate-400">รอตรวจสอบ</p>
          <p className="mt-2 text-3xl font-black text-yellow-300">{summary.reviewing}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-center">
          <p className="text-sm text-slate-400">สำเร็จ</p>
          <p className="mt-2 text-3xl font-black text-emerald-400">{summary.complete}</p>
        </div>
      </div>

      <div className="mb-8 grid gap-4 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="text-sm font-semibold text-slate-400">กรองสถานะ</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="mt-3 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="text-sm font-semibold text-slate-400">ค้นหา</label>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหา ID / ชื่อ / สินค้า"
            className="mt-3 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 xl:col-span-2">
          <label className="text-sm font-semibold text-slate-400">ค้นหาด้วยอีเมล</label>
          <input
            type="email"
            value={emailFilter}
            onChange={(e) => setEmailFilter(e.target.value)}
            placeholder="กรอกอีเมลลูกค้า"
            className="mt-3 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px]">
            <thead className="border-b border-slate-800 bg-slate-950/80">
              <tr>
                <th className="px-6 py-4 text-left">คำสั่งซื้อ</th>
                <th className="px-6 py-4 text-left">ลูกค้า</th>
                <th className="px-6 py-4 text-left">สินค้า</th>
                <th className="px-6 py-4 text-left">ยอดรวม</th>
                <th className="px-6 py-4 text-left">สถานะ</th>
                <th className="px-6 py-4 text-left">วันที่</th>
                <th className="px-6 py-4 text-left">การจัดการ</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-10 text-center text-slate-500">ไม่พบคำสั่งซื้อ</td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-800/50 hover:bg-slate-950/50 transition-colors">
                    <td className="px-6 py-4 font-semibold">{safeStr(order.id)}</td>
                    <td className="px-6 py-4">{safeStr(order.customerName) || safeStr(order.email) || "ไม่ระบุ"}</td>
                    <td className="px-6 py-4 text-slate-300">{getProductName(order)}</td>
                    <td className="px-6 py-4 font-bold text-cyan-400">{formatCurrency(getOrderTotal(order))}</td>
                    <td className="px-6 py-4">
                      <select
                        value={order.status || "ไม่ระบุ"}
                        onChange={(e) => {
                          const updated = orders.map((item) =>
                            item.id === order.id ? { ...item, status: e.target.value } : item
                          );
                          setOrders(updated);
                          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
                        }}
                        className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                      >
                        {STATUS_OPTIONS.filter((status) => status !== "ทั้งหมด").map((status) => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4 text-slate-400">{formatDate(order.createdAt)}</td>
                    <td className="px-6 py-4">
                      <button type="button" className="rounded-lg bg-cyan-500 px-3 py-1 text-sm font-semibold text-black hover:bg-cyan-400">
                        ดูรายละเอียด
                      </button>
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
