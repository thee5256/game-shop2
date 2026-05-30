import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";

const ORDERS_KEY = "orders";
const PRODUCTS_KEY = "adminProducts";
const USERS_KEY = "adminUsers";

const menuItems = [
  { title: "จัดการสินค้า", description: "เพิ่ม แก้ไข และลบสินค้า", path: "/admin/products", icon: " " },
  { title: "เพิ่มรหัสเกม", description: "เพิ่มไอดีเกมหรือรหัสเกมใหม่", path: "/admin/add-account", icon: " ", featured: true },
  { title: "คำสั่งซื้อ", description: "ดูรายการสั่งซื้อทั้งหมด", path: "/admin/orders", icon: " " },
  { title: "รหัสเกม", description: "จัดการรหัสสินค้า", path: "/admin/codes", icon: " " },
  { title: "สมาชิก", description: "จัดการบัญชีผู้ใช้งาน", path: "/admin/users", icon: " " },
  { title: "ตั้งค่าร้าน", description: "ตั้งค่าชื่อร้าน โลโก้ และอื่น ๆ", path: "/admin/settings", icon: " " },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    maximumFractionDigits: 0,
  }).format(value);

const getOrderTotal = (order) => {
  if (!order) return 0;
  const rawTotal = order.total || order.product?.totalPrice || order.product?.price || 0;
  return Number(rawTotal) || 0;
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
  });
};

