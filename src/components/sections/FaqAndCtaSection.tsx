import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Clock, MessageSquare } from 'lucide-react';
import { FAQ_ITEMS, buildWhatsAppUrl } from '../../data/laconiqData';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

interface FaqAndCtaSectionProps {
  onOpenAuditModal: (contextNote?: string) => void;
}

const COPY: Record<string, LS> = {
  kicker: { id: 'Pertanyaan yang Sering Diajukan', en: 'Frequently Asked Questions' },
  title: {
    id: 'Hal Penting Sebelum Memulai Tim IT Berlangganan',
    en: 'Key Things to Know Before Starting Your IT Team Subscription',
  },
  subtitle: {
    id: 'Transparansi aturan main sejak awal membantu pemilik bisnis mengambil keputusan dengan tenang tanpa biaya tersembunyi.',
    en: 'Transparency on the ground rules from the start helps business owners decide calmly, with no hidden costs.',
  },
  ctaKicker: {
    id: 'Sesi Terbatas · Free Tech & System Audit 30 Menit',
    en: 'Limited Sessions · Free 30-Minute Tech & System Audit',
  },
  ctaTitle: {
    id: 'Belum Yakin Mulai dari Modul Mana? Bedah Alur Sistem Anda Gratis Bersama PM Kami.',
    en: 'Not Sure Which Module to Start With? Map Out Your System Flow for Free with Our PM.',
  },
  ctaBody: {
    id: 'Dalam 30 menit, tim kami membantu memetakan bottleneck operasional, memperkirakan kebutuhan jam kerja realistis, dan menyusun roadmap rilis bertahap—tanpa kewajiban kontrak.',
    en: 'In 30 minutes, our team helps map operational bottlenecks, estimate realistic work-hour needs, and build a phased release roadmap—with no contract obligation.',
  },
  ctaPrimary: { id: 'Klaim Audit Gratis 30 Menit', en: 'Claim Your Free 30-Minute Audit' },
  ctaWhatsapp: { id: 'Chat WhatsApp', en: 'Chat on WhatsApp' },
  auditClaimNote: {
    id: 'Klaim Free Tech & System Audit 30 Menit',
    en: 'Claim a Free 30-Minute Tech & System Audit',
  },
  waMessage: {
    id: 'Halo Tim LACONIQ, saya ingin mengklaim sesi Free Tech & System Audit 30 Menit untuk bisnis kami.',
    en: 'Hello LACONIQ team, I would like to claim the Free 30-Minute Tech & System Audit for our business.',
  },
};

export const FaqAndCtaSection: React.FC<FaqAndCtaSectionProps> = ({
  onOpenAuditModal,
}) => {
  const { lang } = useLanguage();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const whatsappAuditUrl = buildWhatsAppUrl(COPY.waMessage[lang]);

  return (
    <section id="faq" className="py-20 lg:py-24 bg-[#F8FAFC] text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* FAQ Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#10B981] mb-2">{COPY.kicker[lang]}</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              {COPY.title[lang]}
            </h2>
            <p className="mt-4 text-base text-[#334155] leading-relaxed">{COPY.subtitle[lang]}</p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-xl bg-white border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#0F172A] leading-snug">
                      {item.question[lang]}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#334155] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#10B981]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-[#334155] leading-relaxed border-t border-slate-100">
                      {item.answer[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Final CTA Banner */}
        <div className="mt-16 lg:mt-20 rounded-2xl bg-[#0F172A] bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-[#14B8A6]/20 border border-[#334155] p-8 sm:p-12 lg:p-14 text-[#F8FAFC]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#14B8A6]">
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{COPY.ctaKicker[lang]}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8FAFC]">
                {COPY.ctaTitle[lang]}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {COPY.ctaBody[lang]}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center justify-end gap-3.5">
              <button
                type="button"
                onClick={() => onOpenAuditModal(COPY.auditClaimNote[lang])}
                className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors duration-150 cursor-pointer"
              >
                <span>{COPY.ctaPrimary[lang]}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href={whatsappAuditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-semibold text-[#F8FAFC] border border-[#334155] hover:bg-[#334155]/50 rounded-lg transition-colors duration-150"
              >
                <MessageSquare className="w-4 h-4 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                <span>{COPY.ctaWhatsapp[lang]}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
