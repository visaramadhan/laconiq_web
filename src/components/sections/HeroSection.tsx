import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { LaconiqLogo } from '../LaconiqLogo';
import { LEGAL_ENTITY } from '../../data/laconiqData';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

type TaskStatus = 'passed' | 'review' | 'backlog';
type OwnerKey = 'devQa' | 'qa' | 'pm' | 'scheduled';

interface SprintTask {
  id: string;
  title: LS;
  hours: number;
  status: TaskStatus;
  owner: OwnerKey;
}

interface SprintScenario {
  id: 'm1' | 'm2';
  label: LS;
  packageName: LS;
  totalHours: number;
  usedHours: number;
  tasks: SprintTask[];
}

const OWNER_LABEL: Record<OwnerKey, LS> = {
  devQa: { id: 'Dev + QA', en: 'Dev + QA' },
  qa: { id: 'QA Testing', en: 'QA Testing' },
  pm: { id: 'PM Review', en: 'PM Review' },
  scheduled: { id: 'Terjadwal', en: 'Scheduled' },
};

const STATUS_LABEL: Record<TaskStatus, LS> = {
  passed: { id: 'QA Passed', en: 'QA Passed' },
  review: { id: 'In Review', en: 'In Review' },
  backlog: { id: 'Backlog', en: 'Backlog' },
};

const SPRINT_SCENARIOS: Record<'m1' | 'm2', SprintScenario> = {
  m1: {
    id: 'm1',
    label: { id: 'Bulan 1 · Fondasi ERP Mini', en: 'Month 1 · Mini-ERP Foundation' },
    packageName: { id: 'Junior Starter (40 Jam/Bln)', en: 'Junior Starter (40 hrs/mo)' },
    totalHours: 40,
    usedHours: 31,
    tasks: [
      {
        id: 't1',
        title: {
          id: 'Setup Database & Arsitektur Multi-Cabang',
          en: 'Database Setup & Multi-Branch Architecture',
        },
        hours: 8,
        status: 'passed',
        owner: 'devQa',
      },
      {
        id: 't2',
        title: { id: 'Login & Role User (Owner, Admin, Gudang)', en: 'Login & User Roles (Owner, Admin, Warehouse)' },
        hours: 6,
        status: 'passed',
        owner: 'devQa',
      },
      {
        id: 't3',
        title: { id: 'Modul Stok Barang & Kartu Mutasi', en: 'Stock & Transfer Card Module' },
        hours: 11,
        status: 'passed',
        owner: 'devQa',
      },
      {
        id: 't4',
        title: { id: 'Export Laporan Penjualan Excel & PDF', en: 'Export Sales Reports to Excel & PDF' },
        hours: 6,
        status: 'review',
        owner: 'qa',
      },
    ],
  },
  m2: {
    id: 'm2',
    label: { id: 'Bulan 2 · Penagihan & CRM', en: 'Month 2 · Invoicing & CRM' },
    packageName: { id: 'Junior Starter (40 Jam/Bln)', en: 'Junior Starter (40 hrs/mo)' },
    totalHours: 40,
    usedHours: 26,
    tasks: [
      {
        id: 't5',
        title: { id: 'Integrasi Payment Gateway QRIS & VA', en: 'Payment Gateway Integration (QRIS & VA)' },
        hours: 10,
        status: 'passed',
        owner: 'devQa',
      },
      {
        id: 't6',
        title: {
          id: 'Notifikasi Tagihan Otomatis ke WhatsApp',
          en: 'Automated Invoice Notifications via WhatsApp',
        },
        hours: 6,
        status: 'passed',
        owner: 'devQa',
      },
      {
        id: 't7',
        title: { id: 'Dashboard Analitik Margin Profit Harian', en: 'Daily Profit-Margin Analytics Dashboard' },
        hours: 10,
        status: 'review',
        owner: 'pm',
      },
      {
        id: 't8',
        title: { id: 'Pipeline Prospek Pelanggan B2B', en: 'B2B Prospect Pipeline' },
        hours: 8,
        status: 'backlog',
        owner: 'scheduled',
      },
    ],
  },
};

