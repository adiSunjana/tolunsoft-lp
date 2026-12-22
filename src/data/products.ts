export type ProductCategory =
  | "Bisnis"
  | "Developer"
  | "Utilitas"
  | "Edukasi & Keluarga";

export type FilterCategory = "Semua" | ProductCategory;

export type Platform = "Android" | "Web" | "Desktop";

export interface Product {
  id: string;
  slug: string;
  name: string;
  initials: string;
  badgeBg: string;
  badgeText: string;
  platforms: Platform[];
  categories: ProductCategory[];
  description: string;
  features?: string[];
  googlePlayUrl?: string;
  featured?: boolean;
  privacySummary: string;
  highlights: string[];
}

export const FILTER_CATEGORIES: FilterCategory[] = [
  "Semua",
  "Bisnis",
  "Developer",
  "Utilitas",
  "Edukasi & Keluarga",
];

export const CONTACT_INFO = {
  email: "contact@tolunsoft.com",
  emailHref: "mailto:contact@tolunsoft.com",
  whatsappDisplay: "08122995054",
  whatsappHref: "https://wa.me/628122995054",
  address:
    "Gondosari, RT 006 / RW 002, Kel./Desa Gondosari, Kec. Gebog, Kab. Kudus, Jawa Tengah 59333, Indonesia",
  websiteDisplay: "tolunsoft.com",
  websiteHref: "https://tolunsoft.com",
} as const;

