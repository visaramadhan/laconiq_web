import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { LaconiqLogo } from '../LaconiqLogo';

interface SprintTask {
  id: string;
  title: string;
  hours: number;
  status: 'QA Passed' | 'In Review' | 'Backlog';
  owner: string;
}

interface SprintScenario {
  id: 'm1' | 'm2';
  label: string;
  packageName: string;
  totalHours: number;
  usedHours: number;
  tasks: SprintTask[];
}

const SPRINT_SCENARIOS: Record<'m1' | 'm2', SprintScenario> = {
  m1: {
    id: 'm1',
    label: 'Bulan 1 · Fondasi ERP Mini',
    packageName: 'Junior Starter (40 Jam/Bln)',
    totalHours: 40,
    usedHours: 31,
    tasks: [
      {
        id: 't1',
        title: 'Setup Database & Arsitektur Multi-Cabang',
        hours: 8,
        status: 'QA Passed',
        owner: 'Dev + QA',
      },
      {
        id: 't2',
        title: 'Login & Role User (Owner, Admin, Gudang)',
        hours: 6,
        status: 'QA Passed',
        owner: 'Dev + QA',
      },
      {
        id: 't3',
        title: 'Modul Stok Barang & Kartu Mutasi',
        hours: 11,
        status: 'QA Passed',
        owner: 'Dev + QA',
      },
      {
        id: 't4',
        title: 'Export Laporan Penjualan Excel & PDF',
        hours: 6,
        status: 'In Review',
        owner: 'QA Testing',
      },
    ],
  },
  m2: {
    id: 'm2',
    label: 'Bulan 2 · Penagihan & CRM',
    packageName: 'Junior Starter (40 Jam/Bln)',
    totalHours: 40,
    usedHours: 26,
    tasks: [
      {
        id: 't5',
        title: 'Integrasi Payment Gateway QRIS & VA',
        hours: 10,
        status: 'QA Passed',
        owner: 'Dev + QA',
      },
      {
        id: 't6',
        title: 'Notifikasi Tagihan Otomatis ke WhatsApp',
        hours: 6,
        status: 'QA Passed',
        owner: 'Dev + QA',
      },
      {
        id: 't7',
        title: 'Dashboard Analitik Margin Profit Harian',
        hours: 10,
        status: 'In Review',
        owner: 'PM Review',
      },
      {
        id: 't8',
        title: 'Pipeline Prospek Pelanggan B2B',
        hours: 8,
        status: 'Backlog',
        owner: 'Terjadwal',
      },
    ],
  },
};

