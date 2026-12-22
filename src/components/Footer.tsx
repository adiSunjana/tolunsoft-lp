import Link from "next/link";
import { CONTACT_INFO } from "@/data/products";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-[#111827] text-gray-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block">
              <Logo inverted />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
              Pengembang perangkat lunak asal Indonesia yang membangun aplikasi
              web, Android, dan desktop untuk kebutuhan bisnis.
            </p>
          </div>

          {/* Column 2: Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Tautan
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#tentang"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Tentang
                </Link>
              </li>
              <li>
                <Link
                  href="/#produk"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Produk
                </Link>
              </li>
              <li>
                <Link
                  href="/#kontak"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privasi"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link
                  href="/syarat-ketentuan"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Syarat &amp; Ketentuan
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Kontak
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  {CONTACT_INFO.websiteDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-gray-400 sm:flex-row sm:items-center">
          <p>© 2024–2026 Tolunsoft. Seluruh hak cipta dilindungi.</p>
          <Link
            href="/admin"
            className="text-gray-500 transition-colors hover:text-gray-300"
          >
            Masuk admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
