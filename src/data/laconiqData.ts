import type { Lang, LS, LSL } from '../i18n/types';

export interface FeatureItem {
  id: string;
  name: LS;
  category: LS;
  hours: number;
  description: LS;
}

export type TeamLevel = 'Junior' | 'Advance' | 'Pro';

export interface PricingTier {
  id: string;
  level: TeamLevel;
  name: LS;
  hoursPerMonth: number;
  teamComposition: LS;
  priceMonthly: number;
  /** Biaya add-on perpanjangan +1 bulan (di luar paket). */
  extensionMonthly?: number;
  /** Paket Advance/Pro ditampilkan sebagai "Mulai dari". */
  startFrom?: boolean;
  popular?: boolean;
  idealFor: LS;
  deliverables: LSL;
}

export interface QaPackage {
  id: string;
  name: string;
  testCases: LS;
  price: number;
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

/** Asumsi kurs untuk estimasi tampilan (IDR per USD). */
export const IDR_PER_USD = 16000;

/** Tarif rata-rata per jam kerja untuk estimasi pekerjaan per fitur. */
export const HOURLY_RATE_IDR = 100000;
export const HOURLY_RATE_USD = 25;
/** Tarif add-on pengujian tambahan per test case. */
export const QA_TESTCASE_ADDON_RATE = 30000;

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

/** Estimasi nilai USD dari nominal Rupiah, mis. "≈ $188". */
export function formatUsdApprox(amountIdr: number): string {
  const usd = Math.round(amountIdr / IDR_PER_USD);
  return `≈ $${usd.toLocaleString('en-US')}`;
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

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'junior-starter',
    level: 'Junior',
    name: { id: 'Junior Starter', en: 'Junior Starter' },
    hoursPerMonth: 40,
    teamComposition: {
      id: 'Junior Developer + Project Management & QA Lite',
      en: 'Junior Developer + Project Management & QA Lite',
    },
    priceMonthly: 3000000,
    extensionMonthly: 3300000,
    idealFor: {
      id: 'UMKM yang mulai mendigitalkan pencatatan manual atau merilis sistem operasional inti.',
      en: 'SMBs starting to digitize manual records or launch a core operational system.',
    },
    deliverables: {
      id: [
        '40 Jam kuota kerja efektif per bulan',
        '1 Junior Full-Stack Developer teralokasi',
        'Termasuk Project Management + QA Lite',
        'Laporan progres sprint mingguan',
        'Roll-over sisa jam hingga 25% ke bulan berikutnya',
      ],
      en: [
        '40 effective work-hour quota per month',
        '1 allocated Junior Full-Stack Developer',
        'Includes Project Management + QA Lite',
        'Weekly sprint progress report',
        'Roll-over of unused hours up to 25% to the next month',
      ],
    },
  },
  {
    id: 'junior-growth',
    level: 'Junior',
    name: { id: 'Junior Growth', en: 'Junior Growth' },
    hoursPerMonth: 70,
    teamComposition: {
      id: 'Junior Developer + Project Management & QA Lite',
      en: 'Junior Developer + Project Management & QA Lite',
    },
    priceMonthly: 5000000,
    extensionMonthly: 5500000,
    popular: true,
    idealFor: {
      id: 'Bisnis bertumbuh yang butuh ERP mini, CRM, manajemen multi-gudang, dan integrasi API.',
      en: 'Growing businesses that need a mini-ERP, CRM, multi-warehouse management, and API integration.',
    },
    deliverables: {
      id: [
        '70 Jam kuota kerja efektif per bulan',
        '1 Junior Full-Stack Developer teralokasi',
        'Termasuk Project Management + QA Lite',
        'Prioritas perbaikan bug & monitoring produksi',
        'Roll-over sisa jam hingga 25% ke bulan berikutnya',
      ],
      en: [
        '70 effective work-hour quota per month',
        '1 allocated Junior Full-Stack Developer',
        'Includes Project Management + QA Lite',
        'Priority bug fixes & production monitoring',
        'Roll-over of unused hours up to 25% to the next month',
      ],
    },
  },
  {
    id: 'junior-scale',
    level: 'Junior',
    name: { id: 'Junior Scale', en: 'Junior Scale' },
    hoursPerMonth: 100,
    teamComposition: {
      id: 'Junior Developer + Project Management & QA Lite',
      en: 'Junior Developer + Project Management & QA Lite',
    },
    priceMonthly: 7000000,
    extensionMonthly: 7500000,
    idealFor: {
      id: 'Operasional intensif yang mengeksekusi banyak modul secara paralel setiap bulan.',
      en: 'Intensive operations running many modules in parallel every month.',
    },
    deliverables: {
      id: [
        '100 Jam kuota kerja efektif per bulan',
        '1 Junior Full-Stack Developer teralokasi',
        'Termasuk Project Management + QA Lite',
        'Prioritas perbaikan bug & monitoring produksi',
        'Roll-over sisa jam hingga 25% ke bulan berikutnya',
      ],
      en: [
        '100 effective work-hour quota per month',
        '1 allocated Junior Full-Stack Developer',
        'Includes Project Management + QA Lite',
        'Priority bug fixes & production monitoring',
        'Roll-over of unused hours up to 25% to the next month',
      ],
    },
  },
];

