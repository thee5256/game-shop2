// src/admin/Settings.jsx
import React, { useState, useEffect } from "react";
import AdminLayout from "./AdminLayout";

export default function Settings() {
  const [settings, setSettings] = useState({
    storeName: "GameStore555",
    logoUrl: "",
    promptPay: "",
    qrCodeUrl: "",
    lineId: "",
  });

  // โหลดข้อมูลที่เคยบันทึกไว้
  useEffect(() => {
    const saved = localStorage.getItem("storeSettings");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        setSettings({
          storeName: parsed.storeName || "GameStore555",
          logoUrl: parsed.logoUrl || "",
          promptPay: parsed.promptPay || "",
          qrCodeUrl: parsed.qrCodeUrl || "",
          lineId: parsed.lineId || "",
        });
      } catch (error) {
        console.error("Error loading store settings:", error);
      }
    }
  }, []);

  // เปลี่ยนค่าจาก input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // อัปโหลดรูปและแปลงเป็น Base64
  const handleImageUpload = (e, field) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setSettings((prev) => ({
        ...prev,
        [field]: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  // บันทึกข้อมูลทั้งหมด
  const handleSave = () => {
    try {
      localStorage.setItem("storeSettings", JSON.stringify(settings));

      // แจ้งให้หน้าอื่น ๆ (เช่น Home.jsx) รีโหลดข้อมูลทันที
      window.dispatchEvent(new Event("storage"));

      alert("บันทึกการตั้งค่าเรียบร้อยแล้ว");
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("เกิดข้อผิดพลาดในการบันทึก");
    }
  };

  return (
    <AdminLayout
      title="ตั้งค่าร้านค้า"
      subtitle="แก้ไขชื่อร้าน โลโก้ และการชำระเงินจากที่เดียว"
      actionLink="/admin"
      actionLabel="กลับแดชบอร์ด"
    >
        <h1 className="mb-8 text-4xl font-bold">ตั้งค่าระบบร้านค้า</h1>

        <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl">
          {/* ชื่อร้าน */}
          <div>
            <label className="mb-2 block font-semibold">ชื่อร้านค้า</label>
            <input
              type="text"
              name="storeName"
              value={settings.storeName}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {/* โลโก้ร้าน */}
          <div>
            <label className="mb-2 block font-semibold">อัปโหลดโลโก้ร้าน</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "logoUrl")}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
            />

            {settings.logoUrl && (
              <div className="mt-4">
                <p className="mb-2 text-sm text-slate-400">ตัวอย่างโลโก้</p>
                <img
                  src={settings.logoUrl}
                  alt="Logo Preview"
                  className="h-28 w-28 rounded-2xl border border-slate-700 object-cover shadow-lg"
                />
              </div>
            )}
          </div>

          {/* PromptPay */}
          <div>
            <label className="mb-2 block font-semibold">เบอร์ PromptPay</label>
            <input
              type="text"
              name="promptPay"
              value={settings.promptPay}
              onChange={handleChange}
              placeholder="0812345678"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {/* QR Code */}
          <div>
            <label className="mb-2 block font-semibold">อัปโหลด QR Code</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "qrCodeUrl")}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
            />

            {settings.qrCodeUrl && (
              <div className="mt-4">
                <p className="mb-2 text-sm text-slate-400">ตัวอย่าง QR Code</p>
                <img
                  src={settings.qrCodeUrl}
                  alt="QR Code Preview"
                  className="h-48 w-48 rounded-2xl border border-slate-700 bg-white p-2 object-contain shadow-lg"
                />
              </div>
            )}
          </div>

          {/* Line ID */}
          <div>
            <label className="mb-2 block font-semibold">Line ID</label>
            <input
              type="text"
              name="lineId"
              value={settings.lineId}
              onChange={handleChange}
              placeholder="@gamestore555"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {/* Preview */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
            <h2 className="mb-4 text-xl font-bold text-cyan-400">
              ตัวอย่างข้อมูลที่จะบันทึก
            </h2>

            <div className="space-y-2 text-slate-300">
              <p>
                <strong>ชื่อร้าน:</strong> {settings.storeName || "-"}
              </p>
              <p>
                <strong>PromptPay:</strong> {settings.promptPay || "-"}
              </p>
              <p>
                <strong>Line ID:</strong> {settings.lineId || "-"}
              </p>
            </div>

            {settings.logoUrl && (
              <div className="mt-4">
                <p className="mb-2 font-semibold">โลโก้ร้าน</p>
                <img
                  src={settings.logoUrl}
                  alt="Store Logo"
                  className="h-20 w-20 rounded-xl border border-slate-700 object-cover"
                />
              </div>
            )}

            {settings.qrCodeUrl && (
              <div className="mt-4">
                <p className="mb-2 font-semibold">QR Code</p>
                <img
                  src={settings.qrCodeUrl}
                  alt="QR Code"
                  className="h-32 w-32 rounded-xl bg-white p-2 object-contain"
                />
              </div>
            )}
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="w-full rounded-xl bg-cyan-500 py-4 text-lg font-bold text-black transition hover:bg-cyan-400"
          >
            บันทึกการตั้งค่า
          </button>
        </div>
      </AdminLayout>
  );
}