export default function Admin() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    try {
      const savedOrders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
      setOrders(Array.isArray(savedOrders) ? savedOrders : []);
    } catch {
      setOrders([]);
    }

    try {
      const savedProducts = JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || [];
      setProducts(Array.isArray(savedProducts) ? savedProducts : []);
    } catch {
      setProducts([]);
    }

    try {
      const savedUsers = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
      setUsers(Array.isArray(savedUsers) ? savedUsers : []);
    } catch {
      setUsers([]);
    }
  }, []);

  const now = useMemo(() => new Date(), []);

  const [weeklyRevenue, yearlyRevenue, totalRevenue, weekOrders, yearOrders] = useMemo(() => {
    const weekStart = new Date(now);
    weekStart.setHours(0, 0, 0, 0);
    weekStart.setDate(now.getDate() - 6);

    let weekly = 0;
    let yearly = 0;
    let total = 0;
    let weekCount = 0;
    let yearCount = 0;

    orders.forEach((order) => {
      const amount = getOrderTotal(order);
      const created = parseDate(order.createdAt);
      total += amount;

      if (created) {
        if (created >= weekStart) {
          weekly += amount;
          weekCount += 1;
        }
        if (created.getFullYear() === now.getFullYear()) {
          yearly += amount;
          yearCount += 1;
        }
      }
    });

    return [weekly, yearly, total, weekCount, yearCount];
  }, [orders, now]);

  const statusCounts = useMemo(() => {
    return orders.reduce(
      (acc, order) => {
        const status = order.status || "ไม่ระบุ";
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      },
      {
        สำเร็จ: 0,
        รอตรวจสอบ: 0,
        รอดำเนินการ: 0,
        ยกเลิก: 0,
        "ไม่ระบุ": 0,
      }
    );
  }, [orders]);

  const recentOrders = useMemo(() => {
    return [...orders]
      .sort((a, b) => parseDate(b.createdAt) - parseDate(a.createdAt))
      .slice(0, 5);
  }, [orders]);

  const orderSummary = useMemo(() => orders.length, [orders]);
  const productSummary = useMemo(() => products.length, [products]);
  const userSummary = useMemo(() => users.length, [users]);

  return (
    <AdminLayout
      title="แดชบอร์ดผู้ดูแลระบบ"
      subtitle="สรุปยอดขาย คำสั่งซื้อ สินค้า และสมาชิกแบบเรียลไทม์จาก localStorage"
    >
      <div className="relative mx-auto max-w-7xl px-6 py-10">
        <section className="mb-10 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-8 shadow-2xl shadow-cyan-500/5">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-2 inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-sm font-semibold text-cyan-400">
                Control Center
              </p>
              <h1 className="text-4xl font-black leading-tight md:text-5xl">แดชบอร์ดผู้ดูแลระบบ</h1>
              <p className="mt-3 max-w-3xl text-slate-400">
                สรุปยอดขาย คำสั่งซื้อ สินค้า และสมาชิกแบบ real-time จาก localStorage
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-center">
                <p className="text-sm text-slate-400">ยอดขายปีนี้</p>
                <p className="mt-3 text-3xl font-black text-cyan-300">{formatCurrency(yearlyRevenue)}</p>
                <p className="text-xs text-slate-500 mt-1">จาก {yearOrders} คำสั่งซื้อ</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-center">
                <p className="text-sm text-slate-400">ยอดขายสัปดาห์นี้</p>
                <p className="mt-3 text-3xl font-black text-emerald-400">{formatCurrency(weeklyRevenue)}</p>
                <p className="text-xs text-slate-500 mt-1">จาก {weekOrders} รายการ</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-6 text-2xl font-bold">ภาพรวมระบบ</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <p className="text-sm text-slate-400">รายได้รวม</p>
              <p className="mt-2 text-3xl font-black text-cyan-300">{formatCurrency(totalRevenue)}</p>
              <p className="mt-2 text-xs text-slate-500">จาก {orderSummary} คำสั่งซื้อทั้งหมด</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <p className="text-sm text-slate-400">คำสั่งซื้อทั้งหมด</p>
              <p className="mt-2 text-3xl font-black text-white">{orderSummary}</p>
              <p className="mt-2 text-xs text-slate-500">สำเร็จ {statusCounts.สำเร็จ || 0} รายการ</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <p className="text-sm text-slate-400">สินค้าในระบบ</p>
              <p className="mt-2 text-3xl font-black text-violet-300">{productSummary}</p>
              <p className="mt-2 text-xs text-slate-500">พร้อมขายทันที</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <p className="text-sm text-slate-400">สมาชิกทั้งหมด</p>
              <p className="mt-2 text-3xl font-black text-pink-300">{userSummary}</p>
              <p className="mt-2 text-xs text-slate-500">ฐานผู้ใช้งานของคุณ</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <p className="text-sm text-slate-400">รอตรวจสอบ</p>
              <p className="mt-2 text-3xl font-black text-yellow-300">{statusCounts["รอตรวจสอบ"] || 0}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <p className="text-sm text-slate-400">รอดำเนินการ</p>
              <p className="mt-2 text-3xl font-black text-blue-300">{statusCounts["รอดำเนินการ"] || 0}</p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-cyan-400">🚀 เริ่มต้นจัดการ</h2>
                <p className="mt-1 text-slate-400">เลือกเมนูเพื่อจัดการคลังสินค้าหรือดูคำสั่งซื้อทั้งหมด</p>
              </div>
              <Link to="/admin/add-account" className="rounded-2xl bg-cyan-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-cyan-400">
                เพิ่มรหัสเกมใหม่
              </Link>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-6 text-2xl font-bold">คำสั่งซื้อล่าสุด</h2>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            {recentOrders.length === 0 ? (
              <p className="text-slate-500">ยังไม่มีคำสั่งซื้อ</p>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="rounded-3xl border border-slate-800/70 bg-slate-950/60 p-4">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{formatDate(order.createdAt)}</p>
                        <p className="text-lg font-bold text-white">ใบสั่งซื้อ #{String(order.id).slice(-8)}</p>
                        <p className="text-slate-400 text-sm mt-1">{order.customerName || order.email || "ลูกค้าไม่ระบุ"}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-400">ยอดรวม</p>
                        <p className="text-2xl font-black text-cyan-300">{formatCurrency(getOrderTotal(order))}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                      <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">{order.status || "ไม่ระบุ"}</span>
                      <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">{getOrderTotal(order) > 0 ? formatCurrency(getOrderTotal(order)) : "ไม่มีราคา"}</span>
                      <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">{String(order.product?.name || order.product || "สินค้า").slice(0, 32)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold">เมนูจัดการระบบ</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((menu, index) => (
              <Link key={index} to={menu.path} className={`group rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 ${menu.featured ? "border-cyan-500/30 bg-cyan-500/5 shadow-xl shadow-cyan-500/10" : "border-white/10 bg-white/5 hover:border-cyan-500/20"}`}>
                <div className="mb-4 flex items-center justify-between">
                  <div className="text-5xl transition duration-300 group-hover:scale-110">{menu.icon}</div>
                  {menu.featured && <span className="rounded-full bg-cyan-500 px-3 py-1 text-xs font-bold text-black">NEW</span>}
                </div>
                <h3 className="mb-2 text-xl font-bold group-hover:text-cyan-400">{menu.title}</h3>
                <p className="text-slate-400">{menu.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
