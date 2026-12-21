import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CalendarDays,
  Check,
  Code2,
  GraduationCap,
  Megaphone,
  MessageSquare,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/laconiqData';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { Lang, LS, LSL } from '../../i18n/types';

type TrackId = 'marketing' | 'it';

interface ValueProp {
  id: string;
  icon: LucideIcon;
  title: LS;
  description: LS;
}

interface AcademyTrack {
  id: TrackId;
  label: LS;
  icon: LucideIcon;
  title: LS;
  audience: LS;
  syllabus: LSL;
  deliverable: LS;
}

interface AcademyPlan {
  id: string;
  name: LS;
  price: LS;
  unit: LS;
  description?: LS;
  includes?: LSL;
  popular?: boolean;
}

const VALUE_PROPS: ValueProp[] = [
  {
    id: 'cohort',
    icon: Users,
    title: { id: 'Kelompok Kecil (Hanya 3–5 Peserta)', en: 'Intimate Cohort (3–5 Participants Only)' },
    description: {
      id: 'Bimbingan personal dalam grup kecil—bukan webinar 100 orang yang penuh sesak.',
      en: 'Personalized guidance in small groups—not overcrowded 100-person webinars.',
    },
  },
  {
    id: 'mentorship',
    icon: CalendarDays,
    title: { id: '3x Sesi Live / Minggu', en: '3x Live Mentorship / Week' },
    description: {
      id: 'Live coding & setup kampanye interaktif bersama praktisi industri aktif (Analis Middleware Perbankan, Ex-CEO Agensi, & Senior Developer).',
      en: 'Interactive live coding / live campaign setup with active industry practitioners (Banking Middleware Analysts, Ex-Agency CEOs, & Senior Devs).',
    },
  },
  {
    id: 'cases',
    icon: Briefcase,
    title: { id: 'Studi Kasus Industri Nyata', en: 'Real Industry Case Studies' },
    description: {
      id: 'Bangun proyek tingkat produksi nyata (Inventori Retail/Wholesale, Katalog Multi-Industri, perbaikan Technical SEO, & funnel Paid Ads)—bukan tutorial dummy "To-Do List".',
      en: 'Build real production-grade projects (Retail/Wholesale Inventory, Multi-Industry Catalogs, Technical SEO fixes, & Paid Ads funnels)—no dummy "To-Do List" tutorials.',
    },
  },
  {
    id: 'ebook',
    icon: BookOpen,
    title: { id: 'E-Book & Template Aksi', en: 'Actionable E-Book & Templates Included' },
    description: {
      id: 'Setiap peserta menerima E-Book SOP langkah demi langkah, checklist, serta starter template.',
      en: 'Every participant receives step-by-step SOP E-Books, checklists, and starter templates.',
    },
  },
];

const TRACKS: AcademyTrack[] = [
  {
    id: 'marketing',
    label: { id: 'Track A', en: 'Track A' },
    icon: Megaphone,
    title: { id: 'Digital Marketing & Paid Ads Mastery', en: 'Digital Marketing & Paid Ads Mastery' },
    audience: { id: 'Untuk UMKM & Pemula', en: 'For SMEs & Beginners' },
    syllabus: {
      id: [
        'Setup Meta / TikTok / Google Ads dari nol (mengikuti kerangka agensi kami Rp 100–200 juta/bulan)',
        'Struktur landing page berkonversi tinggi',
        'Strategi konten & dasar Technical SEO',
      ],
      en: [
        'Meta / TikTok / Google Ads setup from scratch (modeled after our Rp 100–200M/mo agency framework)',
        'High-converting landing page structure',
        'Content strategy & Technical SEO fundamentals',
      ],
    },
    deliverable: {
      id: 'Kampanye iklan live & funnel brand yang telah diaudit, siap menghasilkan leads.',
      en: 'A live ad campaign & audited brand funnel ready to generate leads.',
    },
  },
  {
    id: 'it',
    label: { id: 'Track B', en: 'Track B' },
    icon: Code2,
    title: { id: 'Real-Case IT Project & Web Development', en: 'Real-Case IT Project & Web Development' },
    audience: { id: 'Untuk Calon Developer & Pemilik Bisnis', en: 'For Aspiring Devs & Business Owners' },
    syllabus: {
      id: [
        'Arsitektur web full-stack & pemodelan database',
        'Integrasi API & alur kerja Git',
        'Standar QA testing & deployment sistem UMKM nyata (Katalog, POS/Inventori, Landing Page)',
      ],
      en: [
        'Full-stack web architecture & database modeling',
        'API integration & Git workflow',
        'QA testing standards & deploying real SME systems (Catalogs, POS/Inventory, Landing Pages)',
      ],
    },
    deliverable: {
      id: 'Proyek portofolio yang sudah di-deploy dengan kode produksi bersih (tidak hardcoded).',
      en: 'A deployed portfolio project with clean, non-hardcoded production code.',
    },
  },
];

