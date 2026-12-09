export interface FeatureItem {
  id: string;
  name: string;
  category: 'Fondasi' | 'Operasional' | 'Transaksi' | 'Laporan';
  hours: number;
  description: string;
}

export type TeamLevel = 'Junior' | 'Advance' | 'Pro';

export interface PricingTier {
  id: string;
  level: TeamLevel;
  name: string;
  hoursPerMonth: number;
  teamComposition: string;
  priceMonthly: number;
  /** Biaya add-on perpanjangan +1 bulan (di luar paket). */
  extensionMonthly?: number;
  /** Paket Advance/Pro ditampilkan sebagai "Mulai dari". */
  startFrom?: boolean;
  popular?: boolean;
  idealFor: string;
  deliverables: string[];
}

export interface QaPackage {
  id: string;
  name: string;
  testCases: string;
  price: number;
}

/** Tarif add-on jam kerja (estimasi pekerjaan per fitur). */
export const HOURLY_ADDON_RATE = 100000;
/** Tarif add-on pengujian tambahan per test case. */
export const QA_TESTCASE_ADDON_RATE = 30000;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '6281122334455';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const ESTIMATOR_FEATURES: FeatureItem[] = [
  {
    id: 'db-arch',
    name: 'Setup Database & Arsitektur Sistem',
    category: 'Fondasi',
    hours: 6,
    description: 'Skema relasi data, migrasi awal, dan konfigurasi server produksi yang aman.',
  },
  {
    id: 'auth-role',
    name: 'Login & Manajemen Role User',
    category: 'Fondasi',
    hours: 4,
    description: 'Hak akses bertingkat (Owner, Admin, Kasir, Gudang) beserta audit log login.',
  },
  {
    id: 'crud-master',
    name: 'Modul CRUD Data Master',
    category: 'Operasional',
    hours: 5,
    description: 'Kelola produk, supplier, pelanggan, atau cabang dengan pencarian dan filter cepat.',
  },
  {
    id: 'dashboard-analytics',
    name: 'Dashboard Analitik Real-Time',
    category: 'Laporan',
    hours: 8,
    description: 'Ringkasan omzet harian, margin profit, tren produk terlaris, dan performa tim.',
  },
  {
    id: 'inventory-multi',
    name: 'Manajemen Stok & Gudang Multi-Cabang',
    category: 'Operasional',
    hours: 12,
    description: 'Kartu stok otomatis, mutasi antar gudang, dan peringatan minimum stok.',
  },
  {
    id: 'crm-pipeline',
    name: 'Modul CRM & Pipeline Penjualan',
    category: 'Operasional',
    hours: 10,
    description: 'Pelacakan prospek dari penawaran hingga closing beserta riwayat follow-up.',
  },
  {
    id: 'payment-gateway',
    name: 'Integrasi Payment Gateway (Midtrans / Xendit)',
    category: 'Transaksi',
    hours: 10,
    description: 'Pembayaran otomatis via QRIS, Virtual Account, dan rekonsiliasi status lunas.',
  },
  {
    id: 'whatsapp-notif',
    name: 'Notifikasi WhatsApp Gateway Otomatis',
    category: 'Transaksi',
    hours: 6,
    description: 'Kirim invoice, pengingat jatuh tempo, dan status pesanan otomatis ke pelanggan.',
  },
  {
    id: 'export-report',
    name: 'Export Laporan Keuangan Excel & PDF',
    category: 'Laporan',
    hours: 4,
    description: 'Cetak invoice resmi, surat jalan, dan rekap penjualan siap lapor pembukuan.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'junior-starter',
    level: 'Junior',
    name: 'Junior Starter',
    hoursPerMonth: 40,
    teamComposition: 'Junior Developer + Project Management & QA Lite',
    priceMonthly: 3000000,
    extensionMonthly: 3300000,
    idealFor: 'UMKM yang mulai mendigitalkan pencatatan manual atau merilis sistem operasional inti.',
    deliverables: [
      '40 Jam kuota kerja efektif per bulan',
      '1 Junior Full-Stack Developer teralokasi',
      'Termasuk Project Management + QA Lite',
      'Laporan progres sprint mingguan',
      'Roll-over sisa jam hingga 25% ke bulan berikutnya',
    ],
  },
  {
    id: 'junior-growth',
    level: 'Junior',
    name: 'Junior Growth',
    hoursPerMonth: 70,
    teamComposition: 'Junior Developer + Project Management & QA Lite',
    priceMonthly: 5000000,
    extensionMonthly: 5500000,
    popular: true,
    idealFor: 'Bisnis bertumbuh yang butuh ERP mini, CRM, manajemen multi-gudang, dan integrasi API.',
    deliverables: [
      '70 Jam kuota kerja efektif per bulan',
      '1 Junior Full-Stack Developer teralokasi',
      'Termasuk Project Management + QA Lite',
      'Prioritas perbaikan bug & monitoring produksi',
      'Roll-over sisa jam hingga 25% ke bulan berikutnya',
    ],
  },
  {
    id: 'junior-scale',
    level: 'Junior',
    name: 'Junior Scale',
    hoursPerMonth: 100,
    teamComposition: 'Junior Developer + Project Management & QA Lite',
    priceMonthly: 7000000,
    extensionMonthly: 7500000,
    idealFor: 'Operasional intensif yang mengeksekusi banyak modul secara paralel setiap bulan.',
    deliverables: [
      '100 Jam kuota kerja efektif per bulan',
      '1 Junior Full-Stack Developer teralokasi',
      'Termasuk Project Management + QA Lite',
      'Prioritas perbaikan bug & monitoring produksi',
      'Roll-over sisa jam hingga 25% ke bulan berikutnya',
    ],
  },
];

