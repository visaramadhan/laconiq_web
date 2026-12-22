import React from 'react';
import { ArrowLeft, Megaphone, MessageSquare } from 'lucide-react';
import { DigitalMarketingSection } from '../components/sections/DigitalMarketingSection';
import { MarketingPortfolio } from '../components/sections/MarketingPortfolio';
import { buildWhatsAppUrl } from '../data/laconiqData';
import { useLanguage } from '../i18n/LanguageProvider';
import type { LS } from '../i18n/types';

const COPY: Record<string, LS> = {
  backHome: { id: 'Kembali ke Beranda', en: 'Back to Home' },
  kicker: {
    id: 'Digital Marketing & Performance Growth',
    en: 'Digital Marketing & Performance Growth',
  },
  title: {
    id: 'Layanan Digital Marketing & Performance Growth Terintegrasi',
    en: 'Integrated Digital Marketing & Performance Growth Services',
  },
  subtitle: {
    id: 'Strategi iklan berbayar, konten sosial, dan funnel konversi di bawah naungan PT. Pasti Bisa Sukses—dibuktikan dengan performa kampanye nyata, bukan sekadar klaim.',
    en: 'Paid ads strategy, social content, and conversion funnels under PT. Pasti Bisa Sukses—backed by real campaign performance, not just claims.',
  },
  waCta: { id: 'Tanya Strategi Ads & Sosmed', en: 'Ask About Ads & Social Strategy' },
  waMessage: {
    id: 'Halo Tim LACONIQ, saya ingin berkonsultasi mengenai layanan Digital Marketing (Paid Ads, Sosial Media, & Full-Funnel Bundling).',
    en: 'Hello LACONIQ team, I would like to consult about Digital Marketing services (Paid Ads, Social Media, & Full-Funnel Bundling).',
  },
};

export const DigitalMarketingPage: React.FC = () => {
  const { lang } = useLanguage();
  const whatsappHref = buildWhatsAppUrl(COPY.waMessage[lang]);

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="pt-10 lg:pt-14 pb-10 lg:pb-12 bg-gradient-to-b from-[#0F172A] to-[#0B1120]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <a
              href="#/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {COPY.backHome[lang]}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#F8FAFC] border border-[#334155] rounded-lg hover:bg-[#334155]/40 transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              {COPY.waCta[lang]}
            </a>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[#14B8A6]/60 bg-[#334155]/25 text-xs sm:text-sm font-medium text-[#14B8A6] tracking-wide mb-4">
            <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
            {COPY.kicker[lang]}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC] max-w-3xl">
            {COPY.title[lang]}
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
            {COPY.subtitle[lang]}
          </p>
        </div>
      </section>

      <DigitalMarketingSection />
      <MarketingPortfolio />
    </main>
  );
};
