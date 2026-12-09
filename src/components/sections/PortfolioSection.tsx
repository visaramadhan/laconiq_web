import React from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../../data/laconiqData';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

const COPY: Record<string, LS> = {
  kicker: { id: 'Portofolio & Studi Kasus', en: 'Portfolio & Case Studies' },
  title: { id: 'Sistem yang Sudah Kami Bangun & Rilis', en: 'Systems We Have Built & Shipped' },
  subtitle: {
    id: 'Sebagian produk digital dan sistem internal yang telah kami luncurkan untuk klien kami.',
    en: 'A selection of digital products and internal systems we have launched for our clients.',
  },
  visit: { id: 'Kunjungi Situs', en: 'Visit Site' },
};

export const PortfolioSection: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="portofolio" className="py-20 lg:py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-semibold text-[#14B8A6] mb-2">{COPY.kicker[lang]}</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            {COPY.title[lang]}
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">{COPY.subtitle[lang]}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl bg-[#334155]/25 border border-[#334155] p-6 flex flex-col justify-between gap-6 hover:border-[#14B8A6]/60 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-11 h-11 rounded-lg bg-[#0F172A] border border-[#334155] flex items-center justify-center text-[#14B8A6]">
                  <Globe className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-slate-400 group-hover:text-[#14B8A6] transition-colors"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#F8FAFC]">{item.name}</h3>
                <p className="text-sm text-slate-400 mt-0.5 break-all">
                  {item.url.replace(/^https?:\/\//, '')}
                </p>
              </div>

              <span className="text-sm font-semibold text-[#14B8A6]">{COPY.visit[lang]} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
