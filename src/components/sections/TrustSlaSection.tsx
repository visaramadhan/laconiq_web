import React from 'react';
import { Bug, Code, RefreshCw, Users, type LucideIcon } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

const SLA_CARDS: {
  id: string;
  title: LS;
  description: LS;
  detail: LS;
  icon: LucideIcon;
  spanClass: string;
}[] = [
  {
    id: 'ownership',
    title: { id: '100% Hak Milik Source Code', en: '100% Source Code Ownership' },
    description: {
      id: 'Seluruh repositori kode, struktur database, dokumentasi API, hingga akun server terdaftar penuh atas nama perusahaan Anda sejak hari pertama. Tidak ada kode terkunci atau biaya tebusan saat kontrak berakhir.',
      en: 'All code repositories, database structures, API documentation, and server accounts are fully registered under your company name from day one. No locked code or ransom fees when the contract ends.',
    },
    detail: {
      id: 'Serah terima repositori Git & panduan deployment lengkap',
      en: 'Git repository handover & complete deployment guide',
    },
    icon: Code,
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'pm-qa',
    title: { id: 'Dedicated PM & QA', en: 'Dedicated PM & QA' },
    description: {
      id: 'Anda tidak perlu berbicara langsung dengan bahasa teknis ke programmer. Project Manager mengawal jadwal sprint, sementara QA menguji setiap fitur sebelum masuk ke operasional bisnis.',
      en: 'You never have to speak in technical terms to programmers. The Project Manager guards the sprint schedule, while QA tests every feature before it reaches business operations.',
    },
    detail: {
      id: 'Koordinasi satu pintu & laporan sprint mingguan',
      en: 'Single point of coordination & weekly sprint reports',
    },
    icon: Users,
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'rollover',
    title: { id: 'Roll-Over Sisa Jam Kerja', en: 'Roll-Over of Unused Work Hours' },
    description: {
      id: 'Kuota jam tidak langsung hangus ketika operasional sedang landai. Hingga 25% sisa jam kerja bulanan otomatis diakumulasikan ke bulan berikutnya selama langganan aktif.',
      en: 'Hour quotas do not expire immediately when operations slow down. Up to 25% of the monthly remaining hours are automatically carried over to the next month while the subscription is active.',
    },
    detail: {
      id: 'Akumulasi hingga 25% kuota per bulan',
      en: 'Accumulation of up to 25% of the quota per month',
    },
    icon: RefreshCw,
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'bug-warranty',
    title: { id: 'Garansi Perbaikan Bug', en: 'Bug-Fix Warranty' },
    description: {
      id: 'Setiap modul yang sudah berstatus QA Passed dan dirilis ke produksi dilindungi garansi perbaikan bug fungsional. Error yang berasal dari logika kode kami ditangani tanpa memotong kuota fitur baru.',
      en: 'Every module that has passed QA and been released to production is covered by a functional bug-fix warranty. Errors originating from our code logic are handled without cutting into your new feature quota.',
    },
    detail: {
      id: 'SLA respons prioritas untuk kendala produksi',
      en: 'Priority response SLA for production issues',
    },
    icon: Bug,
    spanClass: 'lg:col-span-7',
  },
];

const COPY: Record<string, LS> = {
  kicker: { id: 'Jaminan & SLA Kerja', en: 'Guarantees & Work SLA' },
  title: {
    id: 'Standar Perlindungan Klien Tanpa Area Abu-Abu',
    en: 'Client Protection Standards With No Gray Areas',
  },
  subtitle: {
    id: 'Setiap kerja sama dilindungi perjanjian layanan (SLA) yang jelas untuk menjaga aset digital dan kelancaran operasional bisnis Anda.',
    en: 'Every engagement is protected by a clear service agreement (SLA) to safeguard your digital assets and keep your business operations running smoothly.',
  },
};

export const TrustSlaSection: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="jaminan" className="py-20 lg:py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-semibold text-[#14B8A6] mb-2">{COPY.kicker[lang]}</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            {COPY.title[lang]}
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">{COPY.subtitle[lang]}</p>
        </div>

        {/* Asymmetric 12-col Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {SLA_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className={`${card.spanClass} rounded-xl bg-[#334155]/30 border border-[#334155] p-6 sm:p-8 flex flex-col justify-between hover:border-[#14B8A6]/60 transition-colors`}
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-[#0F172A] border border-[#334155] flex items-center justify-center text-[#14B8A6] mb-5">
                    <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[#F8FAFC] mb-3">{card.title[lang]}</h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {card.description[lang]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#334155]/80 text-xs font-medium text-[#14B8A6]">
                  {card.detail[lang]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
