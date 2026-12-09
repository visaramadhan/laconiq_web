import React from 'react';
import { CalendarCheck2, Code2, ListChecks, ShieldCheck, type LucideIcon } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

const WORKFLOW_STEPS: {
  number: string;
  title: LS;
  description: LS;
  deliverable: LS;
  icon: LucideIcon;
}[] = [
  {
    number: '01.',
    title: { id: 'Pilih Kapasitas Jam & Level Tim', en: 'Choose Hour Capacity & Team Level' },
    description: {
      id: 'Tentukan kuota 40, 70, atau 100 jam per bulan beserta level developer (Junior, Advance, atau Pro) sesuai target pertumbuhan bisnis Anda.',
      en: 'Set a quota of 40, 70, or 100 hours per month along with the developer level (Junior, Advance, or Pro) that fits your business growth target.',
    },
    deliverable: {
      id: 'Onboarding & akses board dalam 48 jam',
      en: 'Onboarding & board access within 48 hours',
    },
    icon: CalendarCheck2,
  },
  {
    number: '02.',
    title: { id: 'Susun Daftar Fitur (Backlog) bersama PM', en: 'Build the Feature Backlog with the PM' },
    description: {
      id: 'Project Manager menerjemahkan kebutuhan operasional Anda menjadi daftar tugas teknis yang terukur estimasi jamnya—transparan sebelum dikerjakan.',
      en: 'The Project Manager translates your operational needs into a technical task list with measurable hour estimates—transparent before any work starts.',
    },
    deliverable: {
      id: 'Roadmap sprint & estimasi jam disepakati',
      en: 'Agreed sprint roadmap & hour estimates',
    },
    icon: ListChecks,
  },
  {
    number: '03.',
    title: { id: 'Eksekusi Sprint & Update Progres Mingguan', en: 'Execute Sprints & Weekly Progress Updates' },
    description: {
      id: 'Developer mengerjakan fitur prioritas utama. Setiap akhir pekan Anda menerima ringkasan progres, demo fitur berjalan, dan laporan sisa kuota jam.',
      en: 'Developers work on the top-priority features. Every weekend you receive a progress summary, a working feature demo, and a remaining hour-quota report.',
    },
    deliverable: {
      id: 'Demo mingguan & pantauan jam real-time',
      en: 'Weekly demo & real-time hour tracking',
    },
    icon: Code2,
  },
  {
    number: '04.',
    title: { id: 'Pengujian Ketat oleh QA & Rilis Sistem', en: 'Rigorous QA Testing & System Release' },
    description: {
      id: 'Sebelum fitur dipakai tim operasional Anda, QA menguji alur data dan keamanan sistem agar bebas bug yang mengganggu transaksi harian.',
      en: 'Before features reach your operational team, QA tests the data flow and system security so they are free of bugs that disrupt daily transactions.',
    },
    deliverable: {
      id: 'Checklist QA Passed & deploy produksi',
      en: 'QA Passed checklist & production deploy',
    },
    icon: ShieldCheck,
  },
];

const COPY: Record<string, LS> = {
  kicker: { id: 'Cara Kerja Transparan', en: 'A Transparent Workflow' },
  title: {
    id: 'Dari Kebutuhan Bisnis Menjadi Sistem Siap Pakai dalam 4 Langkah',
    en: 'From Business Needs to a Ready-to-Use System in 4 Steps',
  },
  subtitle: {
    id: 'Tidak ada istilah teknis yang membingungkan. Setiap jam kerja dikonversi menjadi fitur nyata yang bisa langsung diuji.',
    en: 'No confusing technical jargon. Every work hour is converted into a real feature you can test right away.',
  },
};

export const HowItWorksSection: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="cara-kerja" className="py-20 lg:py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#14B8A6] mb-2">{COPY.kicker[lang]}</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              {COPY.title[lang]}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
            {COPY.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKFLOW_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-xl bg-[#334155]/30 border border-[#334155] p-6 flex flex-col justify-between hover:border-[#14B8A6]/60 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-lg font-semibold text-[#10B981] tabular-nums">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#0F172A] border border-[#334155] flex items-center justify-center text-[#14B8A6]">
                      <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-[#F8FAFC] leading-snug mb-3">
                    {step.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {step.description[lang]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#334155]/80 text-xs font-medium text-[#14B8A6]">
                  {step.deliverable[lang]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
