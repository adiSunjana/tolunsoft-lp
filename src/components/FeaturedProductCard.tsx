import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  ShieldCheck,
  WifiOff,
} from "lucide-react";
import type { Product } from "@/data/products";

interface FeaturedProductCardProps {
  product: Product;
  onOpenModal: (product: Product, tab: "detail" | "privacy") => void;
}

export function FeaturedProductCard({
  product,
  onOpenModal,
}: FeaturedProductCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Product Copy & Features */}
        <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-sm font-extrabold shadow-sm"
              style={{
                backgroundColor: product.badgeBg,
                color: product.badgeText,
              }}
            >
              {product.initials}
            </span>
            <span className="inline-flex items-center rounded-full bg-[#E8F5EC] px-3.5 py-1 text-xs font-bold text-[#157A3D]">
              Produk unggulan · Android
            </span>
          </div>

          <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
            {product.name}
          </h3>
          <p className="mt-2.5 max-w-xl text-base leading-relaxed text-[#4B5563]">
            {product.description}
          </p>

          {product.features && (
            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {product.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 rounded-xl border border-[#E5E7EB]/80 bg-[#F8FAF9] px-3.5 py-2.5 text-sm font-medium text-[#1F2937]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#157A3D]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal(product, "detail")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#157A3D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#116331] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#157A3D] focus-visible:ring-offset-2"
            >
              Lihat detail
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {product.googlePlayUrl && (
              <a
                href={product.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D5DB] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#157A3D]/40 hover:bg-[#E8F5EC]/50"
              >
                Tersedia di Google Play
                <ExternalLink className="h-3.5 w-3.5 text-[#4B5563]" />
              </a>
            )}

            <button
              type="button"
              onClick={() => onOpenModal(product, "privacy")}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2.5 text-sm font-semibold text-[#4B5563] transition-colors hover:text-[#157A3D]"
            >
              <ShieldCheck className="h-4 w-4" />
              Kebijakan Privasi
            </button>
          </div>
        </div>

        {/* Right: Dual Mobile Screenshot Mockups */}
        <div
          aria-hidden="true"
          className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#E8F5EC] via-[#F2F9F4] to-[#E2F1E7] px-6 py-10 lg:col-span-5 lg:py-8"
        >
          <div className="relative flex items-end justify-center gap-4 sm:gap-5">
            {/* Phone 1: Flock Overview */}
            <div className="w-[152px] sm:w-[168px] -rotate-2 rounded-[26px] border-[5px] border-[#111827] bg-white p-3 shadow-xl shadow-[#157A3D]/15">
              <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#E5E7EB]" />
              <div className="rounded-xl bg-[#157A3D] p-2.5 text-white">
                <p className="text-[9px] font-medium text-[#D1FAE5]">
                  Flock Aktif
                </p>
                <p className="mt-0.5 text-base font-extrabold tabular-nums">
                  4.850
                </p>
                <div className="mt-1.5 flex items-center gap-1 text-[9px] font-semibold text-[#A7F3D0]">
                  <WifiOff className="h-2.5 w-2.5" />
                  <span>Mode Offline</span>
                </div>
              </div>

              <div className="mt-2.5 space-y-2">
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAF9] p-2">
                  <div className="flex items-center justify-between text-[9px] font-semibold text-[#111827]">
                    <span>Kandang A</span>
                    <span className="text-[#157A3D]">Sehat</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[#E5E7EB]">
                    <div className="h-1.5 w-4/5 rounded-full bg-[#157A3D]" />
                  </div>
                </div>
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAF9] p-2">
                  <div className="flex items-center justify-between text-[9px] font-semibold text-[#111827]">
                    <span>Kandang B</span>
                    <span className="text-[#157A3D]">Optimal</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[#E5E7EB]">
                    <div className="h-1.5 w-[92%] rounded-full bg-[#1B6B3A]" />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-[#E8F5EC] px-2 py-1.5 text-[9px] font-semibold text-[#157A3D]">
                  <ClipboardList className="h-3 w-3 shrink-0" />
                  <span>Catat Harian</span>
                </div>
              </div>
            </div>

            {/* Phone 2: Performance Metrics */}
            <div className="w-[152px] sm:w-[168px] translate-y-4 rotate-2 rounded-[26px] border-[5px] border-[#111827] bg-white p-3 shadow-xl shadow-black/15">
              <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#E5E7EB]" />
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold text-[#111827]">
                  Metrik Performa
                </p>
                <BarChart3 className="h-3.5 w-3.5 text-[#157A3D]" />
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                <div className="rounded-lg bg-[#F8FAF9] p-2 border border-[#E5E7EB]">
                  <p className="text-[8px] text-[#4B5563]">FCR</p>
                  <p className="text-xs font-extrabold tabular-nums text-[#157A3D]">
                    1,54
                  </p>
                </div>
                <div className="rounded-lg bg-[#F8FAF9] p-2 border border-[#E5E7EB]">
                  <p className="text-[8px] text-[#4B5563]">Survival</p>
                  <p className="text-xs font-extrabold tabular-nums text-[#111827]">
                    98,2%
                  </p>
                </div>
              </div>

              <div className="mt-2.5 rounded-lg border border-[#E5E7EB] bg-[#F8FAF9] p-2">
                <p className="text-[8px] font-semibold text-[#4B5563] mb-2">
                  Tren Produksi (7 Hari)
                </p>
                <div className="flex h-14 items-end gap-1">
                  {[42, 55, 48, 68, 74, 82, 95].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-t-sm bg-[#157A3D]"
                      style={{
                        height: `${h}%`,
                        opacity: 0.45 + i * 0.08,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-2.5 rounded-lg bg-[#111827] px-2.5 py-1.5 text-center text-[9px] font-semibold text-white">
                Ekspor Laporan PDF
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
