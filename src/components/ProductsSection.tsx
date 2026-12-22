"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, ShieldCheck } from "lucide-react";
import {
  CATALOG_PRODUCTS,
  FEATURED_PRODUCT,
  FILTER_CATEGORIES,
  type FilterCategory,
  type Product,
} from "@/data/products";
import { FeaturedProductCard } from "./FeaturedProductCard";
import { ProductDetailModal } from "./ProductDetailModal";

export function ProductsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("Semua");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [modalTab, setModalTab] = useState<"detail" | "privacy">("detail");

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "Semua") return CATALOG_PRODUCTS;
    return CATALOG_PRODUCTS.filter((product) =>
      product.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      Semua: CATALOG_PRODUCTS.length,
      Bisnis: 0,
      Developer: 0,
      Utilitas: 0,
      "Edukasi & Keluarga": 0,
    };
    for (const product of CATALOG_PRODUCTS) {
      for (const cat of product.categories) {
        counts[cat] += 1;
      }
    }
    return counts;
  }, []);

  const handleOpenModal = (product: Product, tab: "detail" | "privacy") => {
    setActiveProduct(product);
    setModalTab(tab);
  };

  return (
    <section
      id="produk"
      className="scroll-mt-20 border-y border-[#E5E7EB] bg-[#F8FAF9] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#157A3D]">
            PRODUK
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] leading-tight sm:text-4xl">
            Aplikasi yang kami kembangkan
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
            Semua produk dikembangkan, dirawat, dan didukung langsung oleh
            Tolunsoft.
          </p>
        </div>

        {/* Featured Product Card */}
        <div className="mt-10">
          <FeaturedProductCard
            product={FEATURED_PRODUCT}
            onOpenModal={handleOpenModal}
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori produk"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#157A3D] focus-visible:ring-offset-2 ${
                    active
                      ? "bg-[#157A3D] text-white shadow-sm shadow-[#157A3D]/20"
                      : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#157A3D]/40 hover:text-[#111827]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#F3F4F6] text-[#4B5563]"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-[#4B5563] tabular-nums">
            Menampilkan {filteredProducts.length} dari {CATALOG_PRODUCTS.length}{" "}
            aplikasi katalog
          </p>
        </div>

        {/* Catalog Grid (14 Apps) */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#157A3D]/35 hover:shadow-md"
              >
                {/* Header: Badge & Platform Pills */}
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold shadow-xs transition-transform group-hover:scale-105"
                    style={{
                      backgroundColor: product.badgeBg,
                      color: product.badgeText,
                    }}
                  >
                    {product.initials}
                  </span>

                  <div className="flex flex-wrap justify-end gap-1.5">
                    {product.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-full bg-[#E8F5EC] px-2.5 py-0.5 text-[11px] font-bold text-[#157A3D]"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Title & Categories */}
                <h3 className="mt-4 text-lg font-bold tracking-tight text-[#111827] group-hover:text-[#157A3D] transition-colors">
                  {product.name}
                </h3>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                  {product.categories.join(" · ")}
                </p>

                {/* Description */}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                  {product.description}
                </p>

                {/* Footer Action Links */}
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#F3F4F6] pt-4 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => handleOpenModal(product, "detail")}
                    className="text-[#157A3D] transition-colors hover:text-[#116331] hover:underline underline-offset-2"
                  >
                    Detail
                  </button>

                  {product.googlePlayUrl && (
                    <a
                      href={product.googlePlayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#111827] transition-colors hover:text-[#157A3D]"
                    >
                      Google Play
                      <ExternalLink className="h-3 w-3 text-[#6B7280]" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => handleOpenModal(product, "privacy")}
                    className="ml-auto inline-flex items-center gap-1 text-[#4B5563] transition-colors hover:text-[#157A3D]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Privasi
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProductDetailModal
        product={activeProduct}
        activeTab={modalTab}
        onChangeTab={setModalTab}
        onClose={() => setActiveProduct(null)}
      />
    </section>
  );
}
