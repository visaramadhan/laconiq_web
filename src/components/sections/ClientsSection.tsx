import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { LEGAL_ENTITY } from '../../data/laconiqData';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

/** Mark logo sebagai ikon SVG kustom (fallback bila asset remote gagal dimuat). */
type BrandMark = React.FC<{ className?: string }>;

interface ClientItem {
  id: string;
  /** Wordmark brand yang tampil di samping ikon. */
  name: string;
  /** Website resmi klien — dipakai sebagai tautan kartu. */
  website: string;
  /** URL asset logo remote (favicon) — fallback otomatis ke `Mark` bila gagal. */
  logoUrl: string;
  /** Ikon SVG kustom brand (monogram). */
  Mark: BrandMark;
  category: LS;
  description: LS;
  /** Tag layanan/teknologi — nama layanan (sama untuk ID & EN). */
  tags: string[];
}

/* ------------------------------------------------------------------ */
/* Custom SVG brand marks (fallback tanpa risiko broken link / CORS)  */
/* ------------------------------------------------------------------ */

/** Monogram Plazo: kotak rounded emerald dengan huruf "P" tegas. */
const PlazoMark: BrandMark = ({ className }) => (
  <svg viewBox="0 0 40 40" className={className} role="img" aria-label="Plazo.id">
    <rect width="40" height="40" rx="11" fill="#10B981" />
    <text
      x="20"
      y="28.5"
      textAnchor="middle"
      fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
      fontSize="23"
      fontWeight="800"
      fill="#0F172A"
    >
      P
    </text>
  </svg>
);

