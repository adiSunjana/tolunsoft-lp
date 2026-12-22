import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tolunsoft.com"),
  title: "Tolunsoft — Pengembang Aplikasi Web, Android & Desktop",
  description:
    "Tolunsoft merancang dan membangun aplikasi web, Android, dan desktop yang andal, aman, dan mudah digunakan untuk kebutuhan operasional sehari-hari.",
  keywords: [
    "Tolunsoft",
    "pengembang perangkat lunak",
    "aplikasi web",
    "aplikasi Android",
    "aplikasi desktop",
    "software studio Indonesia",
    "Kudus",
    "Poultry & Livestock Manager",
    "Blok Q App",
    "Photo Editor & Print",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://tolunsoft.com",
    siteName: "Tolunsoft",
    title: "Tolunsoft — Pengembang Aplikasi Web, Android & Desktop",
    description:
      "Tolunsoft merancang dan membangun aplikasi web, Android, dan desktop yang andal, aman, dan mudah digunakan untuk kebutuhan operasional sehari-hari.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tolunsoft — Pengembang Aplikasi Web, Android & Desktop",
    description:
      "Tolunsoft merancang dan membangun aplikasi web, Android, dan desktop yang andal, aman, dan mudah digunakan untuk kebutuhan operasional sehari-hari.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="font-sans antialiased bg-[#F8FAF9] text-[#111827] selection:bg-[#E8F5EC] selection:text-[#157A3D] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