export const HeroSection: React.FC = () => {
  const [activeSprint, setActiveSprint] = useState<'m1' | 'm2'>('m1');
  const scenario = SPRINT_SCENARIOS[activeSprint];
  const remainingHours = scenario.totalHours - scenario.usedHours;
  const usagePercent = Math.round((scenario.usedHours / scenario.totalHours) * 100);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-[#0F172A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Kicker Badge bordered #14B8A6 */}
            <div className="inline-flex items-center px-3.5 py-1.5 rounded-md border border-[#14B8A6]/60 bg-[#334155]/25 text-xs sm:text-sm font-medium text-[#14B8A6] tracking-wide">
              Software House Berlangganan · Tanpa Risiko Ghosting
            </div>

            <h1 className="text-[clamp(2.15rem,4vw,3.5rem)] font-extrabold tracking-tight leading-[1.12] text-[#F8FAFC] text-balance">
              Punya Tim IT Sendiri Tanpa Rekrut Karyawan.{' '}
              <span className="bg-gradient-to-r from-[#10B981] to-[#14B8A6] bg-clip-text text-transparent">
                Mulai Rp 3 Juta/Bulan.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Dapatkan akses tim produk utuh—Developer, Project Manager (PM), dan Quality Assurance
              (QA)—dengan sistem kuota jam kerja yang fleksibel diubah setiap bulan mengikuti
              prioritas bisnis Anda.
            </p>

            {/* Dual CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href="#simulasi"
                className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Hitung Kebutuhan Fitur</span>
              </a>
              <a
                href="#harga"
                className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F8FAFC] border border-[#334155] hover:bg-[#334155]/40 rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14B8A6]"
              >
                <span>Lihat Paket Tim</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Clean inline trust anchors (unboxed metadata) */}
            <div className="pt-4 border-t border-[#334155]/70 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                Developer + PM + QA
              </span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                100% Source Code Milik Klien
              </span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                Prioritas Fitur Fleksibel
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Sprint Board / Credit Hours Tracker */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Hero Background Watermark (400px logogram at opacity-10 + subtle blur) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 z-0 opacity-10 blur-[2px] select-none"
            >
              <LaconiqLogo variant="logogram" size={400} />
            </div>

            <div className="relative z-10 rounded-xl bg-[#0F172A]/95 border border-[#334155] shadow-2xl overflow-hidden">
              {/* Board Header */}
              <div className="px-5 py-4 border-b border-[#334155] bg-[#334155]/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#14B8A6]">
                    Sprint Board &amp; Pelacak Kuota Jam
                  </p>
                  <p className="text-sm font-semibold text-[#F8FAFC] mt-0.5">
                    {scenario.packageName}
                  </p>
                </div>

                {/* Interactive Sprint Switcher */}
                <div
                  role="tablist"
                  aria-label="Simulasi Progres Sprint Bulanan"
                  className="inline-flex p-1 rounded-lg bg-[#0F172A] border border-[#334155] self-start sm:self-auto"
                >
                  {(['m1', 'm2'] as const).map((key) => {
                    const isSelected = activeSprint === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveSprint(key)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-[#10B981] text-[#0F172A] font-semibold'
                            : 'text-slate-300 hover:text-[#F8FAFC]'
                        }`}
                      >
                        {key === 'm1' ? 'Bulan 1' : 'Bulan 2'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Credit Hours Summary */}
              <div className="p-5 space-y-4">
                <div className="p-4 rounded-lg bg-[#334155]/35 border border-[#334155]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                    <span className="text-xs font-medium text-slate-300">{scenario.label}</span>
                    <div className="font-mono text-xs sm:text-sm tabular-nums text-[#F8FAFC]">
                      <span className="text-[#10B981] font-semibold">
                        {scenario.usedHours} Jam
                      </span>{' '}
                      / {scenario.totalHours} Jam ({remainingHours} Jam Tersisa)
                    </div>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#0F172A] overflow-hidden border border-[#334155]/70">
                    <div
                      className="h-full bg-gradient-to-r from-[#10B981] to-[#14B8A6] transition-all duration-300"
                      style={{ width: `${usagePercent}%` }}
                    />
                  </div>
                </div>

                {/* Task Rows */}
                <div className="space-y-2.5">
                  {scenario.tasks.map((task) => {
                    const isPassed = task.status === 'QA Passed';
                    const isReview = task.status === 'In Review';
                    return (
                      <div
                        key={task.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 py-3 rounded-lg bg-[#334155]/25 border border-[#334155]/80 hover:border-[#14B8A6]/50 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#F8FAFC] truncate">
                            {task.title}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {task.owner} ·{' '}
                            <span className="font-mono tabular-nums text-slate-300">
                              {task.hours} Jam
                            </span>
                          </p>
                        </div>

                        <div className="shrink-0">
                          {isPassed ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/30 px-2.5 py-1 rounded-md whitespace-nowrap">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              QA Passed
                            </span>
                          ) : isReview ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14B8A6] bg-[#14B8A6]/10 border border-[#14B8A6]/30 px-2.5 py-1 rounded-md whitespace-nowrap">
                              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              In Review
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 bg-[#334155]/50 border border-[#334155] px-2.5 py-1 rounded-md whitespace-nowrap">
                              <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              Backlog
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer summary line */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 border-t border-[#334155]/70">
                  <span>Update progres rutin setiap hari Jumat bersama PM</span>
                  <span className="font-mono tabular-nums text-[#14B8A6]">
                    Roll-over aktif maks. 25%
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