export const FEATURED_PRODUCT: Product = {
  id: "poultry-livestock-manager",
  slug: "poultry-livestock-manager",
  name: "Poultry & Livestock Manager",
  initials: "PL",
  badgeBg: "#157A3D",
  badgeText: "#FFFFFF",
  platforms: ["Android"],
  categories: ["Bisnis"],
  description:
    "Catat dan pantau operasional peternakan unggas dan ternak dari ponsel.",
  features: [
    "1. Flock Management",
    "2. Daily Recording",
    "3. Performance Metrics",
    "4. Reports & Export",
    "5. Works Offline, Syncs When You Want",
    "6. Optional subscribe premium",
  ],
  googlePlayUrl:
    "https://play.google.com/store/apps/details?id=com.tolunsoft.poultrylivestock",
  featured: true,
  privacySummary:
    "Data pencatatan ternak disimpan secara lokal di perangkat agar aplikasi tetap berfungsi penuh tanpa koneksi internet. Sinkronisasi cloud hanya aktif jika pengguna memilih masuk dan mengaktifkan pencadangan. Tolunsoft tidak menjual data operasional peternakan kepada pihak ketiga.",
  highlights: [
    "Kelola banyak kandang, siklus, dan populasi ternak dalam satu dasbor terstruktur.",
    "Pencatatan harian pakan, mortalitas, bobot, produksi telur, hingga biaya operasional.",
    "Hitung FCR, tingkat kematian, dan performa produksi secara otomatis.",
    "Ekspor laporan siap bagikan untuk evaluasi internal maupun mitra usaha.",
  ],
};

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: "blok-q-app",
    slug: "blok-q-app",
    name: "Blok Q App",
    initials: "BQ",
    badgeBg: "#0F766E",
    badgeText: "#FFFFFF",
    platforms: ["Android", "Web"],
    categories: ["Bisnis"],
    description:
      "Aplikasi pendamping untuk mengelola operasional harian secara praktis langsung dari ponsel — terhubung dengan layanan web Blok Q, mendukung cetak struk via printer Bluetooth, unggah berkas, dan notifikasi WhatsApp.",
    googlePlayUrl:
      "https://play.google.com/store/apps/details?id=com.tolunsoft.blokq",
    privacySummary:
      "Akses Bluetooth hanya dipakai untuk menghubungkan printer struk, dan izin penyimpanan/kamera hanya digunakan saat mengunggah berkas operasional. Data transaksi disinkronkan langsung ke layanan web Blok Q milik pengguna melalui koneksi terenkripsi.",
    highlights: [
      "Terhubung langsung dengan panel operasional web Blok Q.",
      "Mendukung cetak struk transaksi melalui printer termal Bluetooth.",
      "Unggah bukti berkas dan kirim notifikasi WhatsApp secara praktis.",
    ],
  },
  {
    id: "pdf-text-editor",
    slug: "pdf-text-editor",
    name: "PDF Text Editor",
    initials: "PT",
    badgeBg: "#1D4ED8",
    badgeText: "#FFFFFF",
    platforms: ["Desktop"],
    categories: ["Utilitas"],
    description:
      "Ubah teks di dokumen PDF langsung dari komputer, dengan lisensi resmi.",
    privacySummary:
      "Seluruh dokumen PDF diproses langsung secara lokal di komputer pengguna tanpa diunggah ke server eksternal. Aktivasi lisensi resmi hanya mengirimkan kode lisensi minimal untuk verifikasi.",
    highlights: [
      "Sunting teks pada dokumen PDF langsung dari aplikasi desktop.",
      "Pemrosesan lokal menjaga kerahasiaan dokumen kantor dan bisnis.",
      "Disediakan dengan lisensi resmi dan dukungan pembaruan langsung.",
    ],
  },
  {
    id: "mobiledb-admin",
    slug: "mobiledb-admin",
    name: "MobileDB Admin",
    initials: "DB",
    badgeBg: "#4338CA",
    badgeText: "#FFFFFF",
    platforms: ["Android"],
    categories: ["Developer"],
    description: "Kelola database server langsung dari genggaman.",
    googlePlayUrl:
      "https://play.google.com/store/apps/details?id=com.tolunsoft.mobiledbadmin",
    privacySummary:
      "Kredensial koneksi database disimpan terenkripsi hanya di perangkat pengguna. Aplikasi terhubung langsung ke server database yang Anda tentukan tanpa melewati server perantara Tolunsoft.",
    highlights: [
      "Akses tabel, jalankan query, dan tinjau data langsung dari ponsel.",
      "Koneksi langsung ke server pengguna tanpa perantara pihak ketiga.",
      "Cocok untuk pengecekan cepat saat jauh dari komputer kerja.",
    ],
  },
  {
    id: "mobile-remote-ssh",
    slug: "mobile-remote-ssh",
    name: "Mobile Remote SSH",
    initials: "SH",
    badgeBg: "#1F2937",
    badgeText: "#FFFFFF",
    platforms: ["Android"],
    categories: ["Developer"],
    description: "Akses dan kelola server melalui SSH dari mana saja.",
    privacySummary:
      "Kunci SSH, host, dan kredensial sesi hanya disimpan secara lokal di perangkat pengguna. Tidak ada perintah terminal atau riwayat sesi yang dikirim ke server Tolunsoft.",
    highlights: [
      "Kelola profil server dan buka sesi terminal SSH dari Android.",
      "Dukungan manajemen koneksi yang ringkas untuk kebutuhan darurat.",
      "Seluruh lalu lintas terenkripsi langsung antara perangkat dan server Anda.",
    ],
  },
  {
    id: "netalert",
    slug: "netalert",
    name: "NetAlert",
    initials: "NA",
    badgeBg: "#B45309",
    badgeText: "#FFFFFF",
    platforms: ["Android"],
    categories: ["Developer"],
    description:
      "Pantau koneksi jaringan dan dapatkan peringatan saat ada masalah.",
    privacySummary:
      "Konfigurasi endpoint dan log pemeriksaan jaringan tetap tersimpan di perangkat pengguna. NetAlert hanya melakukan pemeriksaan ke alamat yang secara eksplisit ditambahkan oleh pengguna.",
    highlights: [
      "Pemantauan ketersediaan host dan kualitas koneksi jaringan.",
      "Peringatan cepat saat terjadi gangguan atau lonjakan latensi.",
      "Dirancang ringan untuk memantau layanan operasional harian.",
    ],
  },
  {
    id: "tun2socks",
    slug: "tun2socks",
    name: "Tun2Socks",
    initials: "TS",
    badgeBg: "#0E7490",
    badgeText: "#FFFFFF",
    platforms: ["Android"],
    categories: ["Developer"],
    description: "Teruskan lalu lintas perangkat melalui proxy SOCKS.",
    privacySummary:
      "Aplikasi menggunakan layanan VPN Android untuk mengarahkan lalu lintas ke server proxy SOCKS pilihan pengguna sendiri. Tolunsoft tidak mengoperasikan server logging atau menyimpan aktivitas penjelajahan Anda.",
    highlights: [
      "Mengarahkan lalu lintas perangkat melalui proxy SOCKS yang dikonfigurasi sendiri.",
      "Antarmuka sederhana untuk mengaktifkan dan menghentikan sesi dengan cepat.",
      "Ideal untuk pengujian jaringan dan kebutuhan pengembangan aplikasi.",
    ],
  },
  {
    id: "luna-ai",
    slug: "luna-ai",
    name: "Luna AI",
    initials: "LA",
    badgeBg: "#7C3AED",
    badgeText: "#FFFFFF",
    platforms: ["Android"],
    categories: ["Utilitas"],
    description: "Asisten AI untuk bertanya, menulis, dan belajar.",
    privacySummary:
      "Pesan yang dikirimkan hanya diproses untuk menghasilkan jawaban yang diminta pengguna. Tolunsoft tidak menggunakan percakapan pribadi untuk tujuan periklanan terselubung dan menyediakan opsi penghapusan riwayat di aplikasi.",
    highlights: [
      "Membantu menjawab pertanyaan, menyusun draf tulisan, dan merangkum materi.",
      "Pengalaman percakapan cepat dan bersih untuk aktivitas belajar harian.",
      "Mendukung produktivitas pengguna dengan antarmuka berbahasa jelas.",
    ],
  },
  {
    id: "shrinkclip",
    slug: "shrinkclip",
    name: "ShrinkClip",
    initials: "SC",
    badgeBg: "#059669",
    badgeText: "#FFFFFF",
    platforms: ["Android"],
    categories: ["Utilitas"],
    description: "Perkecil ukuran video tanpa mengorbankan kualitas.",
    googlePlayUrl:
      "https://play.google.com/store/apps/details?id=com.tolunsoft.shrinkclip",
    privacySummary:
      "Proses kompresi video dilakukan langsung di perangkat pengguna (on-device). File video tidak diunggah ke server Tolunsoft sehingga privasi dokumentasi pribadi maupun bisnis tetap terjaga.",
    highlights: [
      "Kompresi video lokal tanpa memerlukan koneksi internet.",
      "Pilihan keseimbangan ukuran file dan ketajaman gambar yang mudah dipahami.",
      "Praktis untuk menghemat ruang simpan atau mempercepat pengiriman video.",
    ],
  },
  {
    id: "deep-sleep-sounds",
    slug: "deep-sleep-sounds",
    name: "Deep Sleep Sounds",
    initials: "DS",
    badgeBg: "#334155",
    badgeText: "#FFFFFF",
    platforms: ["Android"],
    categories: ["Utilitas"],
    description: "Suara relaksasi untuk membantu tidur lebih nyenyak.",
    privacySummary:
      "Aplikasi tidak memerlukan akses ke kontak, lokasi, maupun mikrofon pengguna. Pengaturan timer dan daftar suara favorit disimpan secara lokal di perangkat.",
    highlights: [
      "Koleksi suara alam dan white noise untuk istirahat maupun fokus.",
      "Fitur pengatur waktu otomatis agar audio berhenti saat Anda terlelap.",
      "Dapat diputar dengan nyaman tanpa mengganggu notifikasi lain.",
    ],
  },
  {
    id: "ghost-cam",
    slug: "ghost-cam",
    name: "Ghost Cam",
    initials: "GC",
    badgeBg: "#4B5563",
    badgeText: "#FFFFFF",
    platforms: ["Android"],
    categories: ["Utilitas"],
    description: "Kamera praktis untuk merekam dengan lebih leluasa.",
    privacySummary:
      "Izin kamera dan mikrofon hanya aktif saat pengguna memulai perekaman. Seluruh hasil rekaman tersimpan langsung di penyimpanan perangkat pengguna dan tidak dikirim ke server eksternal.",
    highlights: [
      "Kontrol perekaman yang ringkas dan responsif di berbagai perangkat Android.",
      "Hasil video langsung tersimpan secara lokal di perangkat pengguna.",
      "Penggunaan izin minimal yang transparan dan mudah ditinjau.",
    ],
  },
  {
    id: "kalender-indonesia",
    slug: "kalender-indonesia",
    name: "Kalender Indonesia",
    initials: "KI",
    badgeBg: "#BE123C",
    badgeText: "#FFFFFF",
    platforms: ["Android"],
    categories: ["Utilitas"],
    description: "Kalender lengkap dengan hari libur nasional Indonesia.",
    googlePlayUrl:
      "https://play.google.com/store/apps/details?id=com.tolunsoft.kalenderindonesia",
    privacySummary:
      "Aplikasi menampilkan daftar tanggal dan hari libur nasional tanpa meminta akses akun email atau kalender pribadi pengguna kecuali diaktifkan secara sukarela untuk catatan lokal.",
    highlights: [
      "Dilengkapi jadwal hari libur nasional dan cuti bersama Indonesia.",
      "Tampilan bulanan bersih yang nyaman untuk merencanakan jadwal kerja.",
      "Ringan, cepat dibuka, dan tetap dapat diakses tanpa koneksi internet.",
    ],
  },
  {
    id: "huruf-arab-hijaiyah",
    slug: "huruf-arab-hijaiyah",
    name: "Huruf Arab (Hijaiyah)",
    initials: "HA",
    badgeBg: "#15803D",
    badgeText: "#FFFFFF",
    platforms: ["Android"],
    categories: ["Edukasi & Keluarga"],
    description: "Belajar mengenal huruf hijaiyah dengan cara menyenangkan.",
    privacySummary:
      "Dirancang ramah anak dan keluarga: aplikasi tidak mengumpulkan data identitas pribadi anak, tidak memerlukan registrasi akun, dan seluruh materi dasar dapat diakses dengan aman di perangkat.",
    highlights: [
      "Pengenalan bentuk dan pelafalan huruf hijaiyah secara bertahap.",
      "Antarmuka jelas dengan ukuran tombol nyaman untuk anak-anak.",
      "Cocok untuk mendampingi waktu belajar di rumah maupun sekolah.",
    ],
  },
  {
    id: "mewarnai-anak",
    slug: "mewarnai-anak",
    name: "Mewarnai Anak",
    initials: "MA",
    badgeBg: "#EA580C",
    badgeText: "#FFFFFF",
    platforms: ["Android"],
    categories: ["Edukasi & Keluarga"],
    description: "Aktivitas mewarnai yang aman dan seru untuk anak.",
    privacySummary:
      "Aplikasi dibuat khusus untuk aktivitas keluarga tanpa meminta lokasi, kontak, atau data pribadi anak. Karya mewarnai yang disimpan hanya masuk ke galeri perangkat atas izin orang tua.",
    highlights: [
      "Pilihan gambar ramah anak dengan palet warna cerah yang mudah dipakai.",
      "Melatih kreativitas dan koordinasi motorik halus dengan aman.",
      "Antarmuka sederhana tanpa menu membingungkan bagi pengguna kecil.",
    ],
  },
  {
    id: "photo-editor-print",
    slug: "photo-editor-print",
    name: "Photo Editor & Print",
    initials: "PE",
    badgeBg: "#0369A1",
    badgeText: "#FFFFFF",
    platforms: ["Desktop"],
    categories: ["Bisnis", "Utilitas"],
    description:
      "Aplikasi desktop Windows yang cepat dan serba ada untuk mengedit sekaligus mencetak foto tanpa ribet. Hapus dan ganti latar belakang otomatis dengan AI lokal di perangkat, potong rasio cetak standar, sesuaikan pencahayaan, dan tata beberapa foto dalam satu halaman untuk dicetak atau diekspor ke PDF. Tanpa cloud, tanpa iklan, tanpa pelacakan.",
    privacySummary:
      "100% berjalan lokal di komputer Windows Anda. Penghapusan latar belakang AI, penyesuaian warna, tata letak cetak, hingga ekspor PDF dilakukan sepenuhnya offline tanpa cloud, tanpa iklan, dan tanpa pelacakan.",
    highlights: [
      "Hapus & ganti latar belakang otomatis menggunakan AI lokal di perangkat.",
      "Potong rasio cetak standar (pas foto, 3R, 4R, dan lainnya) serta atur pencahayaan.",
      "Tata beberapa foto dalam satu halaman untuk cetak langsung atau ekspor ke PDF.",
      "Tanpa cloud, tanpa iklan, tanpa pelacakan — privasi foto pelanggan aman 100%.",
    ],
  },
];

export const ALL_PRODUCTS: Product[] = [FEATURED_PRODUCT, ...CATALOG_PRODUCTS];
