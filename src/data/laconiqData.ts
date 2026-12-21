import type { Lang, LS } from '../i18n/types';

export interface FeatureItem {
  id: string;
  name: LS;
  category: LS;
  hours: number;
  description: LS;
}

/** Mata uang harga paket. */
export type PlanCurrency = 'IDR' | 'USD';

/**
 * Satu kartu paket tim yang sudah terselesaikan untuk satu bahasa.
 * Data dipisah eksplisit per bahasa (LOCAL_PLANS untuk ID, GLOBAL_PLANS untuk EN)
 * agar format mata uang selalu tepat tanpa konversi kurs.
 */
export interface TeamPlan {
  id: string;
  /** Label kategori kartu, mis. "Junior Level" atau "Team Pod". */
  levelTag: string;
  name: string;
  /** Kapasitas jam kerja per bulan (dipakai untuk logika rekomendasi estimator). */
  hoursPerMonth: number;
  /** Label jam yang ditampilkan, mis. "40 Jam/Bln" atau "40–60 hrs/mo". */
  hoursLabel: string;
  teamComposition: string;
  priceMonthly: number;
  currency: PlanCurrency;
  /** Add-on perpanjangan +1 bulan. */
  extensionMonthly?: number;
  /** Paket ditampilkan sebagai "Mulai dari" / "From". */
  startFrom?: boolean;
  popular?: boolean;
  idealFor: string;
  deliverables: string[];
}

export interface QaPackage {
  id: string;
  name: string;
  testCases: LS;
  priceIdr: number;
  priceUsd: number;
}

export interface FaqItem {
  id: string;
  question: LS;
  answer: LS;
}

/** Nomor WhatsApp resmi LACONIQ (format internasional tanpa tanda +). */
export const WHATSAPP_NUMBER = '6285196061964';

/** Entity legal resmi di balik brand LACONIQ. */
export const LEGAL_ENTITY = 'PT. Pasti Bisa Sukses';
export const LEGAL_ADDRESS =
  'Jl. Dipati Unus No. 53, Kelurahan Cibodas, Kecamatan Cibodas, Kota Tangerang, Provinsi Banten 15138';

/** Kontak & kanal resmi LACONIQ. */
export const CONTACT_EMAIL = 'laconiq.id@gmail.com';
export const INSTAGRAM_HANDLE = 'lakoniq_id';
export const INSTAGRAM_URL = 'https://instagram.com/lakoniq_id';
export const WHATSAPP_DISPLAY = '+62-851-9606-1964';

/** Aplikasi SaaS LACONIQ Hub (smart multi-industry catalog). */
export const HUB_URL = 'https://laconiq-hub.vercel.app/';

/** Tarif rata-rata per jam kerja untuk estimasi pekerjaan per fitur. */
export const HOURLY_RATE_IDR = 100000;
export const HOURLY_RATE_USD = 25;
/** Tarif add-on pengujian tambahan per test case. */
export const QA_TESTCASE_ADDON_RATE = 30000;
export const QA_TESTCASE_ADDON_RATE_USD = 2;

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

/** Format nominal USD, mis. "$2,000". */
export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

/** Format harga sesuai mata uang paket, mis. "Rp 3.000.000" atau "$2,000". */
export function formatPlanPrice(amount: number, currency: PlanCurrency): string {
  return currency === 'USD' ? formatUsd(amount) : formatRupiah(amount);
}

/** Format tarif per jam mengikuti bahasa aktif, mis. "Rp 100.000/jam" atau "$25/hour". */
export function formatHourlyRate(lang: Lang): string {
  return lang === 'en' ? `$${HOURLY_RATE_USD}/hour` : `${formatRupiah(HOURLY_RATE_IDR)}/jam`;
}

/** Format estimasi biaya dari jumlah jam kerja, mis. 10 jam → "Rp 1.000.000" atau "$250". */
export function formatHourlyCost(hours: number, lang: Lang): string {
  return lang === 'en'
    ? `$${(hours * HOURLY_RATE_USD).toLocaleString('en-US')}`
    : formatRupiah(hours * HOURLY_RATE_IDR);
}

