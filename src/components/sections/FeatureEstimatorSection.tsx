import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, MessageSquare, RotateCcw } from 'lucide-react';
import {
  ESTIMATOR_FEATURES,
  GLOBAL_PLANS,
  LOCAL_PLANS,
  buildWhatsAppUrl,
  formatHourlyCost,
  formatHourlyRate,
  formatPlanPrice,
} from '../../data/laconiqData';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

interface FeatureEstimatorSectionProps {
  onOpenAuditModal: (contextNote?: string) => void;
}

const DEFAULT_SELECTED_IDS = ['db-arch', 'auth-role', 'crud-master', 'export-report'];

const COPY: Record<string, LS> = {
  kicker: { id: 'Simulasi Fitur & Kuota Jam', en: 'Feature & Hour-Quota Estimator' },
  title: {
    id: 'Katalog Konversi Jam: Hitung Kebutuhan Sistem Anda Secara Real-Time',
    en: 'Hour-Conversion Catalog: Estimate Your System Needs in Real Time',
  },
  subtitle: {
    id: 'Centang modul yang ingin dibangun pada bulan pertama. Sistem kami otomatis menghitung estimasi jam kerja dan merekomendasikan paket tim yang paling efisien.',
    en: 'Tick the modules you want to build in the first month. Our system automatically calculates the estimated work hours and recommends the most efficient team package.',
  },
  presetInventory: { id: 'Preset: Sistem Stok & Gudang', en: 'Preset: Stock & Warehouse System' },
  presetCrm: { id: 'Preset: CRM & Penagihan', en: 'Preset: CRM & Billing' },
  reset: { id: 'Reset', en: 'Reset' },
  resultKicker: { id: 'Hasil Simulasi Real-Time', en: 'Real-Time Estimation Result' },
  modulesSelected: { id: 'modul dipilih', en: 'modules selected' },
  hoursUnit: { id: 'Jam', en: 'Hrs' },
  emptyTitle: { id: 'Pilih minimal satu fitur di sebelah kiri', en: 'Select at least one feature on the left' },
  emptyBody: {
    id: 'Klik modul atau gunakan tombol Preset untuk melihat rekomendasi paket tim yang paling hemat.',
    en: 'Click a module or use a Preset button to see the most cost-efficient team package recommendation.',
  },
  bestFit: { id: 'Paket Paling Pas', en: 'Best-Fit Package' },
  quotaLabel: { id: 'Kuota', en: 'Quota' },
  startFrom: { id: 'Mulai', en: 'From' },
  bufferNote: {
    id: 'jam dapat dipakai untuk penyesuaian UI, revisi alur, atau di-roll-over ke bulan depan.',
    en: 'remaining hours can be used for UI adjustments, flow revisions, or rolled over to the next month.',
  },
  overflowNote: {
    id: 'jam ideal dipecah ke dalam',
    en: 'hours are best split across',
  },
  overflowSuffix: {
    id: 'bulan sprint atau ditambah blok Top-Up jam agar tetap terukur oleh QA.',
    en: 'sprint months, or extended with a Top-Up hour block so QA can still measure it.',
  },
  remainingLabel: { id: 'Sisa', en: 'Remaining' },
  needLabel: { id: 'Kebutuhan', en: 'Required' },
  breakdownTitle: { id: 'Rincian Modul Terpilih:', en: 'Selected Module Breakdown:' },
  estimateQuota: { id: 'Estimasi Kuota', en: 'Quota Estimate' },
  rateLabel: { id: 'Tarif Rata-Rata / Jam', en: 'Average Rate / Hour' },
  costLabel: { id: 'Estimasi Biaya Fitur', en: 'Estimated Feature Cost' },
  ctaAudit: { id: 'Klaim Audit Gratis untuk Estimasi Ini', en: 'Claim a Free Audit for This Estimate' },
  ctaWhatsapp: { id: 'Kirim Hasil Simulasi ke WhatsApp', en: 'Send the Estimate to WhatsApp' },
  noFeatureSelected: { id: 'Belum ada fitur dipilih', en: 'No features selected yet' },
  hoursWord: { id: 'Jam', en: 'Hours' },
};

