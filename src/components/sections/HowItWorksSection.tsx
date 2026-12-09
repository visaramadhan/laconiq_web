import React from 'react';
import { CalendarCheck2, Code2, ListChecks, ShieldCheck } from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    number: '01.',
    title: 'Pilih Kapasitas Jam & Level Tim',
    description:
      'Tentukan kuota 40, 70, atau 100 jam per bulan beserta level developer (Junior, Advance, atau Pro) sesuai target pertumbuhan bisnis Anda.',
    deliverable: 'Onboarding & akses board dalam 48 jam',
    icon: CalendarCheck2,
  },
  {
    number: '02.',
    title: 'Susun Daftar Fitur (Backlog) bersama PM',
    description:
      'Project Manager menerjemahkan kebutuhan operasional Anda menjadi daftar tugas teknis yang terukur estimasi jamnya—transparan sebelum dikerjakan.',
    deliverable: 'Roadmap sprint & estimasi jam disepakati',
    icon: ListChecks,
  },
  {
    number: '03.',
    title: 'Eksekusi Sprint & Update Progres Mingguan',
    description:
      'Developer mengerjakan fitur prioritas utama. Setiap akhir pekan Anda menerima ringkasan progres, demo fitur berjalan, dan laporan sisa kuota jam.',
    deliverable: 'Demo mingguan & pantauan jam real-time',
    icon: Code2,
  },
  {
    number: '04.',
    title: 'Pengujian Ketat oleh QA & Rilis Sistem',
    description:
      'Sebelum fitur dipakai tim operasional Anda, QA menguji alur data dan keamanan sistem agar bebas bug yang mengganggu transaksi harian.',
    deliverable: 'Checklist QA Passed & deploy produksi',
    icon: ShieldCheck,
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="cara-kerja" className="py-20 lg:py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#14B8A6] mb-2">
              Cara Kerja Transparan
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Dari Kebutuhan Bisnis Menjadi Sistem Siap Pakai dalam 4 Langkah
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
            Tidak ada istilah teknis yang membingungkan. Setiap jam kerja dikonversi menjadi fitur
            nyata yang bisa langsung diuji.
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
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#334155]/80 text-xs font-medium text-[#14B8A6]">
                  {step.deliverable}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
