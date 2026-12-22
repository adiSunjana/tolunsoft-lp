import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Panel Admin Tolunsoft",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAF9] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="mt-6 text-center">
          <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F5EC] text-[#157A3D]">
            <Lock className="h-5 w-5" />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#111827]">
            Panel Admin Tolunsoft
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Halaman masuk pengelola konten katalog produk. Hubungkan sistem
            autentikasi Anda sebelum mengaktifkan akses produksi.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F8FAF9] p-4 text-center text-xs font-medium text-[#4B5563]">
          Status: Mode pratinjau statis (autentikasi belum dikonfigurasi).
        </div>

        <Link
          href="/"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#157A3D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#116331]"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
