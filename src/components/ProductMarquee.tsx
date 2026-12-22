import { ALL_PRODUCTS } from "@/data/products";

export function ProductMarquee() {
  const repeated = [...ALL_PRODUCTS, ...ALL_PRODUCTS];

  return (
    <div
      aria-label="Daftar produk Tolunsoft"
      className="relative overflow-hidden border-y border-[#E5E7EB] bg-white py-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent"
      />

      <div className="animate-marquee items-center gap-8">
        {repeated.map((product, index) => (
          <div
            key={`${product.id}-${index}`}
            className="flex shrink-0 items-center gap-3 pr-2"
          >
            <span
              className="flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-extrabold"
              style={{
                backgroundColor: product.badgeBg,
                color: product.badgeText,
              }}
            >
              {product.initials}
            </span>
            <span className="text-sm font-semibold text-[#374151] whitespace-nowrap">
              {product.name}
            </span>
            <span
              aria-hidden="true"
              className="ml-5 h-1.5 w-1.5 rounded-full bg-[#157A3D]/35"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
