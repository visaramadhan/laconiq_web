import React from 'react';
import { ArrowRight, ArrowUpRight, Images } from 'lucide-react';
import { LaconiqLogo } from '../LaconiqLogo';
import { ClientsSection } from './ClientsSection';
import { PORTFOLIO_PROJECTS } from '../../data/portfolioData';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

const COPY: Record<string, LS> = {
  kicker: { id: 'Portofolio & Studi Kasus', en: 'Portfolio & Case Studies' },
  title: { id: 'Sistem yang Sudah Kami Bangun & Rilis', en: 'Systems We Have Built & Shipped' },
  subtitle: {
    id: 'Sebagian produk digital dan sistem internal yang telah kami luncurkan untuk klien kami.',
    en: 'A selection of digital products and internal systems we have launched for our clients.',
  },
  viewAll: { id: 'Lihat Semua Portofolio', en: 'View Full Portfolio' },
  visit: { id: 'Kunjungi Situs', en: 'Visit Site' },
  noPreview: { id: 'Preview segera hadir', en: 'Preview coming soon' },
};

const TEASER_COUNT = 4;

export const PortfolioSection: React.FC = () => {
  const { lang } = useLanguage();
  const teaserProjects = PORTFOLIO_PROJECTS.slice(0, TEASER_COUNT);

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teaserProjects.map((project) => (
            <a
              key={project.id}
              href="#/portofolio"
              className="group rounded-xl bg-[#334155]/25 border border-[#334155] overflow-hidden flex flex-col hover:border-[#14B8A6]/60 transition-colors"
            >
              <div className="relative aspect-video overflow-hidden bg-[#0B1220]">
                {project.images[0] ? (
                  <img
                    src={project.images[0]}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-[#14B8A6]/25">
                    <LaconiqLogo variant="logogram" size={36} />
                    <span className="text-[11px] font-medium text-slate-400">
                      {COPY.noPreview[lang]}
                    </span>
                  </div>
                )}
                {project.images.length > 1 && (
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#0F172A]/85 border border-[#334155] text-[11px] font-semibold text-slate-200">
                    <Images className="w-3 h-3" aria-hidden="true" />
                    {project.images.length}
                  </span>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <span className="text-xs font-semibold text-[#14B8A6]">
                  {project.category[lang]}
                </span>
                <h3 className="text-sm font-bold text-[#F8FAFC] mt-1">{project.name}</h3>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 group-hover:text-[#F8FAFC] transition-colors">
                  {COPY.visit[lang]}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#/portofolio"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors"
          >
            {COPY.viewAll[lang]}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Klien Kami — kartu showcase detail di dalam bagian Portofolio / Studi Kasus */}
        <ClientsSection variant="showcase" />
      </div>
    </section>
  );
};
