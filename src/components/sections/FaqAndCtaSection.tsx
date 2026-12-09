import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Clock, MessageSquare } from 'lucide-react';
import { FAQ_ITEMS, buildWhatsAppUrl } from '../../data/laconiqData';

interface FaqAndCtaSectionProps {
  onOpenAuditModal: (contextNote?: string) => void;
}

export const FaqAndCtaSection: React.FC<FaqAndCtaSectionProps> = ({
  onOpenAuditModal,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const whatsappAuditUrl = buildWhatsAppUrl(
    'Halo Tim LACONIQ, saya ingin mengklaim sesi Free Tech & System Audit 30 Menit untuk bisnis kami.'
  );

  return (
    <section id="faq" className="py-20 lg:py-24 bg-[#F8FAFC] text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* FAQ Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#10B981] mb-2">
              Pertanyaan yang Sering Diajukan
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Hal Penting Sebelum Memulai Tim IT Berlangganan
            </h2>
            <p className="mt-4 text-base text-[#334155] leading-relaxed">
              Transparansi aturan main sejak awal membantu pemilik bisnis mengambil keputusan
              dengan tenang tanpa biaya tersembunyi.
            </p>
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
                      {item.question}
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
                      {item.answer}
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
                <span>Sesi Terbatas · Free Tech &amp; System Audit 30 Menit</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8FAFC]">
                Belum Yakin Mulai dari Modul Mana? Bedah Alur Sistem Anda Gratis Bersama PM Kami.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Dalam 30 menit, tim kami membantu memetakan bottleneck operasional, memperkirakan
                kebutuhan jam kerja realistis, dan menyusun roadmap rilis bertahap—tanpa kewajiban
                kontrak.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center justify-end gap-3.5">
              <button
                type="button"
                onClick={() => onOpenAuditModal('Klaim Free Tech & System Audit 30 Menit')}
                className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors duration-150 cursor-pointer"
              >
                <span>Klaim Audit Gratis 30 Menit</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href={whatsappAuditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-semibold text-[#F8FAFC] border border-[#334155] hover:bg-[#334155]/50 rounded-lg transition-colors duration-150"
              >
                <MessageSquare className="w-4 h-4 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