/** Tarif per peran/komponen tim (dipakai sebagai referensi harga di halaman Harga). */
export interface RoleRate {
  id: string;
  name: LS;
  priceMonthlyIdr: number;
  priceMonthlyUsd: number;
}

export const ROLE_RATES: RoleRate[] = [
  {
    id: 'qa-shared',
    name: { id: 'QA Engineer (Shared)', en: 'QA Engineer (Shared)' },
    priceMonthlyIdr: 1500000,
    priceMonthlyUsd: 450,
  },
  {
    id: 'qa-dedicated',
    name: { id: 'QA Engineer (Dedicated Full-Time)', en: 'QA Engineer (Dedicated Full-Time)' },
    priceMonthlyIdr: 5500000,
    priceMonthlyUsd: 1200,
  },
  {
    id: 'dev-junior',
    name: { id: 'Junior Developer', en: 'Junior Developer' },
    priceMonthlyIdr: 2500000,
    priceMonthlyUsd: 750,
  },
  {
    id: 'dev-mid',
    name: { id: 'Mid-Level Developer', en: 'Mid-Level Developer' },
    priceMonthlyIdr: 4000000,
    priceMonthlyUsd: 1100,
  },
  {
    id: 'dev-senior',
    name: { id: 'Senior Developer / DevOps', en: 'Senior Developer / DevOps' },
    priceMonthlyIdr: 6000000,
    priceMonthlyUsd: 1600,
  },
  {
    id: 'digital-marketing',
    name: { id: 'Digital Marketing & Ads', en: 'Digital Marketing & Ads' },
    priceMonthlyIdr: 3500000,
    priceMonthlyUsd: 650,
  },
];

/** Format tarif bulanan peran mengikuti bahasa aktif, mis. "Mulai Rp 1.500.000/bln" atau "From $450/mo". */
export function formatRoleRate(role: RoleRate, lang: Lang): string {
  return lang === 'en'
    ? `From $${role.priceMonthlyUsd.toLocaleString('en-US')}/mo`
    : `Mulai ${formatRupiah(role.priceMonthlyIdr)}/bln`;
}

export const ESTIMATOR_FEATURES: FeatureItem[] = [
  {
    id: 'db-arch',
    name: { id: 'Setup Database & Arsitektur Sistem', en: 'Database Setup & System Architecture' },
    category: { id: 'Fondasi', en: 'Foundation' },
    hours: 6,
    description: {
      id: 'Skema relasi data, migrasi awal, dan konfigurasi server produksi yang aman.',
      en: 'Data relationship schema, initial migrations, and secure production server configuration.',
    },
  },
  {
    id: 'auth-role',
    name: { id: 'Login & Manajemen Role User', en: 'Login & User Role Management' },
    category: { id: 'Fondasi', en: 'Foundation' },
    hours: 4,
    description: {
      id: 'Hak akses bertingkat (Owner, Admin, Kasir, Gudang) beserta audit log login.',
      en: 'Tiered access rights (Owner, Admin, Cashier, Warehouse) with a login audit log.',
    },
  },
  {
    id: 'crud-master',
    name: { id: 'Modul CRUD Data Master', en: 'Master Data CRUD Module' },
    category: { id: 'Operasional', en: 'Operations' },
    hours: 5,
    description: {
      id: 'Kelola produk, supplier, pelanggan, atau cabang dengan pencarian dan filter cepat.',
      en: 'Manage products, suppliers, customers, or branches with fast search and filters.',
    },
  },
  {
    id: 'dashboard-analytics',
    name: { id: 'Dashboard Analitik Real-Time', en: 'Real-Time Analytics Dashboard' },
    category: { id: 'Laporan', en: 'Reporting' },
    hours: 8,
    description: {
      id: 'Ringkasan omzet harian, margin profit, tren produk terlaris, dan performa tim.',
      en: 'Daily revenue summary, profit margin, best-selling product trends, and team performance.',
    },
  },
  {
    id: 'inventory-multi',
    name: {
      id: 'Manajemen Stok & Gudang Multi-Cabang',
      en: 'Multi-Branch Inventory & Warehouse Management',
    },
    category: { id: 'Operasional', en: 'Operations' },
    hours: 12,
    description: {
      id: 'Kartu stok otomatis, mutasi antar gudang, dan peringatan minimum stok.',
      en: 'Automatic stock cards, inter-warehouse transfers, and minimum stock alerts.',
    },
  },
  {
    id: 'crm-pipeline',
    name: { id: 'Modul CRM & Pipeline Penjualan', en: 'CRM Module & Sales Pipeline' },
    category: { id: 'Operasional', en: 'Operations' },
    hours: 10,
    description: {
      id: 'Pelacakan prospek dari penawaran hingga closing beserta riwayat follow-up.',
      en: 'Track prospects from quotation to closing with a full follow-up history.',
    },
  },
  {
    id: 'payment-gateway',
    name: {
      id: 'Integrasi Payment Gateway (Midtrans / Xendit)',
      en: 'Payment Gateway Integration (Midtrans / Xendit)',
    },
    category: { id: 'Transaksi', en: 'Transactions' },
    hours: 10,
    description: {
      id: 'Pembayaran otomatis via QRIS, Virtual Account, dan rekonsiliasi status lunas.',
      en: 'Automated payments via QRIS, Virtual Account, and paid-status reconciliation.',
    },
  },
  {
    id: 'whatsapp-notif',
    name: { id: 'Notifikasi WhatsApp Gateway Otomatis', en: 'Automated WhatsApp Gateway Notifications' },
    category: { id: 'Transaksi', en: 'Transactions' },
    hours: 6,
    description: {
      id: 'Kirim invoice, pengingat jatuh tempo, dan status pesanan otomatis ke pelanggan.',
      en: 'Send invoices, due-date reminders, and order status automatically to customers.',
    },
  },
  {
    id: 'export-report',
    name: { id: 'Export Laporan Keuangan Excel & PDF', en: 'Export Financial Reports to Excel & PDF' },
    category: { id: 'Laporan', en: 'Reporting' },
    hours: 4,
    description: {
      id: 'Cetak invoice resmi, surat jalan, dan rekap penjualan siap lapor pembukuan.',
      en: 'Print official invoices, delivery notes, and sales recaps ready for bookkeeping.',
    },
  },
];

