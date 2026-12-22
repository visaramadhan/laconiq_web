import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BadgeDollarSign,
  MessageSquare,
  MousePointerClick,
  Target,
  TrendingUp,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/laconiqData';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

/* ------------------------------------------------------------------ */
/* Top 4 Highlight Metrics                                             */
/* ------------------------------------------------------------------ */

interface Metric {
  id: string;
  icon: LucideIcon;
  value: LS;
  label: LS;
}

const METRICS: Metric[] = [
  {
    id: 'agency-revenue',
    icon: BadgeDollarSign,
    value: { id: 'Rp 100–200 Jt/bulan', en: '$6,500–$13,000/mo' },
    label: {
      id: 'Omzet agensi dengan 20 klien aktif bulanan—tumbuh dari nol dalam 6 bulan dengan tingkat kepuasan klien 90%.',
      en: 'Agency revenue with 20 active monthly clients—grown from zero in 6 months at a 90% client-satisfaction rate.',
    },
  },
  {
    id: 'roas',
    icon: Target,
    value: { id: '10x – 61x ROAS', en: '10x – 61x ROAS' },
    label: {
      id: 'Pengembalian belanja iklan yang terverifikasi langsung di Meta Ads Manager.',
      en: 'Return on ad spend verified directly in Meta Ads Manager.',
    },
  },
  {
    id: 'combined-revenue',
    icon: TrendingUp,
    value: { id: 'Rp 500 Jt+', en: '$32,500+' },
    label: {
      id: 'Total omzet gabungan: penjualan produk digital (Rp 300 Jt+, 10.000+ order) & proyek pembuatan website (Rp 200 Jt+).',
      en: 'Combined revenue: digital product sales ($19,500+, 10,000+ orders) & website development projects ($13,000+).',
    },
  },
  {
    id: 'closing-rate',
    icon: MousePointerClick,
    value: { id: '20% Closing Rate', en: '20% Closing Rate' },
    label: {
      id: 'Tingkat konversi prospek iklan jasa web & sistem menjadi transaksi berbayar.',
      en: 'Conversion rate of web & system service ad leads into paid transactions.',
    },
  },
];

/* ------------------------------------------------------------------ */
/* 4 Kartu Studi Kasus                                                 */
/* ------------------------------------------------------------------ */

interface CaseStudy {
  id: string;
  platform: LS;
  title: LS;
  metrics: LS[];
  detail: LS;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'meta-scaling',
    platform: { id: 'Meta Ads', en: 'Meta Ads' },
    title: {
      id: 'Scaling Klien Utama dari Nol ke Profit Rp 200 Juta+',
      en: 'Scaling a Flagship Client from Zero to $13,000+ Profit',
    },
    metrics: [
      { id: 'ROAS 10x – 61.21x', en: 'ROAS 10x – 61.21x' },
      { id: 'Profit Rp 200 Juta+ dalam 3 bulan', en: '$13,000+ profit in 3 months' },
      { id: '4x Perpanjangan Kontrak', en: '4x contract renewals' },
    ],
    detail: {
      id: 'Optimasi harian Meta Ads Manager (budget Rp 200rb/hari per ad set, total spend Rp 8,41 Jt) dengan pengujian kreatif berbasis data.',
      en: 'Daily Meta Ads Manager optimization ($13/day per ad set, $547 total spend) with data-driven creative testing.',
    },
  },
  {
    id: 'tiktok-conversion',
    platform: { id: 'TikTok Ads', en: 'TikTok Ads' },
    title: {
      id: 'TikTok Ads High-Volume Conversion',
      en: 'TikTok Ads High-Volume Conversion',
    },
    metrics: [
      { id: '7.978 Konversi', en: '7,978 conversions' },
      { id: 'Belanja iklan Rp 5,27 Juta', en: '$343 ad spend' },
      { id: '1,03 Juta views · 31.252 klik', en: '1.03M views · 31,252 clicks' },
    ],
    detail: {
      id: 'Strategi video pendek (short-form creative testing) yang menekan biaya per konversi secara drastis untuk klien ritel/produk.',
      en: 'A short-form video creative-testing strategy that drastically lowered cost per conversion for a retail/product client.',
    },
  },
  {
    id: 'digital-product-funnel',
    platform: { id: 'In-House', en: 'In-House' },
    title: {
      id: 'Digital Product Funnel — pastibisasukses.com',
      en: 'Digital Product Funnel — pastibisasukses.com',
    },
    metrics: [
      { id: 'Rp 300 Juta+ Penjualan', en: '$19,500+ in sales' },
      { id: '10.000+ Order E-Course & Produk Digital', en: '10,000+ e-course & digital product orders' },
      {
        id: 'Spend Rp 144,2 Jt · 2,09 Juta akun · 7,64 Juta impresi',
        en: '$9,373 spend · 2.09M accounts · 7.64M impressions',
      },
    ],
    detail: {
      id: 'Dijalankan secara in-house sebagai laboratorium uji coba strategi iklan sebelum diterapkan ke klien.',
      en: 'Run in-house as an ad-strategy testing lab before applying the winning playbooks to clients.',
    },
  },
  {
    id: 'b2b-leadgen',
    platform: { id: 'B2B Lead Gen', en: 'B2B Lead Gen' },
    title: {
      id: 'B2B Lead Generation Jasa Web & Sistem IT (Low-CAC)',
      en: 'B2B Lead Generation for Web & IT Systems (Low-CAC)',
    },
    metrics: [
      { id: '20% Lead-to-Close Rate', en: '20% Lead-to-Close Rate' },
      { id: 'Rp 200 Juta+ Revenue Proyek', en: '$13,000+ project revenue' },
      { id: 'Uji coba modal Rp 800.000 → 1 klien + repeat order', en: '$52 test budget → 1 client + repeat order' },
    ],
    detail: {
      id: 'Kampanye iklan Messages Objective (budget mulai Rp 50rb/hari, biaya per percakapan Rp 2.951–Rp 9.865) yang mendatangkan pemilik UMKM dan bisnis menengah siap transaksi.',
      en: 'A Messages Objective campaign ($3/day starting budget, $0.19–$0.64 cost per conversation) that brought in SME owners and mid-market businesses ready to transact.',
    },
  },
];

