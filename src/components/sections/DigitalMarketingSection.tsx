import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Layers, Megaphone, Share2, type LucideIcon } from 'lucide-react';
import { buildWhatsAppUrl, formatRupiah, formatUsd } from '../../data/laconiqData';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

interface MarketingService {
  id: string;
  icon: LucideIcon;
  name: LS;
  description: LS;
  /** Tag platform / format layanan (sama untuk ID & EN). */
  tags: string[];
  /** Harga pasar lokal (mode ID — Rupiah). */
  priceIdr: number;
  /** Harga pasar global (mode EN — USD, bukan konversi kurs). */
  priceUsd: number;
  /** Catatan tambahan pada harga (mis. di luar budget iklan). */
  priceNote?: LS;
}

const SERVICES: MarketingService[] = [
  {
    id: 'paid-ads',
    icon: Megaphone,
    name: {
      id: 'Jasa Paid Ads & Performance Marketing',
      en: 'Paid Ads & Performance Marketing',
    },
    description: {
      id: 'Strategi, setup, A/B testing materi iklan, pemasangan Pixel/Conversion API, dan optimasi harian di Meta Ads (Facebook & Instagram), TikTok Ads, Google Search, & LinkedIn Ads.',
      en: 'Strategy, setup, ad-creative A/B testing, Pixel/Conversion API installation, and daily optimization across Meta Ads (Facebook & Instagram), TikTok Ads, Google Search, & LinkedIn Ads.',
    },
    tags: ['Meta Ads', 'TikTok Ads', 'Google Search', 'LinkedIn Ads'],
    priceIdr: 2500000,
    priceUsd: 500,
    priceNote: { id: '(di luar budget iklan)', en: '(excluding ad spend)' },
  },
  {
    id: 'social-media',
    icon: Share2,
    name: {
      id: 'Kelola Sosial Media & Creative Content',
      en: 'Social Media Management & Creative Content',
    },
    description: {
      id: 'Riset pilar konten, desain feed & carousel profesional, produksi video pendek (Reels & TikTok), direct-response copywriting, jadwal posting rutin, dan laporan analitik bulanan.',
      en: 'Content-pillar research, professional feed & carousel design, short-form video production (Reels & TikTok), direct-response copywriting, scheduled posting, and monthly analytics reports.',
    },
    tags: ['Reels & TikTok', 'Feed & Carousel', 'Copywriting', 'Monthly Report'],
    priceIdr: 2500000,
    priceUsd: 450,
  },
  {
    id: 'full-funnel',
    icon: Layers,
    name: {
      id: 'Full-Funnel Bundling (Ads + Sosmed + Web)',
      en: 'Full-Funnel Bundling (Ads + Social + Web)',
    },
    description: {
      id: 'Solusi menyeluruh—tidak hanya mendatangkan traffic iklan, tetapi juga menyiapkan landing page / Smart Catalog cepat agar konversi penjualan maksimal.',
      en: 'An end-to-end solution—not only driving ad traffic, but also preparing a fast landing page / Smart Catalog to maximize sales conversion.',
    },
    tags: ['Paid Ads', 'Social Media', 'Smart Catalog', 'Landing Page'],
    priceIdr: 4500000,
    priceUsd: 850,
  },
];

const COPY: Record<string, LS> = {
  kicker: { id: 'Digital Marketing & Performance Growth', en: 'Digital Marketing & Performance Growth' },
  title: {
    id: 'Satu Tim Terintegrasi untuk Iklan, Konten Sosial, & Konversi Penjualan',
    en: 'One Integrated Team for Ads, Social Content, & Sales Conversion',
  },
  subtitle: {
    id: 'Layanan pemasaran berbasis data di bawah naungan PT. Pasti Bisa Sukses—dari akuisisi traffic iklan berbayar hingga menyiapkan katalog konversi yang cepat.',
    en: 'Data-driven marketing services under PT. Pasti Bisa Sukses—from paid-traffic acquisition to preparing a fast, converting catalog.',
  },
  from: { id: 'Mulai', en: 'From' },
  perMonth: { id: '/bln', en: '/mo' },
  cta: { id: 'Konsultasi Layanan Ini', en: 'Discuss This Service' },
};

export const DigitalMarketingSection: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="digital-marketing" className="py-20 lg:py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-semibold text-[#14B8A6] mb-2">{COPY.kicker[lang]}</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            {COPY.title[lang]}
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">{COPY.subtitle[lang]}</p>
        </div>

        {/* 3 Pilar Layanan */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const price =
              lang === 'en' ? formatUsd(service.priceUsd) : formatRupiah(service.priceIdr);
            const whatsappUrl = buildWhatsAppUrl(
              lang === 'en'
                ? `Hello LACONIQ team, I'd like to discuss the ${service.name.en} service (from ${price}/mo${
                    service.priceNote ? `, ${service.priceNote.en}` : ''
                  }).`
                : `Halo Tim LACONIQ, saya ingin konsultasi layanan ${service.name.id} (mulai ${price}/bln${
                    service.priceNote ? `, ${service.priceNote.id}` : ''
                  }).`
            );

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl bg-[#1E293B]/60 border border-[#334155] hover:border-[#10B981] transition-colors p-6 sm:p-7 flex flex-col"
              >
                <div className="w-11 h-11 rounded-lg bg-[#0F172A] border border-[#334155] flex items-center justify-center text-[#14B8A6] mb-5">
                  <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>

                <h3 className="text-lg font-bold text-[#F8FAFC] leading-snug">{service.name[lang]}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{service.description[lang]}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#334155]/50 border border-[#334155] text-xs font-medium text-[#14B8A6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <div className="pb-5 border-b border-[#334155]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xs font-semibold text-slate-400">
                        {COPY.from[lang]}
                      </span>
                      <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#F8FAFC] tabular-nums">
                        {price}
                      </span>
                      <span className="text-sm text-slate-300">{COPY.perMonth[lang]}</span>
                    </div>
                    {service.priceNote && (
                      <p className="text-xs text-slate-400 mt-1">{service.priceNote[lang]}</p>
                    )}
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 w-full whitespace-nowrap inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg transition-colors duration-150 bg-[#0F172A] hover:bg-[#334155]/60 text-[#F8FAFC] border border-[#334155] hover:border-[#10B981]"
                  >
                    <span>{COPY.cta[lang]}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
