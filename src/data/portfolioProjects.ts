import type { LS } from '../i18n/types';

/**
 * Metadata proyek portofolio — bebas dari kode khusus Vite agar bisa dipakai
 * ulang oleh skrip Node (mis. generator PDF di `scripts/`).
 * URL screenshot diisi terpisah di `portfolioData.ts`.
 */
export interface PortfolioProjectBase {
  id: string;
  /** Nama folder di `src/components/portofolio` (null jika belum ada screenshot). */
  folder: string | null;
  /** Nama produk/brand yang tampil sebagai judul kartu. */
  name: string;
  title: LS;
  category: LS;
  description: LS;
  /** Link demo/live yang bisa dibuka publik. */
  url: string;
  /** Produk unggulan — ditampilkan lebih menonjol. */
  featured?: boolean;
}

export const PORTFOLIO_PROJECT_BASES: PortfolioProjectBase[] = [
  {
    id: 'laconiq-hub',
    folder: null,
    name: 'Laconiq Hub',
    title: { id: 'Produk Utama LACONIQ', en: 'LACONIQ Flagship Product' },
    category: { id: 'Produk Utama', en: 'Flagship Product' },
    description: {
      id: 'Produk utama LACONIQ, pusat ekosistem produk digital kami.',
      en: 'The flagship LACONIQ product, the center of our digital product ecosystem.',
    },
    url: 'https://laconiq-hub.vercel.app/',
    featured: true,
  },
  {
    id: 'zakat-finance',
    folder: 'zakat-finance-system',
    name: 'BAZNAS Web',
    title: { id: 'Sistem Keuangan & Distribusi Zakat', en: 'Zakat Finance & Distribution System' },
    category: { id: 'Keuangan & Sosial', en: 'Finance & Social' },
    description: {
      id: 'Platform keuangan & distribusi zakat untuk lembaga pengelola zakat.',
      en: 'Zakat finance & distribution platform for a zakat management institution.',
    },
    url: 'https://baznaz-web.vercel.app/',
  },
  {
    id: 'retail-management',
    folder: 'retail-management-system',
    name: 'Laconiq Retail',
    title: { id: 'Sistem Manajemen Retail', en: 'Retail Management System' },
    category: { id: 'POS & Retail', en: 'POS & Retail' },
    description: {
      id: 'Sistem manajemen retail untuk operasional penjualan dan stok.',
      en: 'Retail management system for sales and stock operations.',
    },
    url: 'https://laconiq-retail.vercel.app/',
  },
  {
    id: 'plazo',
    folder: 'shop-listing-sub-domain',
    name: 'Plazo',
    title: { id: 'Marketplace Shop Listing', en: 'Shop Listing Marketplace' },
    category: { id: 'Marketplace', en: 'Marketplace' },
    description: {
      id: 'Marketplace shop listing dengan dukungan subdomain per toko.',
      en: 'Shop listing marketplace with per-store subdomain support.',
    },
    url: 'https://plazo.id/',
  },
  {
    id: 'arsip-digital-desa',
    folder: 'archive_management',
    name: 'Arsip Digital Desa',
    title: { id: 'Sistem Arsip Digital', en: 'Digital Archive System' },
    category: { id: 'Manajemen Arsip', en: 'Archive Management' },
    description: {
      id: 'Sistem arsip digital untuk pengelolaan dan pencarian dokumen.',
      en: 'Digital archive system for document management and retrieval.',
    },
    url: 'https://arsip-digital-desa.vercel.app/',
  },
  {
    id: 'rentfield',
    folder: 'booking-system',
    name: 'RentField',
    title: { id: 'Sistem Booking & Reservasi', en: 'Booking & Reservation System' },
    category: { id: 'Booking & Reservasi', en: 'Booking & Reservation' },
    description: {
      id: 'Sistem booking & reservasi untuk kebutuhan penyewaan.',
      en: 'Booking & reservation system for rental needs.',
    },
    url: 'https://rentfield-ivanz.vercel.app/',
  },
  {
    id: 'enm-property',
    folder: 'Property-Listing',
    name: 'ENM Property',
    title: { id: 'Platform Listing Properti', en: 'Property Listing Platform' },
    category: { id: 'Properti', en: 'Property' },
    description: {
      id: 'Platform listing properti untuk memasarkan dan mencari unit.',
      en: 'Property listing platform for marketing and searching units.',
    },
    url: 'https://enmproperty.com/',
  },
  {
    id: 'pms-laconiq',
    folder: 'project-managemet-sytem_laconiq',
    name: 'PMS Laconiq',
    title: { id: 'Project Management System', en: 'Project Management System' },
    category: { id: 'Manajemen Proyek', en: 'Project Management' },
    description: {
      id: 'Sistem manajemen proyek untuk perencanaan, pelacakan task, dan progres tim.',
      en: 'Project management system for planning, task tracking, and team progress.',
    },
    url: 'https://pm-system-laconiq.vercel.app/',
  },
  {
    id: 'supply-b2b',
    folder: 'supply_b2b-order-system',
    name: 'Laconiq Supply B2B',
    title: { id: 'Sistem Order Supply B2B', en: 'B2B Supply Order System' },
    category: { id: 'B2B & Supply Chain', en: 'B2B & Supply Chain' },
    description: {
      id: 'Sistem order supply B2B untuk alur pemesanan antar bisnis.',
      en: 'B2B supply order system for business-to-business ordering flow.',
    },
    url: 'https://laconiq-supply-b2b.vercel.app/',
  },
  {
    id: 'konveksi',
    folder: 'konveksi_production-and-supply_controlling',
    name: 'Laconiq Konveksi',
    title: { id: 'Kontrol Produksi & Supply Konveksi', en: 'Konveksi Production & Supply Control' },
    category: { id: 'Produksi & Manufaktur', en: 'Production & Manufacturing' },
    description: {
      id: 'Sistem kontrol produksi & supply konveksi: desain, input order, kalkulasi gudang, dan SPK.',
      en: 'Konveksi production & supply control: design, order input, warehouse calculation, and work orders.',
    },
    url: 'https://laconiq-konveksi.vercel.app/',
  },
];

/** Proyek unggulan tampil lebih dulu di daftar. */
export const FEATURED_PROJECT_BASES = PORTFOLIO_PROJECT_BASES.filter((p) => p.featured);
export const REGULAR_PROJECT_BASES = PORTFOLIO_PROJECT_BASES.filter((p) => !p.featured);