/* ------------------------------------------------------------------ */
/* Salinan dua bahasa                                                  */
/* ------------------------------------------------------------------ */

const COPY: Record<string, LS> = {
  kicker: { id: 'Portofolio Bukti Kampanye', en: 'Campaign Proof & Portfolio' },
  title: { id: 'Hasil Nyata, Bukan Sekadar Klaim', en: 'Real Results, Not Just Claims' },
  subtitle: {
    id: 'Data historis terverifikasi dari ekosistem PT. Pasti Bisa Sukses (PBSCREATION & pastibisasukses.com) sebagai bukti performa iklan dan konversi penjualan.',
    en: 'Verified historical data from the PT. Pasti Bisa Sukses ecosystem (PBSCREATION & pastibisasukses.com) as proof of ad performance and sales conversion.',
  },
  caseKicker: { id: 'Studi Kasus Terverifikasi', en: 'Verified Case Studies' },
  ctaKicker: { id: 'Growth & Tech Strategy Call', en: 'Growth & Tech Strategy Call' },
  ctaTitle: {
    id: 'Ingin Sistem & Iklan Bisnis Anda Dikelola Satu Tim Terintegrasi?',
    en: 'Want Your Tech Infrastructure & Paid Ads Managed Under One Roof?',
  },
  ctaBody: {
    id: 'Bawa target omzet, rencana iklan, dan kebutuhan sistem Anda ke satu sesi strategi bersama tim LACONIQ—tanpa kewajiban kontrak.',
    en: 'Bring your revenue targets, ad plans, and system needs into a single strategy session with the LACONIQ team—no contract obligation.',
  },
  ctaWhatsapp: { id: 'Konsultasi Strategi Ads & Sosmed', en: 'Book a Growth & Tech Strategy Call' },
  waMessage: {
    id: 'Konsultasi Strategi Ads & Sosmed',
    en: 'Book a Growth & Tech Strategy Call',
  },
};

export const MarketingPortfolio: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="marketing-portfolio" className="py-20 lg:py-24 bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-semibold text-[#14B8A6] mb-2">{COPY.kicker[lang]}</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            {COPY.title[lang]}
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">{COPY.subtitle[lang]}</p>
        </div>

        {/* Top 4 Highlight Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {METRICS.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl bg-[#1E293B]/60 border border-[#334155] p-6 flex flex-col"
              >
                <div className="w-10 h-10 rounded-lg bg-[#0F172A] border border-[#334155] flex items-center justify-center text-[#14B8A6] mb-4">
                  <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className="font-extrabold text-2xl sm:text-3xl text-[#10B981] tabular-nums leading-tight">
                  {metric.value[lang]}
                </p>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{metric.label[lang]}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Case Studies */}
        <div className="mt-14 lg:mt-16">
          <div className="flex items-center gap-2.5 mb-6">
            <Trophy className="w-5 h-5 text-[#14B8A6] shrink-0" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#F8FAFC]">{COPY.caseKicker[lang]}</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {CASE_STUDIES.map((study, index) => (
              <motion.article
                key={study.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl bg-[#1E293B]/60 border border-[#334155] hover:border-[#10B981] transition-colors p-6 sm:p-7 flex flex-col"
              >
                <span className="self-start inline-flex items-center px-2.5 py-1 rounded-md bg-[#14B8A6]/15 border border-[#14B8A6]/40 text-xs font-semibold text-[#14B8A6]">
                  {study.platform[lang]}
                </span>

                <h4 className="mt-3 text-lg font-bold text-[#F8FAFC] leading-snug">
                  {study.title[lang]}
                </h4>

                <div className="mt-4 flex flex-wrap gap-2">
                  {study.metrics.map((metricItem) => (
                    <span
                      key={metricItem.en}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#10B981]/10 border border-[#10B981]/40 text-xs font-bold text-[#10B981] tabular-nums"
                    >
                      {metricItem[lang]}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm text-slate-300 leading-relaxed">{study.detail[lang]}</p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-14 lg:mt-16 rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-[#14B8A6]/20 border border-[#334155] p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#14B8A6]">
                <TrendingUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{COPY.ctaKicker[lang]}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8FAFC]">
                {COPY.ctaTitle[lang]}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {COPY.ctaBody[lang]}
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-end">
              <a
                href={buildWhatsAppUrl(COPY.waMessage[lang])}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors duration-150"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{COPY.ctaWhatsapp[lang]}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
