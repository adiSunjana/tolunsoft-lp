"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Globe,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/products";

const PURPOSE_OPTIONS = [
  "Dukungan aplikasi",
  "Kerja sama / proyek baru",
  "Pertanyaan umum",
] as const;

interface FormState {
  name: string;
  email: string;
  purpose: string;
  message: string;
  website: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  purpose: PURPOSE_OPTIONS[0],
  message: "",
  website: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (form.website.trim().length > 0) {
      setSubmitted(true);
      setSubmittedName(form.name.trim() || "Anda");
      return;
    }

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Mohon lengkapi nama, email, dan pesan Anda.");
      return;
    }

    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 650));
    setSubmitting(false);
    setSubmittedName(form.name.trim());
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="kontak"
      className="scroll-mt-20 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#157A3D]">
              KONTAK
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] leading-tight sm:text-4xl">
              Mari bicara tentang aplikasi Anda.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              Punya pertanyaan, butuh dukungan, atau ingin bekerja sama? Hubungi
              kami lewat kanal di bawah atau kirim pesan langsung.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F5EC] text-[#157A3D]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                    Email
                  </p>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="mt-0.5 inline-block text-sm font-semibold text-[#111827] transition-colors hover:text-[#157A3D] sm:text-base"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F5EC] text-[#157A3D]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                    WhatsApp
                  </p>
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-sm font-semibold tabular-nums text-[#111827] transition-colors hover:text-[#157A3D] sm:text-base"
                  >
                    {CONTACT_INFO.whatsappDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F5EC] text-[#157A3D]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                    Lokasi
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#374151]">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F5EC] text-[#157A3D]">
                  <Globe className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                    Situs web
                  </p>
                  <a
                    href={CONTACT_INFO.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-sm font-semibold text-[#111827] transition-colors hover:text-[#157A3D] sm:text-base"
                  >
                    {CONTACT_INFO.websiteDisplay}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E5E7EB] bg-[#F8FAF9] p-6 shadow-sm sm:p-8 lg:p-10">
              <h3 className="text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl">
                Hubungi Kami
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5563]">
                Kami biasanya membalas dalam 1×24 jam kerja.
              </p>

              {submitted ? (
                <div
                  role="status"
                  className="mt-8 rounded-2xl border border-[#157A3D]/25 bg-white p-6 text-center sm:p-8"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F5EC] text-[#157A3D]">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <h4 className="mt-4 text-lg font-bold text-[#111827]">
                    Pesan terkirim, terima kasih {submittedName}!
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    Kami telah mencatat pesan Anda secara lokal pada demo ini.
                    Untuk respons tercepat, Anda juga dapat menghubungi kami
                    melalui{" "}
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="font-semibold text-[#157A3D] underline underline-offset-2"
                    >
                      {CONTACT_INFO.email}
                    </a>{" "}
                    atau{" "}
                    <a
                      href={CONTACT_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#157A3D] underline underline-offset-2"
                    >
                      WhatsApp {CONTACT_INFO.whatsappDisplay}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex items-center justify-center rounded-full border border-[#D1D5DB] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#F8FAF9]"
                  >
                    Kirim pesan lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  {/* Anti-spam honeypot field */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
                  >
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, website: e.target.value }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#111827]"
                      >
                        Nama lengkap <span className="text-[#157A3D]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Nama Anda"
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="mt-2 block w-full rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors focus:border-[#157A3D] focus:outline-none focus:ring-2 focus:ring-[#157A3D]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#111827]"
                      >
                        Email <span className="text-[#157A3D]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="nama@email.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        className="mt-2 block w-full rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors focus:border-[#157A3D] focus:outline-none focus:ring-2 focus:ring-[#157A3D]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-purpose"
                      className="block text-sm font-semibold text-[#111827]"
                    >
                      Keperluan
                    </label>
                    <select
                      id="contact-purpose"
                      name="purpose"
                      value={form.purpose}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, purpose: e.target.value }))
                      }
                      className="mt-2 block w-full rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111827] transition-colors focus:border-[#157A3D] focus:outline-none focus:ring-2 focus:ring-[#157A3D]/20"
                    >
                      {PURPOSE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#111827]"
                    >
                      Pesan <span className="text-[#157A3D]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Ceritakan kebutuhan Anda…"
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      className="mt-2 block w-full resize-y rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors focus:border-[#157A3D] focus:outline-none focus:ring-2 focus:ring-[#157A3D]/20"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#157A3D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#157A3D]/20 transition-all hover:bg-[#116331] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Mengirim…
                      </>
                    ) : (
                      <>
                        Kirim Pesan
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
