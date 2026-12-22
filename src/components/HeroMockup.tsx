"use client";

import { motion } from "framer-motion";
import {
  Activity,
  AppWindow,
  Check,
  Database,
  LayoutDashboard,
  Lock,
  Settings,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const CHART_BARS = [
  { label: "Jan", height: 28 },
  { label: "Feb", height: 36 },
  { label: "Mar", height: 42 },
  { label: "Apr", height: 50 },
  { label: "Mei", height: 58 },
  { label: "Jun", height: 66 },
  { label: "Jul", height: 74 },
  { label: "Agu", height: 82 },
  { label: "Sep", height: 92 },
];

const APP_TILES = [
  { code: "PL", bg: "#157A3D", text: "#FFFFFF" },
  { code: "BQ", bg: "#0F766E", text: "#FFFFFF" },
  { code: "PT", bg: "#1D4ED8", text: "#FFFFFF" },
  { code: "DB", bg: "#4338CA", text: "#FFFFFF" },
  { code: "SH", bg: "#374151", text: "#FFFFFF" },
  { code: "NA", bg: "#B45309", text: "#FFFFFF" },
  { code: "TS", bg: "#0E7490", text: "#FFFFFF" },
  { code: "+8", bg: "#E8F5EC", text: "#157A3D" },
];

export function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-14 sm:pb-12">
      {/* Main Browser Window */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_24px_60px_-20px_rgba(17,24,39,0.16)]"
      >
        {/* Browser Chrome */}
        <div className="flex items-center gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
          </div>
          <div className="mx-auto flex flex-1 max-w-[260px] items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-[#4B5563]">
            <Lock className="h-3 w-3 text-[#157A3D]" />
            <span>tolunsoft.com</span>
          </div>
          <div className="w-10 hidden sm:block" aria-hidden="true" />
        </div>

        {/* App Body */}
        <div className="grid grid-cols-12 min-h-[300px] sm:min-h-[330px]">
          {/* Dark Sidebar */}
          <aside className="col-span-3 sm:col-span-3 flex flex-col justify-between bg-[#111827] p-3 text-white">
            <div className="space-y-4">
              <div className="flex items-center gap-2 px-1">
                <span className="h-5 w-5 rounded-md bg-[#157A3D] flex items-center justify-center text-[10px] font-extrabold">
                  T
                </span>
                <span className="hidden sm:inline text-xs font-bold tracking-tight text-white">
                  Studio
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 rounded-lg bg-[#157A3D]/25 px-2 py-1.5 text-[11px] font-semibold text-[#A7F3D0]">
                  <LayoutDashboard className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline truncate">Ringkasan</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium text-gray-400">
                  <AppWindow className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline truncate">Produk</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium text-gray-400">
                  <Database className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline truncate">Layanan</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium text-gray-400">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline truncate">Privasi</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium text-gray-400">
                  <Settings className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline truncate">Setelan</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-white/5 p-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="hidden sm:inline text-[10px] font-medium text-gray-300">
                  Sistem Aktif
                </span>
              </div>
            </div>
          </aside>

          {/* Main Dashboard Area */}
          <div className="col-span-9 sm:col-span-9 bg-[#F8FAF9] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#157A3D]">
                  Panel Produk
                </p>
                <p className="text-sm font-bold text-[#111827]">
                  Performa Portofolio
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F5EC] px-2.5 py-1 text-[10px] font-semibold text-[#157A3D]">
                <TrendingUp className="h-3 w-3" />
                Stabil
              </span>
            </div>

            {/* 3 Summary Cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-2.5 sm:p-3">
                <p className="text-[10px] font-medium text-[#4B5563]">
                  Aplikasi
                </p>
                <p className="mt-0.5 text-base sm:text-lg font-extrabold tabular-nums text-[#111827]">
                  15
                </p>
                <p className="text-[9px] font-semibold text-[#157A3D]">Aktif</p>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-2.5 sm:p-3">
                <p className="text-[10px] font-medium text-[#4B5563]">
                  Platform
                </p>
                <p className="mt-0.5 text-base sm:text-lg font-extrabold tabular-nums text-[#111827]">
                  3
                </p>
                <p className="text-[9px] font-medium text-[#4B5563] truncate">
                  Web·And·Win
                </p>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-2.5 sm:p-3">
                <p className="text-[10px] font-medium text-[#4B5563]">
                  Dukungan
                </p>
                <p className="mt-0.5 text-base sm:text-lg font-extrabold tabular-nums text-[#111827]">
                  24j
                </p>
                <p className="text-[9px] font-semibold text-[#157A3D]">
                  Respons
                </p>
              </div>
            </div>

            {/* Rising Green Gradient Bar Chart */}
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 sm:p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#111827]">
                  <Activity className="h-3.5 w-3.5 text-[#157A3D]" />
                  Pertumbuhan Rilis & Pengguna
                </span>
                <span className="text-[10px] font-medium text-[#4B5563] tabular-nums">
                  2024–2026
                </span>
              </div>

              <div className="flex h-28 sm:h-32 items-end justify-between gap-1.5 sm:gap-2">
                {CHART_BARS.map((bar, index) => (
                  <div
                    key={bar.label}
                    className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end"
                  >
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${bar.height}%` }}
                      transition={{
                        duration: 0.6,
                        delay: 0.15 + index * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="w-full rounded-t-md"
                      style={{
                        background:
                          index >= 6
                            ? "linear-gradient(180deg, #157A3D 0%, #34A853 100%)"
                            : "linear-gradient(180deg, #1B6B3A 0%, #A7E3BA 100%)",
                      }}
                    />
                    <span className="text-[9px] font-medium text-[#6B7280] hidden sm:block">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Card 1: Dark App Initials Grid (Bottom-Left) */}
      <motion.div
        initial={{ opacity: 0, x: -12, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-2 sm:-left-4 z-20 rounded-2xl border border-white/10 bg-[#111827] p-3 shadow-xl shadow-black/20"
      >
        <p className="mb-2 text-[10px] font-semibold tracking-wide text-gray-300">
          Katalog Aplikasi
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {APP_TILES.map((tile) => (
            <span
              key={tile.code}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[10px] font-extrabold tracking-tight shadow-sm"
              style={{ backgroundColor: tile.bg, color: tile.text }}
            >
              {tile.code}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Floating Card 2: White Update Confirmation (Bottom-Right) */}
      <motion.div
        initial={{ opacity: 0, x: 12, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-2 right-2 sm:-right-3 z-20 flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3 shadow-lg shadow-black/8"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F5EC] text-[#157A3D]">
          <Check className="h-5 w-5" strokeWidth={2.5} />
        </span>
        <div>
          <p className="text-xs font-bold text-[#111827] leading-tight">
            Konten diperbarui
          </p>
          <p className="text-[11px] text-[#4B5563] leading-tight mt-0.5">
            Disimpan dari panel admin
          </p>
        </div>
      </motion.div>
    </div>
  );
}