const PLANS: AcademyPlan[] = [
  {
    id: 'collective',
    name: { id: 'Kelas Kolektif (3–5 Orang / Batch)', en: 'Small-Group Live Cohort (3–5 Pax / Batch)' },
    price: { id: 'Rp 200.000 – Rp 300.000', en: '$50 – $100' },
    unit: { id: '/ orang / minggu', en: '/ person / week' },
    popular: true,
    includes: {
      id: [
        '3x Sesi Live Interaktif / minggu',
        'E-Book Panduan Praktis',
        'Praktik Studi Kasus Industri Nyata',
        'Review Tugas oleh Mentor',
        'E-Sertifikat',
      ],
      en: [
        '3x Live Hands-On Sessions / week (GMT+7 APAC-friendly schedule)',
        'Comprehensive Playbook E-Book',
        'Real-World Industry Project',
        'Code / Campaign Audit',
        'Certificate',
      ],
    },
  },
  {
    id: 'private',
    name: { id: 'Kelas Private 1-on-1', en: '1-on-1 Executive / Founder Private Mentorship' },
    price: { id: 'Mulai Rp 750.000', en: 'From $200' },
    unit: { id: '/ minggu', en: '/ week' },
    description: {
      id: 'Custom jadwal & studi kasus bisnis Anda sendiri, dibimbing langsung secara privat.',
      en: 'Custom schedule & your own business case studies, mentored 1-on-1.',
    },
  },
];

const COPY: Record<string, LS> = {
  kicker: { id: 'LACONIQ Academy', en: 'LACONIQ Academy' },
  title: {
    id: 'Program Cohort Studi Kasus Industri Nyata',
    en: 'Real-Case Industry Cohort Program',
  },
  subtitle: {
    id: 'Bootcamp live kelompok kecil (maksimal 3–5 peserta) bersama praktisi industri aktif. Belajar langsung dari studi kasus nyata—bukan teori kosong.',
    en: 'A small-group live bootcamp (max 3–5 participants) with active industry practitioners. Learn directly from real cases—not empty theory.',
  },
  valueKicker: { id: 'Kenapa LACONIQ Academy', en: 'Why LACONIQ Academy' },
  valueTitle: { id: 'Format Belajar yang Fokus Hasil', en: 'A Learning Format Focused on Results' },
  tracksKicker: { id: 'Pilih Jalur Belajar Anda', en: 'Choose Your Learning Track' },
  tracksTitle: { id: 'Dua Track Spesialis Sesuai Tujuan Anda', en: 'Two Specialized Tracks for Your Goal' },
  syllabusLabel: { id: 'Ringkasan Silabus:', en: 'Syllabus Highlights:' },
  deliverableLabel: { id: 'Deliverable:', en: 'Deliverable:' },
  chooseTrack: { id: 'Pilih Track Ini', en: 'Choose This Track' },
  selectedBadge: { id: 'Track Dipilih', en: 'Selected' },
  pricingKicker: { id: 'Harga Dual-Market (ID / Global)', en: 'Dual-Market Pricing (ID / Global)' },
  pricingTitle: { id: 'Investasi Terjangkau untuk Mulai Berkembang', en: 'Affordable Investment to Start Growing' },
  includesLabel: { id: 'Fasilitas Termasuk:', en: 'Includes:' },
  enroll: { id: 'Daftar via WhatsApp', en: 'Enroll via WhatsApp' },
  pricingNoteBold: { id: 'Harga mengikuti bahasa aktif situs.', en: 'Prices follow the active site language.' },
  note: {
    id: 'Kuota tiap batch dibatasi maksimal 5 peserta agar setiap orang mendapat perhatian penuh.',
    en: 'Each batch is capped at a maximum of 5 participants so everyone gets full attention.',
  },
  ctaKicker: { id: 'Batch berikutnya hampir penuh', en: 'The next batch is almost full' },
  ctaTitle: { id: 'Amankan Kursi Anda di Cohort Berikutnya', en: 'Secure Your Seat in the Next Cohort' },
  ctaBody: {
    id: 'Tim LACONIQ Academy akan membantu memilih track, menjadwalkan batch, dan menghitung biaya sesuai kebutuhan Anda.',
    en: 'The LACONIQ Academy team will help you pick a track, schedule a batch, and estimate the cost for your needs.',
  },
  ctaPrimary: { id: 'Konsultasi & Daftar Sekarang', en: 'Consult & Enroll Now' },
  waFallbackNote: { id: 'LACONIQ Academy', en: 'LACONIQ Academy' },
};