export const LEVEL_TIERS: PricingTier[] = [
  {
    id: 'advance',
    level: 'Advance',
    name: 'Advance Level',
    hoursPerMonth: 0,
    teamComposition: 'Advance Developer + Project Management & QA Lite',
    priceMonthly: 5000000,
    startFrom: true,
    idealFor: 'Bisnis dengan alur kerja kompleks yang butuh developer berpengalaman arsitektur sistem.',
    deliverables: [
      'Kuota jam fleksibel — mulai dari paket Junior',
      'Advance Developer berpengalaman arsitektur bisnis',
      'Termasuk Project Management + QA Lite',
      'Optimasi performa & integrasi API pihak ketiga',
      'Roll-over sisa jam hingga 25% ke bulan berikutnya',
    ],
  },
  {
    id: 'pro',
    level: 'Pro',
    name: 'Pro Level',
    hoursPerMonth: 0,
    teamComposition: 'Senior / Pro Developer + Project Management & QA Lite',
    priceMonthly: 9000000,
    startFrom: true,
    idealFor: 'Perusahaan skala menengah dengan trafik tinggi dan integrasi sistem yang kompleks.',
    deliverables: [
      'Kuota jam fleksibel — mulai dari paket Junior',
      'Senior Developer atau kombinasi Frontend & Backend',
      'Termasuk Project Management + QA Lite',
      'Arsitektur skalabilitas & dokumentasi teknis lengkap',
      'Roll-over sisa jam hingga 25% ke bulan berikutnya',
    ],
  },
];

export const QA_PACKAGES: QaPackage[] = [
  { id: 'qa-lite', name: 'QA Lite', testCases: '100 Test Case', price: 250000 },
  { id: 'qa-advance', name: 'QA Advance', testCases: '250 Test Case', price: 600000 },
  { id: 'qa-pro', name: 'QA Pro', testCases: '> 500 Test Case', price: 1000000 },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'rollover',
    question: 'Bagaimana aturan jika kuota jam kerja bulanan tidak habis terpakai?',
    answer:
      'Sisa jam kerja Anda tidak langsung hangus. LACONIQ menyediakan fasilitas Roll-Over hingga 25% dari total kuota bulanan ke bulan berikutnya (selama berlangganan aktif), atau dapat dialihkan untuk pekerjaan optimasi, audit keamanan, dan pemeliharaan sistem.',
  },
  {
    id: 'topup',
    question: 'Bagaimana jika di tengah bulan bisnis kami butuh tambahan fitur mendadak?',
    answer:
      'Project Manager akan membantu menggeser prioritas backlog di sprint berjalan tanpa biaya penalti. Jika total pekerjaan melebihi kuota bulan berjalan, Anda bisa menambah jam kerja dengan tarif add-on Rp 100.000/jam (estimasi per fitur) atau meng-upgrade paket pada siklus bulan berikutnya.',
  },
  {
    id: 'ownership',
    question: 'Siapa pemilik sah source code, database, dan server aplikasi yang dibangun?',
    answer:
      '100% milik Anda. Semua repositori kode (GitHub/GitLab), akun cloud/server, domain, dan database didaftarkan atas nama perusahaan Anda sejak hari pertama. Tidak ada biaya sandera atau ketergantungan vendor jika kontrak berakhir.',
  },
  {
    id: 'sharing-team',
    question: 'Apa perbedaan Project Management & QA Lite di LACONIQ dibanding menyewa freelancer full-time?',
    answer:
      'Developer fokus mengerjakan fitur sesuai kuota jam paket Anda. Sementara itu, fungsi Project Manager (menyusun backlog, memecah task, menjaga tenggat) dan Quality Assurance/QA Lite (menguji alur bisnis dan mencegah bug sebelum rilis) tetap berjalan paralel mengawal kualitas tanpa memakan biaya rekrutmen 3 posisi berbeda. Setiap paket sudah termasuk Project Management + QA Lite, dan Anda bisa menambah cakupan pengujian lewat Paket Tambahan QA.',
  },
  {
    id: 'after-contract',
    question: 'Apa yang terjadi setelah masa langganan minimum 3 bulan selesai?',
    answer:
      'Masa langganan minimum adalah 3 bulan. Setelah itu Anda bebas memperpanjang langganan secara bulanan dengan tarif normal tanpa ikatan jangka panjang, menurunkan ke paket maintenance ringan, atau berhenti kapan saja karena seluruh sistem dan dokumentasi sudah menjadi milik penuh bisnis Anda.',
  },
];
