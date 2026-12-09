import React from 'react';
import { ArrowRight, Check, Info, ShieldCheck } from 'lucide-react';
import {
  HOURLY_ADDON_RATE,
  LEVEL_TIERS,
  PRICING_TIERS,
  PricingTier,
  QA_PACKAGES,
  QA_TESTCASE_ADDON_RATE,
  formatRupiah,
} from '../../data/laconiqData';

interface PricingSectionProps {
  onSelectPlan: (tier: PricingTier) => void;
  onOpenCustomProject: () => void;
}

const DeliverableList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="mt-6 space-y-3">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
        <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectPlan,
  onOpenCustomProject,
}) => {
  return (
    <section id="harga" className="py-20 lg:py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <p className="text-sm font-semibold text-[#14B8A6] mb-2">Paket Langganan Tim IT</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Investasi Terukur Sesuai Fase Pertumbuhan Bisnis
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Seluruh paket sudah termasuk Project Management &amp; QA Lite, tanpa biaya rekrutmen.
            Minimum langganan 3 bulan, tanpa komitmen modal besar di awal.
          </p>
        </div>

        {/* 3 Paket Junior */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isPopular = Boolean(tier.popular);
            return (
              <div
                key={tier.id}
                className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                  isPopular
                    ? 'bg-[#334155]/45 border-2 border-[#10B981]'
                    : 'bg-[#334155]/25 border border-[#334155]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-semibold text-[#14B8A6] tabular-nums">
                      {tier.hoursPerMonth} Jam/Bln
                    </span>
                    {isPopular && (
                      <span className="text-xs font-semibold text-[#0F172A] bg-[#10B981] px-2.5 py-0.5 rounded-md whitespace-nowrap">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {tier.level} Level
                  </p>
                  <h3 className="text-2xl font-bold text-[#F8FAFC] mt-0.5">{tier.name}</h3>
                  <p className="text-sm font-medium text-[#14B8A6] mt-1">
                    {tier.teamComposition}
                  </p>

                  <div className="mt-6 pb-6 border-b border-[#334155]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-3xl sm:text-4xl font-bold text-[#F8FAFC] tabular-nums">
                        {formatRupiah(tier.priceMonthly)}
                      </span>
                      <span className="text-sm text-slate-300">/bulan</span>
                    </div>
                    {tier.extensionMonthly && (
                      <p className="text-xs text-slate-300 mt-2">
                        Add-on perpanjangan +1 bulan:{' '}
                        <span className="text-[#10B981] font-medium">
                          {formatRupiah(tier.extensionMonthly)}/bln
                        </span>
                      </p>
                    )}
                  </div>

                  <p className="mt-5 text-sm text-slate-200 leading-relaxed">{tier.idealFor}</p>

                  <DeliverableList items={tier.deliverables} />
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(tier)}
                    className={`w-full whitespace-nowrap inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg transition-colors duration-150 cursor-pointer ${
                      isPopular
                        ? 'bg-[#10B981] hover:bg-[#14B8A6] text-[#0F172A]'
                        : 'bg-[#0F172A] hover:bg-[#334155]/60 text-[#F8FAFC] border border-[#334155]'
                    }`}
                  >
                    <span>Pilih Paket {tier.name}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Advance & Pro Level */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch mt-6">
          {LEVEL_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="rounded-xl p-6 sm:p-8 flex flex-col justify-between bg-[#334155]/25 border border-[#334155]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#14B8A6]">
                    {tier.level} Level
                  </span>
                  <span className="text-xs font-semibold text-[#0F172A] bg-[#14B8A6] px-2.5 py-0.5 rounded-md whitespace-nowrap">
                    Start From
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#F8FAFC]">{tier.name}</h3>
                <p className="text-sm font-medium text-[#14B8A6] mt-1">{tier.teamComposition}</p>

                <div className="mt-6 pb-6 border-b border-[#334155]">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-sm text-slate-300">Mulai</span>
                    <span className="font-mono text-3xl sm:text-4xl font-bold text-[#F8FAFC] tabular-nums">
                      {formatRupiah(tier.priceMonthly)}
                    </span>
                    <span className="text-sm text-slate-300">/bulan</span>
                  </div>
                </div>

                <p className="mt-5 text-sm text-slate-200 leading-relaxed">{tier.idealFor}</p>

                <DeliverableList items={tier.deliverables} />
              </div>

              <div className="mt-8 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectPlan(tier)}
                  className="w-full whitespace-nowrap inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg transition-colors duration-150 cursor-pointer bg-[#0F172A] hover:bg-[#334155]/60 text-[#F8FAFC] border border-[#334155]"
                >
                  <span>Pilih Paket {tier.name}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Paket Tambahan: QA & Add-on Jam Kerja */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-xl bg-[#334155]/25 border border-[#334155] p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-5 h-5 text-[#14B8A6] shrink-0" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#F8FAFC]">
                Paket Tambahan: Quality Assurance
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {QA_PACKAGES.map((qa) => (
                <div
                  key={qa.id}
                  className="rounded-lg bg-[#0F172A] border border-[#334155] p-4"
                >
                  <p className="text-sm font-bold text-[#F8FAFC]">{qa.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{qa.testCases}</p>
                  <p className="font-mono text-lg font-semibold text-[#14B8A6] mt-2 tabular-nums">
                    {formatRupiah(qa.price)}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-3">
              Add-on pengujian tambahan:{' '}
              <span className="font-medium text-slate-300">
                {formatRupiah(QA_TESTCASE_ADDON_RATE)} / test case
              </span>
            </p>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-[#334155]/25 border border-[#334155] p-5 sm:p-6">
            <h3 className="text-base font-bold text-[#F8FAFC]">Add-on Jam Kerja</h3>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Estimasi pekerjaan dihitung per fitur dengan tarif{' '}
              <span className="font-semibold text-[#14B8A6]">
                {formatRupiah(HOURLY_ADDON_RATE)}/jam
              </span>
              .
            </p>
            <div className="mt-3 rounded-lg bg-[#0F172A] border border-[#334155] p-3 text-xs text-slate-300">
              <p className="font-medium text-slate-200">Contoh:</p>
              <p className="mt-1 font-mono tabular-nums">
                + Login by Google → 2 jam = {formatRupiah(HOURLY_ADDON_RATE * 2)}
              </p>
            </div>
          </div>
        </div>

        {/* Transparent Notes below Pricing Table */}
        <div className="mt-8 rounded-xl bg-[#334155]/25 border border-[#334155] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
            <Info className="w-5 h-5 text-[#14B8A6] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p>Minimum langganan 3 bulan. Seluruh paket sudah termasuk Project Management &amp; QA Lite.</p>
              <p className="text-slate-200 font-medium">
                Tersedia juga layanan Custom Project (One-Time) sesuai kebutuhan spesifik.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCustomProject}
            className="whitespace-nowrap shrink-0 px-4 py-2.5 text-sm font-semibold text-[#14B8A6] border border-[#14B8A6]/50 hover:bg-[#14B8A6]/10 rounded-lg transition-colors cursor-pointer self-start md:self-center"
          >
            Diskusi Custom Project
          </button>
        </div>
      </div>
    </section>
  );
};
