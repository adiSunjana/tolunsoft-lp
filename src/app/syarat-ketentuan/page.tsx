import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CONTACT_INFO } from "@/data/products";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan — Tolunsoft",
  description:
    "Syarat dan ketentuan penggunaan situs web serta produk perangkat lunak yang dikembangkan oleh Tolunsoft.",
  alternates: {
    canonical: "/syarat-ketentuan",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="flex-1 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#157A3D] transition-colors hover:text-[#116331]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke beranda
          </Link>

          <article className="mt-6 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F5EC] px-3.5 py-1 text-xs font-bold text-[#157A3D]">
              <FileText className="h-4 w-4" />
              Dokumen Legal
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Syarat &amp; Ketentuan
            </h1>
            <p className="mt-2 text-sm text-[#6B7280]">
              Pembaruan terakhir: 22 Desember 2026
            </p>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#374151] sm:text-base">
              <section>
                <h2 className="text-lg font-bold text-[#111827]">
                  1. Penggunaan Layanan
                </h2>
                <p className="mt-2">
                  Dengan mengakses situs web <strong>tolunsoft.com</strong> atau
                  menggunakan aplikasi yang diterbitkan oleh Tolunsoft, Anda
                  setuju untuk menggunakan produk kami secara sah dan sesuai
                  peraturan yang berlaku.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-[#111827]">
                  2. Lisensi &amp; Hak Cipta
                </h2>
                <p className="mt-2">
                  Seluruh merek, antarmuka, kode sumber, serta materi visual
                  pada produk Tolunsoft dilindungi hak cipta. Aplikasi desktop
                  berlisensi hanya boleh digunakan sesuai ketentuan lisensi
                  resmi yang diterima pengguna.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-[#111827]">
                  3. Ketersediaan &amp; Pembaruan
                </h2>
                <p className="mt-2">
                  Kami terus memperbarui aplikasi untuk menjaga keamanan,
                  stabilitas, dan kompatibilitas sistem operasi. Fitur tertentu
                  dapat disesuaikan sewaktu-waktu dengan pemberitahuan yang
                  wajar pada catatan rilis.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-[#111827]">
                  4. Kontak Resmi
                </h2>
                <p className="mt-2">
                  Pertanyaan terkait syarat penggunaan atau lisensi dapat
                  dikirim ke{" "}
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="font-semibold text-[#157A3D] underline underline-offset-2"
                  >
                    {CONTACT_INFO.email}
                  </a>{" "}
                  atau melalui alamat kantor kami di {CONTACT_INFO.address}.
                </p>
              </section>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
