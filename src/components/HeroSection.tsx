"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { HeroMockup } from "./HeroMockup";
import { ProductMarquee } from "./ProductMarquee";

const STATS = [
  { value: "15", label: "Aplikasi diterbitkan" },
  { value: "3", label: "Platform: web, Android, desktop" },
  { value: "2024", label: "Tahun berdiri" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-x-clip bg-[#F8FAF9]">
      {/* Subtle radial green glow on the right side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[560px] w-[560px] -translate-y-16 translate-x-1/4 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(21,122,61,0.12) 0%, rgba(232,245,236,0.55) 42%, rgba(248,250,249,0) 72%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#374151] shadow-xs">
              <span
                className="h-2 w-2 rounded-full bg-[#157A3D]"
                aria-hidden="true"
              />
              <span>Studio pengembang perangkat lunak · Kudus, Indonesia</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#111827] leading-[1.12] sm:text-5xl lg:text-[3.35rem]">
              Membangun aplikasi yang{" "}
              <span className="relative inline-block text-[#157A3D]">
                <span className="relative z-10">membantu bisnis</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded-sm bg-[#E8F5EC] sm:h-3.5"
                />
              </span>{" "}
              bekerja lebih baik.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              Tolunsoft merancang dan membangun aplikasi web, Android, dan
              desktop yang andal, aman, dan mudah digunakan untuk kebutuhan
              operasional sehari-hari.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/#produk"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#157A3D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#157A3D]/25 transition-all hover:bg-[#116331] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#157A3D] focus-visible:ring-offset-2"
              >
                Lihat Produk Kami
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#kontak"
                className="inline-flex items-center justify-center rounded-full border border-[#D1D5DB] bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#157A3D]/40 hover:bg-[#E8F5EC]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#157A3D] focus-visible:ring-offset-2"
              >
                Diskusikan Proyek
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E5E7EB] pt-7 sm:gap-6">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-extrabold tracking-tight tabular-nums text-[#111827] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#4B5563] sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <HeroMockup />
          </div>
        </div>
      </div>

      {/* Bottom Infinite Marquee */}
      <ProductMarquee />
    </section>
  );
}