/** Paket utama pasar lokal (mode ID — Rupiah). */
export const LOCAL_PLANS: TeamPlan[] = [
  {
    id: 'junior-starter',
    levelTag: 'Junior Level',
    name: 'Junior Starter',
    hoursPerMonth: 40,
    hoursLabel: '40 Jam/Bln',
    teamComposition: 'Junior Developer + Project Management & QA Lite',
    priceMonthly: 3000000,
    currency: 'IDR',
    extensionMonthly: 3300000,
    idealFor:
      'UMKM yang mulai mendigitalkan pencatatan manual atau merilis sistem operasional inti.',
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
    levelTag: 'Junior Level',
    name: 'Junior Growth',
    hoursPerMonth: 70,
    hoursLabel: '70 Jam/Bln',
    teamComposition: 'Junior Developer + Project Management & QA Lite',
    priceMonthly: 5000000,
    currency: 'IDR',
    extensionMonthly: 5500000,
    popular: true,
    idealFor:
      'Bisnis bertumbuh yang butuh ERP mini, CRM, manajemen multi-gudang, dan integrasi API.',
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
    levelTag: 'Junior Level',
    name: 'Junior Scale',
    hoursPerMonth: 100,
    hoursLabel: '100 Jam/Bln',
    teamComposition: 'Junior Developer + Project Management & QA Lite',
    priceMonthly: 7000000,
    currency: 'IDR',
    extensionMonthly: 7500000,
    idealFor:
      'Operasional intensif yang mengeksekusi banyak modul secara paralel setiap bulan.',
    deliverables: [
      '100 Jam kuota kerja efektif per bulan',
      '1 Junior Full-Stack Developer teralokasi',
      'Termasuk Project Management + QA Lite',
      'Prioritas perbaikan bug & monitoring produksi',
      'Roll-over sisa jam hingga 25% ke bulan berikutnya',
    ],
  },
];