export const FeatureEstimatorSection: React.FC<FeatureEstimatorSectionProps> = ({
  onOpenAuditModal,
}) => {
  const { lang } = useLanguage();
  const [selectedIds, setSelectedIds] = useState<string[]>(DEFAULT_SELECTED_IDS);

  const toggleFeature = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPreset = (ids: string[]) => {
    setSelectedIds(ids);
  };

  const { totalHours, selectedFeatures, recommendedTier, overflowMonths } = useMemo(() => {
    const picked = ESTIMATOR_FEATURES.filter((f) => selectedIds.includes(f.id));
    const hours = picked.reduce((sum, item) => sum + item.hours, 0);

    // Pool paket mengikuti bahasa aktif (ID: IDR, EN: USD).
    const tierPool = lang === 'en' ? GLOBAL_PLANS : LOCAL_PLANS;
    const maxHours = tierPool[tierPool.length - 1].hoursPerMonth;

    let tier = tierPool[0];
    let months = 1;

    if (hours > maxHours) {
      tier = tierPool[tierPool.length - 1];
      months = Math.ceil(hours / maxHours);
    } else {
      tier = tierPool.find((plan) => hours <= plan.hoursPerMonth) ?? tierPool[tierPool.length - 1];
    }

    return {
      totalHours: hours,
      selectedFeatures: picked,
      recommendedTier: tier,
      overflowMonths: months,
    };
  }, [selectedIds, lang]);

  const remainingBuffer =
    totalHours > 0 && totalHours <= recommendedTier.hoursPerMonth
      ? recommendedTier.hoursPerMonth - totalHours
      : 0;

  const featureSummaryText =
    selectedFeatures.length > 0
      ? selectedFeatures.map((f) => `- ${f.name[lang]} (${f.hours} ${COPY.hoursWord[lang]})`).join('\n')
      : COPY.noFeatureSelected[lang];

  const whatsappEstimateUrl = buildWhatsAppUrl(
    lang === 'en'
      ? `Hello LACONIQ team, I just tried the Feature Estimator on your website.\n\nTotal Estimate: ${totalHours} Hours\nRecommended Package: ${recommendedTier.name} (${formatPlanPrice(recommendedTier.priceMonthly, recommendedTier.currency)}/month)\nSelected features:\n${featureSummaryText}\n\nCould you help schedule a technical discussion?`
      : `Halo Tim LACONIQ, saya baru mencoba Simulasi Fitur di website.\n\nTotal Estimasi: ${totalHours} Jam\nRekomendasi Paket: ${recommendedTier.name} (${formatPlanPrice(recommendedTier.priceMonthly, recommendedTier.currency)}/bln)\nFitur yang dipilih:\n${featureSummaryText}\n\nBisa bantu jadwalkan diskusi teknis?`
  );

  return (
    <section id="simulasi" className="py-20 lg:py-24 bg-[#F8FAFC] text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#10B981] mb-2">{COPY.kicker[lang]}</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              {COPY.title[lang]}
            </h2>
            <p className="mt-3 text-base text-[#334155] leading-relaxed">{COPY.subtitle[lang]}</p>
          </div>

          {/* Quick Scenario Presets */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                applyPreset([
                  'db-arch',
                  'auth-role',
                  'crud-master',
                  'inventory-multi',
                  'export-report',
                ])
              }
              className="whitespace-nowrap shrink-0 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-[#0F172A] hover:border-[#10B981] hover:text-[#047857] transition-colors cursor-pointer"
            >
              {COPY.presetInventory[lang]}
            </button>
            <button
              type="button"
              onClick={() =>
                applyPreset([
                  'db-arch',
                  'auth-role',
                  'crm-pipeline',
                  'payment-gateway',
                  'whatsapp-notif',
                  'dashboard-analytics',
                ])
              }
              className="whitespace-nowrap shrink-0 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-[#0F172A] hover:border-[#10B981] hover:text-[#047857] transition-colors cursor-pointer"
            >
              {COPY.presetCrm[lang]}
            </button>
            <button
              type="button"
              onClick={() => applyPreset([])}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg text-[#334155] hover:bg-slate-200/70 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{COPY.reset[lang]}</span>
            </button>
          </div>
        </div>

        {/* Two-Column Interactive Estimator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Feature Checklist */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {ESTIMATOR_FEATURES.map((feature) => {
              const isSelected = selectedIds.includes(feature.id);
              return (
                <button
                  key={feature.id}
                  type="button"
                  role="checkbox"
                  aria-checked={isSelected}
                  onClick={() => toggleFeature(feature.id)}
                  className={`text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-3 ${
                    isSelected
                      ? 'bg-white border-[#10B981] shadow-sm'
                      : 'bg-white/75 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#334155]">
                        {feature.category[lang]}
                      </p>
                      <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mt-0.5 leading-snug">
                        {feature.name[lang]}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected
                          ? 'bg-[#10B981] border-[#10B981] text-[#0F172A]'
                          : 'bg-white border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </span>
                  </div>

                  <p className="text-xs text-[#334155] leading-relaxed">
                    {feature.description[lang]}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">{COPY.estimateQuota[lang]}</span>
                    <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                      {feature.hours} {COPY.hoursUnit[lang]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Real-Time Recommendation Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-xl bg-[#0F172A] text-[#F8FAFC] p-6 sm:p-7 border border-[#334155] shadow-xl">
            <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#334155]">
              <div>
                <p className="text-xs font-medium text-[#14B8A6]">{COPY.resultKicker[lang]}</p>
                <p className="text-sm text-slate-300 mt-1">
                  {selectedFeatures.length} {COPY.modulesSelected[lang]}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-3xl sm:text-4xl font-bold text-[#F8FAFC] tabular-nums">
                  {totalHours}{' '}
                  <span className="text-lg font-medium text-[#14B8A6]">
                    {COPY.hoursUnit[lang]}
                  </span>
                </p>
              </div>
            </div>

            {totalHours === 0 ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-base font-semibold text-[#F8FAFC]">{COPY.emptyTitle[lang]}</p>
                <p className="text-sm text-slate-300">{COPY.emptyBody[lang]}</p>
              </div>
            ) : (
              <div className="pt-5 space-y-5">
                {/* Hourly rate & estimated cost */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-[#334155]/45 border border-[#334155] p-3">
                    <p className="text-xs text-slate-400">{COPY.rateLabel[lang]}</p>
                    <p className="font-mono text-sm font-semibold text-[#14B8A6] tabular-nums mt-0.5">
                      {formatHourlyRate(lang)}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#334155]/45 border border-[#334155] p-3">
                    <p className="text-xs text-slate-400">{COPY.costLabel[lang]}</p>
                    <p className="font-mono text-sm font-semibold text-[#F8FAFC] tabular-nums mt-0.5">
                      {formatHourlyCost(totalHours, lang)}
                    </p>
                  </div>
                </div>

                {/* Recommended Tier Card */}
                <div className="rounded-lg bg-[#334155]/45 border border-[#10B981]/70 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#10B981]">
                      {COPY.bestFit[lang]}
                    </span>
                    <span className="font-mono text-xs text-slate-300 tabular-nums">
                      {COPY.quotaLabel[lang]} {recommendedTier.hoursPerMonth} {COPY.hoursUnit[lang]}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-bold text-[#F8FAFC]">
                      {recommendedTier.name}
                    </h3>
                    <p className="font-mono text-base font-semibold text-[#14B8A6] tabular-nums">
                      {COPY.startFrom[lang]}{' '}
                      {formatPlanPrice(recommendedTier.priceMonthly, recommendedTier.currency)}
                      {lang === 'en' ? '/month' : '/bln'}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {recommendedTier.teamComposition}
                  </p>

                  {totalHours <= recommendedTier.hoursPerMonth ? (
                    <p className="text-xs text-[#10B981] pt-1 font-medium">
                      {COPY.remainingLabel[lang]} {remainingBuffer} {COPY.bufferNote[lang]}
                    </p>
                  ) : (
                    <p className="text-xs text-[#14B8A6] pt-1 font-medium">
                      {COPY.needLabel[lang]} {totalHours} {COPY.overflowNote[lang]}{' '}
                      {overflowMonths} {COPY.overflowSuffix[lang]}
                    </p>
                  )}
                </div>

                {/* Selected Items Breakdown */}
                <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                  <p className="text-xs font-medium text-slate-400">{COPY.breakdownTitle[lang]}</p>
                  <ul className="space-y-1.5 text-xs">
                    {selectedFeatures.map((feat) => (
                      <li
                        key={feat.id}
                        className="flex items-center justify-between gap-3 text-slate-200"
                      >
                        <span className="truncate">{feat.name[lang]}</span>
                        <span className="font-mono tabular-nums text-slate-300 shrink-0">
                          {feat.hours} {COPY.hoursUnit[lang]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenAuditModal(
                        lang === 'en'
                          ? `Feature Estimate: ${totalHours} Hours (${recommendedTier.name}) — ${selectedFeatures
                              .map((f) => f.name[lang])
                              .join(', ')}`
                          : `Simulasi Fitur: ${totalHours} Jam (${recommendedTier.name}) — ${selectedFeatures
                              .map((f) => f.name[lang])
                              .join(', ')}`
                      )
                    }
                    className="w-full whitespace-nowrap inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors duration-150 cursor-pointer"
                  >
                    <span>{COPY.ctaAudit[lang]}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                  <a
                    href={whatsappEstimateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full whitespace-nowrap inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#F8FAFC] border border-[#334155] hover:bg-[#334155]/50 rounded-lg transition-colors duration-150"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                    <span>{COPY.ctaWhatsapp[lang]}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
