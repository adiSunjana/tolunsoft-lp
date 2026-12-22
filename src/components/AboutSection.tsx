import { Headphones, Layers, ShieldCheck } from "lucide-react";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Aman & terpercaya",
    description:
      "Privasi pengguna dan keamanan data menjadi prioritas di setiap produk.",
  },
  {
    icon: Layers,
    title: "Andal",
    description:
      "Dibangun dengan standar modern agar stabil dan dapat diandalkan setiap hari.",
  },
  {
    icon: Headphones,
    title: "Dukungan lokal",
    description:
      "Dikembangkan di Indonesia dengan dukungan langsung untuk pengguna.",
  },
];

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="scroll-mt-20 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#157A3D]">
              TENTANG KAMI
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] leading-tight sm:text-4xl">
              Tim kecil yang fokus membuat perangkat lunak bermanfaat.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4B5563]">
              <p>
                Tolunsoft berfokus pada pembuatan solusi digital untuk usaha
                kecil dan menengah — mulai dari sistem manajemen berbasis web
                hingga aplikasi pendamping di perangkat Android.
              </p>
              <p>
                Kami percaya teknologi yang baik adalah teknologi yang sederhana
                untuk dipakai, jujur dalam menangani data, dan benar-benar
                menyelesaikan masalah nyata penggunanya.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-8">
            <blockquote className="rounded-2xl border border-[#E5E7EB] border-l-4 border-l-[#157A3D] bg-[#F8FAF9] p-6 sm:p-7">
              <p className="text-base font-medium leading-relaxed text-[#111827] sm:text-lg">
                &ldquo;Setiap aplikasi kami lengkap dengan kebijakan privasi
                yang jelas dan dukungan langsung dari pengembangnya.&rdquo;
              </p>
              <footer className="mt-4 text-xs font-bold uppercase tracking-wider text-[#157A3D]">
                Prinsip Tolunsoft
              </footer>
            </blockquote>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAF9] p-6 transition-all hover:border-[#157A3D]/30 hover:bg-white hover:shadow-sm"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F5EC] text-[#157A3D]">
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <h3 className="mt-4 text-lg font-bold tracking-tight text-[#111827]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