/** Paket pasar global (mode EN — USD). */
export const GLOBAL_PLANS: TeamPlan[] = [
  {
    id: 'essential-pod',
    levelTag: 'Team Pod',
    name: 'Essential Pod',
    hoursPerMonth: 60,
    hoursLabel: '40–60 hrs/mo',
    teamComposition: '1 Dedicated/Fractional Developer + Managed PM & QA',
    priceMonthly: 2000,
    currency: 'USD',
    extensionMonthly: 2200,
    idealFor:
      'Early-stage teams that need a dedicated/fractional developer with managed PM & QA to ship their first core system.',
    deliverables: [
      '40–60 effective work-hour quota per month',
      '1 dedicated/fractional full-stack developer allocated',
      'Managed Project Management + QA',
      'Weekly sprint progress report',
      'Roll-over of unused hours up to 25% to the next month',
    ],
  },
  {
    id: 'growth-pod',
    levelTag: 'Team Pod',
    name: 'Growth Pod',
    hoursPerMonth: 120,
    hoursLabel: '80–120 hrs/mo',
    teamComposition: 'Mid-Senior Squad + Dedicated PM & QA',
    priceMonthly: 3000,
    currency: 'USD',
    extensionMonthly: 3300,
    popular: true,
    idealFor:
      'Growing companies that need a mid-senior squad to build a mini-ERP, CRM, multi-warehouse management, and API integrations.',
    deliverables: [
      '80–120 effective work-hour quota per month',
      'Mid-senior squad allocated to your project',
      'Dedicated Project Management + QA',
      'Priority bug fixes & production monitoring',
      'Roll-over of unused hours up to 25% to the next month',
    ],
  },
  {
    id: 'enterprise-pod',
    levelTag: 'Team Pod',
    name: 'Enterprise Pod',
    hoursPerMonth: 160,
    hoursLabel: 'Full Squad',
    teamComposition: '2–3 Mid-Senior Developers + Dedicated PM, QA & DevOps',
    priceMonthly: 5000,
    currency: 'USD',
    extensionMonthly: 5500,
    idealFor:
      'Scale-ups running multiple modules in parallel that need a full squad with DevOps coverage.',
    deliverables: [
      'Full-squad capacity for parallel modules',
      '2–3 mid-senior developers allocated',
      'Dedicated Project Management, QA & DevOps',
      'Scalable architecture & complete technical documentation',
      'Roll-over of unused hours up to 25% to the next month',
    ],
  },
];

