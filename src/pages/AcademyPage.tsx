import React from 'react';
import { ArrowLeft, GraduationCap, MessageSquare } from 'lucide-react';
import { AcademySection } from '../components/sections/AcademySection';
import { buildWhatsAppUrl, HUB_URL } from '../data/laconiqData';
import { useLanguage } from '../i18n/LanguageProvider';
import type { LS } from '../i18n/types';

const COPY: Record<string, LS> = {
  backHome: { id: 'Kembali ke Beranda', en: 'Back to Home' },
  kicker: { id: 'LACONIQ Academy', en: 'LACONIQ Academy' },
  title: {
    id: 'Bootcamp Live Kelompok Kecil Berbasis Studi Kasus Industri Nyata',
    en: 'A Small-Group Live Bootcamp Based on Real Industry Case Studies',
  },
  subtitle: {
    id: 'Belajar langsung dari praktisi aktif melalui cohort terbatas (3–5 peserta), bukan webinar massal. Pilih track Digital Marketing atau Real-Case IT Project.',
    en: 'Learn directly from active practitioners in a limited cohort (3–5 participants), not a mass webinar. Pick the Digital Marketing or Real-Case IT Project track.',
  },
  hubCta: { id: 'Jelajahi LACONIQ Hub', en: 'Explore LACONIQ Hub' },
  waCta: { id: 'Tanya Jadwal Batch', en: 'Ask About Batch Schedule' },
  waMessage: {
    id: 'Halo Tim LACONIQ Academy, saya ingin bertanya mengenai jadwal batch dan cara pendaftaran LACONIQ Academy.',
    en: 'Hello LACONIQ Academy team, I would like to ask about the batch schedule and how to enroll in LACONIQ Academy.',
  },
};

export const AcademyPage: React.FC = () => {
  const { lang } = useLanguage();
  const whatsappHref = buildWhatsAppUrl(COPY.waMessage[lang]);

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="pt-10 lg:pt-14 pb-10 lg:pb-12 bg-gradient-to-b from-[#0F172A] to-[#0B1220]">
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
            <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
            {COPY.kicker[lang]}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC] max-w-3xl">
            {COPY.title[lang]}
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
            {COPY.subtitle[lang]}
          </p>

          <div className="mt-7">
            <a
              href={HUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors"
            >
              {COPY.hubCta[lang]}
            </a>
          </div>
        </div>
      </section>

      <AcademySection />
    </main>
  );
};