const COPY: Record<string, LS> = {
  badge: {
    id: 'Software House Berlangganan · Tanpa Risiko Ghosting',
    en: 'Subscription Software House · Zero Ghosting Risk',
  },
  headlinePre: {
    id: 'Punya Tim IT Sendiri Tanpa Rekrut Karyawan.',
    en: 'Your Own IT Team Without Hiring Employees.',
  },
  headlineHighlight: { id: 'Mulai Rp 3 Juta/Bulan.', en: 'Starting from Rp 3 Million/Month.' },
  subheadline: {
    id: 'Dapatkan akses tim produk utuh—Developer, Project Manager (PM), dan Quality Assurance (QA)—dengan sistem kuota jam kerja yang fleksibel diubah setiap bulan mengikuti prioritas bisnis Anda.',
    en: 'Get access to a complete product team—Developer, Project Manager (PM), and Quality Assurance (QA)—with a flexible work-hour quota you can reshape every month to match your business priorities.',
  },
  ctaEstimator: { id: 'Hitung Kebutuhan Fitur', en: 'Estimate Feature Needs' },
  ctaPricing: { id: 'Lihat Paket Tim', en: 'View Team Packages' },
  trustTeam: { id: 'Developer + PM + QA', en: 'Developer + PM + QA' },
  trustCode: { id: '100% Source Code Milik Klien', en: '100% Client-Owned Source Code' },
  trustFlexible: { id: 'Prioritas Fitur Fleksibel', en: 'Flexible Feature Priorities' },
  trustLegal: { id: `Didukung ${LEGAL_ENTITY}`, en: `Backed by ${LEGAL_ENTITY}` },
  boardTitle: { id: 'Sprint Board & Pelacak Kuota Jam', en: 'Sprint Board & Hour Quota Tracker' },
  boardTablistLabel: { id: 'Simulasi Progres Sprint Bulanan', en: 'Monthly Sprint Progress Simulation' },
  month1: { id: 'Bulan 1', en: 'Month 1' },
  month2: { id: 'Bulan 2', en: 'Month 2' },
  used: { id: 'Jam', en: 'hrs' },
  leftLabel: { id: 'Jam Tersisa', en: 'hrs left' },
  updateNote: {
    id: 'Update progres rutin setiap hari Jumat bersama PM',
    en: 'Progress updated every Friday together with the PM',
  },
  rolloverNote: { id: 'Roll-over aktif maks. 25%', en: 'Roll-over active, up to 25%' },
};

export const HeroSection: React.FC = () => {
  const { lang } = useLanguage();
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
              {COPY.badge[lang]}
            </div>

            <h1 className="text-[clamp(2.15rem,4vw,3.5rem)] font-extrabold tracking-tight leading-[1.12] text-[#F8FAFC] text-balance">
              {COPY.headlinePre[lang]}{' '}
              <span className="bg-gradient-to-r from-[#10B981] to-[#14B8A6] bg-clip-text text-transparent">
                {COPY.headlineHighlight[lang]}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {COPY.subheadline[lang]}
            </p>

            {/* Dual CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href="#simulasi"
                className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{COPY.ctaEstimator[lang]}</span>
              </a>
              <a
                href="#harga"
                className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F8FAFC] border border-[#334155] hover:bg-[#334155]/40 rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14B8A6]"
              >
                <span>{COPY.ctaPricing[lang]}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Clean inline trust anchors (unboxed metadata) */}
            <div className="pt-4 border-t border-[#334155]/70 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                {COPY.trustTeam[lang]}
              </span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                {COPY.trustCode[lang]}
              </span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                {COPY.trustFlexible[lang]}
              </span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                {COPY.trustLegal[lang]}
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
                  <p className="text-xs font-medium text-[#14B8A6]">{COPY.boardTitle[lang]}</p>
                  <p className="text-sm font-semibold text-[#F8FAFC] mt-0.5">
                    {scenario.packageName[lang]}
                  </p>
                </div>

                {/* Interactive Sprint Switcher */}
                <div
                  role="tablist"
                  aria-label={COPY.boardTablistLabel[lang]}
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
                        {key === 'm1' ? COPY.month1[lang] : COPY.month2[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Credit Hours Summary */}
              <div className="p-5 space-y-4">
                <div className="p-4 rounded-lg bg-[#334155]/35 border border-[#334155]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                    <span className="text-xs font-medium text-slate-300">{scenario.label[lang]}</span>
                    <div className="font-mono text-xs sm:text-sm tabular-nums text-[#F8FAFC]">
                      <span className="text-[#10B981] font-semibold">
                        {scenario.usedHours} {COPY.used[lang]}
                      </span>{' '}
                      / {scenario.totalHours} {COPY.used[lang]} ({remainingHours} {COPY.leftLabel[lang]})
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
                    const isPassed = task.status === 'passed';
                    const isReview = task.status === 'review';
                    return (
                      <div
                        key={task.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 py-3 rounded-lg bg-[#334155]/25 border border-[#334155]/80 hover:border-[#14B8A6]/50 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#F8FAFC] truncate">
                            {task.title[lang]}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {OWNER_LABEL[task.owner][lang]} ·{' '}
                            <span className="font-mono tabular-nums text-slate-300">
                              {task.hours} {COPY.used[lang]}
                            </span>
                          </p>
                        </div>

                        <div className="shrink-0">
                          {isPassed ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/30 px-2.5 py-1 rounded-md whitespace-nowrap">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              {STATUS_LABEL.passed[lang]}
                            </span>
                          ) : isReview ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14B8A6] bg-[#14B8A6]/10 border border-[#14B8A6]/30 px-2.5 py-1 rounded-md whitespace-nowrap">
                              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              {STATUS_LABEL.review[lang]}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 bg-[#334155]/50 border border-[#334155] px-2.5 py-1 rounded-md whitespace-nowrap">
                              <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              {STATUS_LABEL.backlog[lang]}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer summary line */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 border-t border-[#334155]/70">
                  <span>{COPY.updateNote[lang]}</span>
                  <span className="font-mono tabular-nums text-[#14B8A6]">
                    {COPY.rolloverNote[lang]}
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