/** Paket level lanjutan (hanya pasar lokal / mode ID). */
export const LOCAL_LEVEL_PLANS: TeamPlan[] = [
  {
    id: 'advance',
    levelTag: 'Advance Level',
    name: 'Advance Level',
    hoursPerMonth: 0,
    hoursLabel: 'Kuota jam fleksibel',
    teamComposition: 'Advance Developer + Project Management & QA Lite',
    priceMonthly: 5000000,
    currency: 'IDR',
    startFrom: true,
    idealFor:
      'Bisnis dengan alur kerja kompleks yang butuh developer berpengalaman arsitektur sistem.',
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
    levelTag: 'Pro Level',
    name: 'Pro Level',
    hoursPerMonth: 0,
    hoursLabel: 'Kuota jam fleksibel',
    teamComposition: 'Senior / Pro Developer + Project Management & QA Lite',
    priceMonthly: 9000000,
    currency: 'IDR',
    startFrom: true,
    idealFor:
      'Perusahaan skala menengah dengan trafik tinggi dan integrasi sistem yang kompleks.',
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
  { id: 'qa-lite', name: 'QA Lite', testCases: { id: '100 Test Case', en: '100 Test Cases' }, priceIdr: 250000, priceUsd: 15 },
  { id: 'qa-advance', name: 'QA Advance', testCases: { id: '250 Test Case', en: '250 Test Cases' }, priceIdr: 600000, priceUsd: 40 },
  { id: 'qa-pro', name: 'QA Pro', testCases: { id: '> 500 Test Case', en: '> 500 Test Cases' }, priceIdr: 1000000, priceUsd: 65 },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'rollover',
    question: {
      id: 'Bagaimana aturan jika kuota jam kerja bulanan tidak habis terpakai?',
      en: 'What happens if the monthly work-hour quota is not fully used?',
    },
    answer: {
      id: 'Sisa jam kerja Anda tidak langsung hangus. LACONIQ menyediakan fasilitas Roll-Over hingga 25% dari total kuota bulanan ke bulan berikutnya (selama berlangganan aktif), atau dapat dialihkan untuk pekerjaan optimasi, audit keamanan, dan pemeliharaan sistem.',
      en: 'Your unused work hours do not expire immediately. LACONIQ provides a Roll-Over facility of up to 25% of the monthly quota to the following month (while the subscription is active), or it can be redirected to optimization work, security audits, and system maintenance.',
    },
  },
  {
    id: 'topup',
    question: {
      id: 'Bagaimana jika di tengah bulan bisnis kami butuh tambahan fitur mendadak?',
      en: 'What if our business suddenly needs extra features mid-month?',
    },
    answer: {
      id: 'Project Manager akan membantu menggeser prioritas backlog di sprint berjalan tanpa biaya penalti. Jika total pekerjaan melebihi kuota bulan berjalan, Anda bisa menambah jam kerja dengan tarif add-on Rp 100.000/jam (estimasi per fitur) atau meng-upgrade paket pada siklus bulan berikutnya.',
      en: 'The Project Manager will help shift backlog priorities in the running sprint at no penalty fee. If the total work exceeds the current month quota, you can add work hours at an add-on rate of $25/hour (estimated per feature) or upgrade your package in the following monthly cycle.',
    },
  },
  {
    id: 'ownership',
    question: {
      id: 'Siapa pemilik sah source code, database, dan server aplikasi yang dibangun?',
      en: 'Who legally owns the source code, database, and application server we build?',
    },
    answer: {
      id: '100% milik Anda. Semua repositori kode (GitHub/GitLab), akun cloud/server, domain, dan database didaftarkan atas nama perusahaan Anda sejak hari pertama. Tidak ada biaya sandera atau ketergantungan vendor jika kontrak berakhir.',
      en: '100% yours. All code repositories (GitHub/GitLab), cloud/server accounts, domains, and databases are registered under your company name from day one. There are no hostage fees or vendor lock-in when the contract ends.',
    },
  },
  {
    id: 'sharing-team',
    question: {
      id: 'Apa perbedaan Project Management & QA Lite di LACONIQ dibanding menyewa freelancer full-time?',
      en: 'How does LACONIQ\u2019s Project Management & QA Lite differ from hiring a full-time freelancer?',
    },
    answer: {
      id: 'Developer fokus mengerjakan fitur sesuai kuota jam paket Anda. Sementara itu, fungsi Project Manager (menyusun backlog, memecah task, menjaga tenggat) dan Quality Assurance/QA Lite (menguji alur bisnis dan mencegah bug sebelum rilis) tetap berjalan paralel mengawal kualitas tanpa memakan biaya rekrutmen 3 posisi berbeda. Setiap paket sudah termasuk Project Management + QA Lite, dan Anda bisa menambah cakupan pengujian lewat Paket Tambahan QA.',
      en: 'Developers focus on building features according to your package hour quota. Meanwhile, the Project Manager (building the backlog, breaking down tasks, keeping deadlines) and Quality Assurance/QA Lite (testing business flows and preventing bugs before release) run in parallel to safeguard quality without the cost of recruiting 3 different roles. Every package already includes Project Management + QA Lite, and you can expand testing coverage via the QA Add-On package.',
    },
  },
  {
    id: 'after-contract',
    question: {
      id: 'Apa yang terjadi setelah masa langganan minimum 3 bulan selesai?',
      en: 'What happens after the minimum 3-month subscription period ends?',
    },
    answer: {
      id: 'Masa langganan minimum adalah 3 bulan. Setelah itu Anda bebas memperpanjang langganan secara bulanan dengan tarif normal tanpa ikatan jangka panjang, menurunkan ke paket maintenance ringan, atau berhenti kapan saja karena seluruh sistem dan dokumentasi sudah menjadi milik penuh bisnis Anda.',
      en: 'The minimum subscription is 3 months. After that you are free to extend monthly at the normal rate without a long-term commitment, downgrade to a light maintenance package, or stop anytime — because the entire system and documentation already fully belong to your business.',
    },
  },
];
