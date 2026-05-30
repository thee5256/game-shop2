import React from "react";
import { Link } from "react-router-dom";

export default function AdminLayout({
  title,
  subtitle,
  action,
  actionLabel,
  actionLink,
  actionOnClick,
  children,
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-[-10%] h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <Link to="/admin" className="text-3xl font-black tracking-tight text-cyan-400 transition hover:text-cyan-300">
              GameStore Admin
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {actionLink && (
              <Link to={actionLink} className="rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-black transition hover:bg-cyan-400">
                {actionLabel}
              </Link>
            )}
            {actionOnClick && (
              <button onClick={actionOnClick} className="rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-black transition hover:bg-cyan-400">
                {actionLabel}
              </button>
            )}
            <Link
              to="/"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10"
            >
              กลับหน้าร้าน
            </Link>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-7xl px-6 py-10">
        <section className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-4xl font-black text-white">{title}</h1>
              {subtitle && <p className="mt-2 text-slate-400 max-w-3xl">{subtitle}</p>}
            </div>
            {actionLink || actionOnClick ? (
              <div className="flex flex-wrap gap-3">
                {actionLink && (
                  <Link to={actionLink} className="rounded-2xl bg-cyan-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-cyan-400">
                    {actionLabel}
                  </Link>
                )}
                {actionOnClick && (
                  <button onClick={actionOnClick} className="rounded-2xl bg-cyan-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-cyan-400">
                    {actionLabel}
                  </button>
                )}
              </div>
            ) : null}
          </div>
        </section>

        {children}
      </main>
    </div>
  );
}
