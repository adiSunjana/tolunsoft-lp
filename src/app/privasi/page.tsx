import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CONTACT_INFO } from "@/data/products";

export const metadata: Metadata = {
  title: "Kebijakan Privasi — Tolunsoft",
  description:
    "Kebijakan privasi umum untuk situs web tolunsoft.com serta aplikasi web, Android, dan desktop yang dikembangkan oleh Tolunsoft.",
  alternates: {
    canonical: "/privasi",
  },
};

export default function PrivacyPolicyPage() {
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
              <ShieldCheck className="h-4 w-4" />
              Dokumen Legal
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Kebijakan Privasi
            </h1>
            <p className="mt-2 text-sm text-[#6B7280]">
              Pembaruan terakhir: 22 Desember 2026
            </p>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#374151] sm:text-base">
              <section>
                <h2 className="text-lg font-bold text-[#111827]">
                  1. Komitmen Privasi
                </h2>
                <p className="mt-2">
                  Tolunsoft menghargai privasi setiap pengguna situs web{" "}
                  <strong>tolunsoft.com</strong> serta seluruh aplikasi web,
                  Android, dan desktop yang kami kembangkan. Kami merancang
                  setiap produk dengan prinsip pengumpulan data seminimal
                  mungkin dan transparan.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-[#111827]">
                  2. Data yang Diproses
                </h2>
                <p className="mt-2">
                  Sebagian besar utilitas dan aplikasi desktop Tolunsoft
                  memproses data langsung secara lokal di perangkat Anda (tanpa
                  mengirim dokumen, foto, atau rekaman ke server kami). Untuk
                  aplikasi yang mendukung sinkronisasi opsional, data hanya
                  diproses saat pengguna mengaktifkannya.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-[#111827]">
                  3. Izin Perangkat
                </h2>
                <p className="mt-2">
                  Setiap izin yang diminta oleh aplikasi Android Tolunsoft
                  (seperti kamera, Bluetooth, penyimpanan, atau layanan VPN
                  lokal) hanya digunakan untuk menjalankan fitur inti aplikasi
                  yang dipilih pengguna.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-[#111827]">
                  4. Pembagian Data
                </h2>
                <p className="mt-2">
                  Tolunsoft tidak menjual, menyewakan, atau memperdagangkan data
                  pribadi pengguna kepada pihak ketiga.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-[#111827]">
                  5. Hubungi Kami
                </h2>
                <p className="mt-2">
                  Jika Anda memiliki pertanyaan terkait privasi atau ingin
                  meminta penjelasan khusus mengenai salah satu aplikasi kami,
                  silakan hubungi{" "}
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="font-semibold text-[#157A3D] underline underline-offset-2"
                  >
                    {CONTACT_INFO.email}
                  </a>{" "}
                  atau WhatsApp{" "}
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#157A3D] underline underline-offset-2"
                  >
                    {CONTACT_INFO.whatsappDisplay}
                  </a>
                  .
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