/** Susun pesan WhatsApp berisi track terpilih + paket + harga (mengikuti bahasa aktif). */
function buildEnrollMessage(lang: Lang, track: AcademyTrack, plan: AcademyPlan): string {
  const trackName = track.title[lang];
  const planName = plan.name[lang];
  const price = `${plan.price[lang]} ${plan.unit[lang]}`;
  if (lang === 'en') {
    return `Hello LACONIQ Academy team, I would like to enroll in the "${trackName}" track — plan: ${planName} (${price}). Please share the next cohort schedule and enrollment steps.`;
  }
  return `Halo Tim LACONIQ Academy, saya ingin mendaftar track "${trackName}" — paket: ${planName} (${price}). Mohon info jadwal batch berikutnya dan langkah pendaftarannya.`;
}

export const AcademySection: React.FC = () => {
  const { lang } = useLanguage();
  const [activeTrackId, setActiveTrackId] = useState<TrackId>('marketing');
  const activeTrack = TRACKS.find((t) => t.id === activeTrackId) ?? TRACKS[0];

  const generalWhatsApp = buildWhatsAppUrl(buildEnrollMessage(lang, activeTrack, PLANS[0]));

  return (
    <section id="academy" className="py-20 lg:py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[#14B8A6]/60 bg-[#334155]/25 text-xs sm:text-sm font-medium text-[#14B8A6] tracking-wide mb-4">
            <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
            {COPY.kicker[lang]}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            {COPY.title[lang]}
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">{COPY.subtitle[lang]}</p>
        </motion.div>

        {/* 1. Value Proposition (4-card grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 lg:mb-20">
          {VALUE_PROPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-xl bg-[#334155]/30 border border-[#334155] p-6 flex flex-col hover:border-[#14B8A6]/60 transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-[#0F172A] border border-[#334155] flex items-center justify-center text-[#14B8A6] mb-5">
                  <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#F8FAFC] mb-2 leading-snug">{item.title[lang]}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.description[lang]}</p>
              </div>
            );
          })}
        </div>

        {/* 2. Two Specialized Learning Tracks */}
        <div className="max-w-2xl mb-8">
          <p className="text-sm font-semibold text-[#14B8A6] mb-2">{COPY.tracksKicker[lang]}</p>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            {COPY.tracksTitle[lang]}
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16 lg:mb-20">
          {TRACKS.map((track) => {
            const Icon = track.icon;
            const isActive = track.id === activeTrackId;
            return (
              <div
                key={track.id}
                className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                  isActive
                    ? 'bg-[#334155]/45 border-2 border-[#10B981]'
                    : 'bg-[#334155]/25 border border-[#334155]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg bg-[#0F172A] border border-[#334155] flex items-center justify-center text-[#14B8A6]">
                        <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-[#14B8A6]">
                        {track.label[lang]}
                      </span>
                    </div>
                    {isActive && (
                      <span className="text-xs font-semibold text-[#0F172A] bg-[#10B981] px-2.5 py-0.5 rounded-md whitespace-nowrap">
                        {COPY.selectedBadge[lang]}
                      </span>
                    )}
                  </div>

                  <h4 className="text-xl font-bold text-[#F8FAFC]">{track.title[lang]}</h4>
                  <p className="text-sm font-medium text-[#14B8A6] mt-1">{track.audience[lang]}</p>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {COPY.syllabusLabel[lang]}
                  </p>
                  <ul className="mt-2.5 space-y-2.5">
                    {track.syllabus[lang].map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-[#334155]/80">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {COPY.deliverableLabel[lang]}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">{track.deliverable[lang]}</p>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setActiveTrackId(track.id)}
                    aria-pressed={isActive}
                    className={`w-full whitespace-nowrap inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#10B981] hover:bg-[#14B8A6] text-[#0F172A]'
                        : 'bg-[#0F172A] hover:bg-[#334155]/60 text-[#F8FAFC] border border-[#334155]'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{COPY.chooseTrack[lang]}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Dual-Market Pricing */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10">
          <p className="text-sm font-semibold text-[#14B8A6] mb-2">{COPY.pricingKicker[lang]}</p>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            {COPY.pricingTitle[lang]}
          </h3>
          <p className="mt-2 text-xs text-slate-400">{COPY.pricingNoteBold[lang]}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch max-w-4xl mx-auto">
          {PLANS.map((plan) => {
            const isPopular = Boolean(plan.popular);
            return (
              <div
                key={plan.id}
                className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                  isPopular
                    ? 'bg-[#334155]/45 border-2 border-[#10B981]'
                    : 'bg-[#334155]/25 border border-[#334155]'
                }`}
              >
                <div>
                  {isPopular && (
                    <span className="inline-block text-xs font-semibold text-[#0F172A] bg-[#10B981] px-2.5 py-0.5 rounded-md mb-3">
                      {lang === 'en' ? 'Most Popular' : 'Paling Populer'}
                    </span>
                  )}
                  <h4 className="text-lg font-bold text-[#F8FAFC] leading-snug">{plan.name[lang]}</h4>

                  <div className="mt-5 pb-5 border-b border-[#334155]">
                    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                      <span className="font-mono text-2xl sm:text-3xl font-bold text-[#F8FAFC] tabular-nums">
                        {plan.price[lang]}
                      </span>
                      <span className="text-sm text-slate-300">{plan.unit[lang]}</span>
                    </div>
                  </div>

                  {plan.includes && (
                    <>
                      <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                        {COPY.includesLabel[lang]}
                      </p>
                      <ul className="mt-2.5 space-y-2.5">
                        {plan.includes[lang].map((line) => (
                          <li key={line} className="flex items-start gap-2.5 text-sm text-slate-200">
                            <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {plan.description && (
                    <p className="mt-5 text-sm text-slate-200 leading-relaxed">{plan.description[lang]}</p>
                  )}
                </div>

                <div className="mt-8 pt-4">
                  <a
                    href={buildWhatsAppUrl(buildEnrollMessage(lang, activeTrack, plan))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full whitespace-nowrap inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg transition-colors duration-150 ${
                      isPopular
                        ? 'bg-[#10B981] hover:bg-[#14B8A6] text-[#0F172A]'
                        : 'bg-[#0F172A] hover:bg-[#334155]/60 text-[#F8FAFC] border border-[#334155]'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{COPY.enroll[lang]}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Batch note + CTA banner */}
        <div className="mt-12 lg:mt-16 rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-[#14B8A6]/20 border border-[#334155] p-8 sm:p-12 text-center">
          <p className="text-xs sm:text-sm font-semibold text-[#14B8A6] mb-2">{COPY.ctaKicker[lang]}</p>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">{COPY.ctaTitle[lang]}</h3>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {COPY.ctaBody[lang]}
          </p>
          <div className="mt-7 flex justify-center">
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors cursor-pointer"
            >
              <span>{COPY.ctaPrimary[lang]}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-5 text-xs text-slate-400">{COPY.note[lang]}</p>
        </div>
      </div>
    </section>
  );
};