export const LEVEL_TIERS: PricingTier[] = [
  {
    id: 'advance',
    level: 'Advance',
    name: { id: 'Advance Level', en: 'Advance Level' },
    hoursPerMonth: 0,
    teamComposition: {
      id: 'Advance Developer + Project Management & QA Lite',
      en: 'Advance Developer + Project Management & QA Lite',
    },
    priceMonthly: 5000000,
    startFrom: true,
    idealFor: {
      id: 'Bisnis dengan alur kerja kompleks yang butuh developer berpengalaman arsitektur sistem.',
      en: 'Businesses with complex workflows that need a developer experienced in system architecture.',
    },
    deliverables: {
      id: [
        'Kuota jam fleksibel — mulai dari paket Junior',
        'Advance Developer berpengalaman arsitektur bisnis',
        'Termasuk Project Management + QA Lite',
        'Optimasi performa & integrasi API pihak ketiga',
        'Roll-over sisa jam hingga 25% ke bulan berikutnya',
      ],
      en: [
        'Flexible hour quota — starting from the Junior package',
        'Advance Developer experienced in business architecture',
        'Includes Project Management + QA Lite',
        'Performance optimization & third-party API integration',
        'Roll-over of unused hours up to 25% to the next month',
      ],
    },
  },
  {
    id: 'pro',
    level: 'Pro',
    name: { id: 'Pro Level', en: 'Pro Level' },
    hoursPerMonth: 0,
    teamComposition: {
      id: 'Senior / Pro Developer + Project Management & QA Lite',
      en: 'Senior / Pro Developer + Project Management & QA Lite',
    },
    priceMonthly: 9000000,
    startFrom: true,
    idealFor: {
      id: 'Perusahaan skala menengah dengan trafik tinggi dan integrasi sistem yang kompleks.',
      en: 'Mid-size companies with high traffic and complex system integrations.',
    },
    deliverables: {
      id: [
        'Kuota jam fleksibel — mulai dari paket Junior',
        'Senior Developer atau kombinasi Frontend & Backend',
        'Termasuk Project Management + QA Lite',
        'Arsitektur skalabilitas & dokumentasi teknis lengkap',
        'Roll-over sisa jam hingga 25% ke bulan berikutnya',
      ],
      en: [
        'Flexible hour quota — starting from the Junior package',
        'Senior Developer or a Frontend & Backend combination',
        'Includes Project Management + QA Lite',
        'Scalable architecture & complete technical documentation',
        'Roll-over of unused hours up to 25% to the next month',
      ],
    },
  },
];

export const QA_PACKAGES: QaPackage[] = [
  { id: 'qa-lite', name: 'QA Lite', testCases: { id: '100 Test Case', en: '100 Test Cases' }, price: 250000 },
  { id: 'qa-advance', name: 'QA Advance', testCases: { id: '250 Test Case', en: '250 Test Cases' }, price: 600000 },
  { id: 'qa-pro', name: 'QA Pro', testCases: { id: '> 500 Test Case', en: '> 500 Test Cases' }, price: 1000000 },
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