/** Monogram ENM Property: geometri atap properti/villa di atas latar gradien. */
const EnmPropertyMark: BrandMark = ({ className }) => (
  <svg viewBox="0 0 40 40" className={className} role="img" aria-label="ENM Property">
    <defs>
      <linearGradient id="enm-mark-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#14B8A6" />
      </linearGradient>
    </defs>
    <rect width="40" height="40" rx="11" fill="url(#enm-mark-grad)" />
    {/* Atap + badan bangunan bergaya villa. */}
    <path d="M20 9.5 L31.5 19 H27.5 V29.5 H12.5 V19 H8.5 Z" fill="#FFFFFF" />
    {/* Pintu — memakai warna latar agar terbaca sebagai rongga. */}
    <rect x="18" y="22.5" width="4" height="7" rx="0.6" fill="#0EA5E9" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Data klien                                                          */
/* ------------------------------------------------------------------ */

const CLIENTS: ClientItem[] = [
  {
    id: 'plazo',
    name: 'Plazo.id',
    website: 'https://plazo.id',
    logoUrl: 'https://plazo.id/favicon.ico',
    Mark: PlazoMark,
    category: {
      id: 'Marketplace Produk, Jasa & Direktori UMKM',
      en: 'SME Product & Service Marketplace',
    },
    description: {
      id: 'Platform marketplace all-in-one yang menyatukan toko online (subdomain otomatis), katalog produk/jasa, dan chat pembeli. LACONIQ melakukan Project Rescue menyeluruh—membersihkan kode hardcode, memulihkan indeks Google (robots.txt), serta menangani pengembangan fitur dan branding berkelanjutan.',
      en: 'An all-in-one SME marketplace combining instant storefronts (auto-subdomains), product/service catalogs, and direct buyer chat. LACONIQ executed a full technical rescue—refactoring hardcoded logic, restoring Google SEO indexing (robots.txt), and leading ongoing product & brand development.',
    },
    tags: ['Technical Rescue', 'SEO Recovery', 'Dedicated Squad'],
  },
  {
    id: 'enm-property',
    name: 'ENM Property',
    website: 'https://enmproperty.com',
    logoUrl: 'https://enmproperty.com/favicon.ico',
    Mark: EnmPropertyMark,
    category: {
      id: 'Marketplace Properti & Real Estate (Bali & Indonesia)',
      en: 'Property & Real Estate Marketplace',
    },
    description: {
      id: 'Platform marketplace properti komersial (sewa bulanan/tahunan, jual-beli, & leasehold) untuk pasar Bali dan Indonesia yang dikelola oleh PT. Eka Nusa Mandara. Dilengkapi portal multi-vendor, verifikasi KYC/KTP aman, dan alur transaksi transparan.',
      en: 'A commercial real estate marketplace (monthly/yearly rentals, sales, & leaseholds) across Bali and Indonesia operated by PT. Eka Nusa Mandara—featuring multi-vendor dashboards, encrypted KYC verification, and seamless property listing workflows.',
    },
    tags: ['Property Marketplace', 'Multi-Vendor System', 'Full-Stack Build'],
  },
];

/* ------------------------------------------------------------------ */
/* Salinan dua bahasa (ID / EN)                                        */
/* ------------------------------------------------------------------ */

const COPY: Record<string, LS> = {
  stripHeading: {
    id: 'Dipercaya oleh Platform & Bisnis Berkembang',
    en: 'Trusted by Growing Platforms & Businesses',
  },
  showcaseKicker: { id: 'Klien Kami', en: 'Our Clients' },
  showcaseTitle: {
    id: 'Dipercaya oleh Platform & Bisnis Nyata',
    en: 'Trusted by Real Platforms & Businesses',
  },
  showcaseSubtitle: {
    id: 'Kami menjadi mitra teknologi jangka panjang—bukan sekadar vendor. Berikut dua platform yang tumbuh bersama tim produk LACONIQ.',
    en: 'We act as a long-term technology partner—not just a vendor. Here are two platforms that grew alongside the LACONIQ product team.',
  },
  visitSite: { id: 'Kunjungi Live Site', en: 'Visit Live Site' },
  agencyTail: { id: '20+ Klien Agensi', en: '20+ Agency Clients' },
};

/* ------------------------------------------------------------------ */
/* Logo + fallback                                                     */
/* ------------------------------------------------------------------ */

/** Ikon brand: coba asset remote, otomatis fallback ke SVG kustom saat gagal. */
const BrandIcon: React.FC<{ client: ClientItem; className?: string }> = ({
  client,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);
  const { Mark } = client;

  if (failed) return <Mark className={className} />;

  return (
    <img
      src={client.logoUrl}
      alt={client.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} object-contain rounded-lg`}
    />
  );
};

/** Brand lengkap: ikon + wordmark. */
const ClientBrand: React.FC<{ client: ClientItem; size?: 'sm' | 'lg' }> = ({
  client,
  size = 'sm',
}) => {
  const isLg = size === 'lg';
  return (
    <span className="inline-flex items-center gap-2.5 min-w-0">
      <BrandIcon client={client} className={isLg ? 'h-11 w-11 shrink-0' : 'h-8 w-8 shrink-0'} />
      <span
        className={`font-extrabold tracking-tight text-[#F8FAFC] whitespace-nowrap ${
          isLg ? 'text-xl' : 'text-base'
        }`}
      >
        {client.name}
      </span>
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Kartu logo (Trust Strip)                                            */
/* ------------------------------------------------------------------ */

const ClientLogoCard: React.FC<{ client: ClientItem }> = ({ client }) => (
  <a
    href={client.website}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${client.name} — ${client.website}`}
    className="group inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-[#1E293B]/60 border border-[#334155] hover:border-[#10B981] transition-all duration-200 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
  >
    <BrandIcon client={client} className="h-8 w-8 shrink-0" />
    <span className="text-sm font-bold text-[#F8FAFC] whitespace-nowrap">{client.name}</span>
  </a>
);

/* ------------------------------------------------------------------ */
/* Kartu showcase detail (Portofolio / Case Studies)                   */
/* ------------------------------------------------------------------ */

const ClientShowcaseCard: React.FC<{ client: ClientItem; index: number }> = ({
  client,
  index,
}) => {
  const { lang } = useLanguage();

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-xl bg-[#1E293B]/60 border border-[#334155] hover:border-[#10B981] transition-colors p-6 flex flex-col"
    >
      <div className="flex items-start justify-between gap-4">
        <ClientBrand client={client} size="lg" />
        <a
          href={client.website}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] border border-[#334155] rounded-lg hover:bg-[#334155]/40 hover:border-[#10B981] transition-colors whitespace-nowrap"
        >
          {COPY.visitSite[lang]}
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>

      <p className="mt-5 text-sm font-semibold text-[#14B8A6]">{client.category[lang]}</p>
      <p className="mt-2 text-sm text-slate-300 leading-relaxed">{client.description[lang]}</p>

      <div className="mt-auto pt-5 border-t border-[#334155]/70 flex flex-wrap gap-2">
        {client.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#334155]/50 border border-[#334155] text-xs font-medium text-slate-200"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
};

/* ------------------------------------------------------------------ */
/* Badge entitas legal                                                 */
/* ------------------------------------------------------------------ */

const AgencyBadge: React.FC = () => {
  const { lang } = useLanguage();
  return (
    <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#1E293B]/60 border border-[#334155]">
      <ShieldCheck className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
      <span className="text-sm font-semibold text-[#F8FAFC] whitespace-nowrap">
        {LEGAL_ENTITY}
      </span>
      <span className="text-xs text-slate-400 whitespace-nowrap">({COPY.agencyTail[lang]})</span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Komponen publik                                                     */
/* ------------------------------------------------------------------ */

interface ClientsSectionProps {
  /**
   * `strip` — trust strip logo tepat di bawah Hero Section.
   * `showcase` — kartu detail klien di dalam bagian Portofolio / Case Studies.
   */
  variant?: 'strip' | 'showcase';
}

export const ClientsSection: React.FC<ClientsSectionProps> = ({ variant = 'showcase' }) => {
  const { lang } = useLanguage();

  if (variant === 'strip') {
    return (
      <section
        aria-label={COPY.stripHeading[lang]}
        className="relative py-10 lg:py-12 bg-[#0F172A] border-y border-[#334155]/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs uppercase tracking-widest text-slate-400 mb-6 lg:mb-8">
            {COPY.stripHeading[lang]}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-6">
            {CLIENTS.map((client) => (
              <ClientLogoCard key={client.id} client={client} />
            ))}
            <AgencyBadge />
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="pt-14 lg:pt-16">
      <div className="max-w-2xl mb-10 lg:mb-12">
        <p className="text-sm font-semibold text-[#14B8A6] mb-2">{COPY.showcaseKicker[lang]}</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
          {COPY.showcaseTitle[lang]}
        </h2>
        <p className="mt-4 text-base text-slate-300 leading-relaxed">{COPY.showcaseSubtitle[lang]}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CLIENTS.map((client, index) => (
          <ClientShowcaseCard key={client.id} client={client} index={index} />
        ))}
      </div>
    </div>
  );
};
