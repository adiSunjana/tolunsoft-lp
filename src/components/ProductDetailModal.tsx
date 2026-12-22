"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  ShieldCheck,
  X,
} from "lucide-react";
import type { Product } from "@/data/products";

interface ProductDetailModalProps {
  product: Product | null;
  activeTab: "detail" | "privacy";
  onChangeTab: (tab: "detail" | "privacy") => void;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  activeTab,
  onChangeTab,
  onClose,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail produk"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:bg-[#F8FAF9] hover:text-[#111827]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-start gap-4 pr-10">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-base font-extrabold shadow-sm"
                style={{
                  backgroundColor: product.badgeBg,
                  color: product.badgeText,
                }}
              >
                {product.initials}
              </span>
              <div>
                <h3
                  id="product-modal-title"
                  className="text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl"
                >
                  {product.name}
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {product.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-full bg-[#E8F5EC] px-2.5 py-0.5 text-[11px] font-bold text-[#157A3D]"
                    >
                      {platform}
                    </span>
                  ))}
                  {product.categories.map((category) => (
                    <span
                      key={category}
                      className="rounded-full border border-[#E5E7EB] bg-[#F8FAF9] px-2.5 py-0.5 text-[11px] font-semibold text-[#4B5563]"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-6 flex gap-2 border-b border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => onChangeTab("detail")}
                className={`border-b-2 px-3 pb-3 text-sm font-semibold transition-colors ${
                  activeTab === "detail"
                    ? "border-[#157A3D] text-[#157A3D]"
                    : "border-transparent text-[#4B5563] hover:text-[#111827]"
                }`}
              >
                Detail Aplikasi
              </button>
              <button
                type="button"
                onClick={() => onChangeTab("privacy")}
                className={`inline-flex items-center gap-1.5 border-b-2 px-3 pb-3 text-sm font-semibold transition-colors ${
                  activeTab === "privacy"
                    ? "border-[#157A3D] text-[#157A3D]"
                    : "border-transparent text-[#4B5563] hover:text-[#111827]"
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                Kebijakan Privasi
              </button>
            </div>

            {/* Body */}
            <div className="mt-5">
              {activeTab === "detail" ? (
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    {product.description}
                  </p>
                  <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAF9] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#157A3D]">
                      Keunggulan Utama
                    </p>
                    <ul className="mt-3 space-y-2">
                      {(product.features ?? product.highlights).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#1F2937]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#157A3D]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-[#E8F5EC] bg-[#E8F5EC]/50 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#157A3D]">
                      <ShieldCheck className="h-4 w-4" />
                      Ringkasan Privasi {product.name}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                      {product.privacySummary}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-[#4B5563]">
                    Untuk membaca ketentuan privasi umum Tolunsoft secara
                    lengkap, kunjungi halaman{" "}
                    <Link
                      href="/privasi"
                      onClick={onClose}
                      className="font-semibold text-[#157A3D] underline underline-offset-2 hover:text-[#116331]"
                    >
                      Kebijakan Privasi Tolunsoft
                    </Link>
                    .
                  </p>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#E5E7EB] pt-5">
              <Link
                href="/#kontak"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D5DB] bg-white px-4 py-2 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#F8FAF9]"
              >
                <Mail className="h-4 w-4 text-[#4B5563]" />
                Tanyakan Produk
              </Link>
              {product.googlePlayUrl ? (
                <a
                  href={product.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#157A3D] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#116331]"
                >
                  Google Play
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center rounded-full bg-[#157A3D] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#116331]"
                >
                  Tutup
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
