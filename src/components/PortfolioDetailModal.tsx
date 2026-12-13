import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageProvider';
import type { LS } from '../i18n/types';

interface PortfolioDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

const COPY: Record<string, LS> = {
  close: { id: 'Tutup detail proyek', en: 'Close project detail' },
  openDemo: { id: 'Buka Demo', en: 'Open Demo' },
  prev: { id: 'Screenshot sebelumnya', en: 'Previous screenshot' },
  next: { id: 'Screenshot berikutnya', en: 'Next screenshot' },
  noImage: {
    id: 'Screenshot belum tersedia untuk proyek ini.',
    en: 'No screenshots available for this project yet.',
  },
  galleryLabel: { id: 'Galeri screenshot', en: 'Screenshot gallery' },
};

export const PortfolioDetailModal: React.FC<PortfolioDetailModalProps> = ({
  project,
  onClose,
}) => {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const images = project?.images ?? [];
  const total = images.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && total > 1) {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
      if (e.key === 'ArrowRight' && total > 1) {
        setActiveIndex((prev) => (prev + 1) % total);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, total, onClose]);

  if (!project) return null;

  const showPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const showNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0F172A]/85 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0F172A] border border-[#334155] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-[#334155]/70">
          <div className="min-w-0">
            <span className="inline-block text-xs font-semibold text-[#14B8A6] mb-1">
              {project.category[lang]}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC] truncate">
              {project.name}
            </h3>
            <p className="text-sm text-slate-400">{project.title[lang]}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={COPY.close[lang]}
            className="shrink-0 w-9 h-9 rounded-lg border border-[#334155] flex items-center justify-center text-slate-300 hover:text-[#F8FAFC] hover:bg-[#334155]/40 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Gallery */}
        <div className="p-5 sm:p-6 space-y-4">
          {total > 0 ? (
            <>
              <div className="relative rounded-xl overflow-hidden bg-[#0F172A] border border-[#334155]">
                <img
                  src={images[activeIndex]}
                  alt={`${project.name} — ${activeIndex + 1}`}
                  loading="lazy"
                  className="w-full max-h-[62vh] object-contain bg-[#0B1220]"
                />
                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label={COPY.prev[lang]}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F172A]/80 border border-[#334155] flex items-center justify-center text-[#F8FAFC] hover:bg-[#334155] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label={COPY.next[lang]}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F172A]/80 border border-[#334155] flex items-center justify-center text-[#F8FAFC] hover:bg-[#334155] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#0F172A]/85 border border-[#334155] text-xs font-semibold text-slate-200">
                      {activeIndex + 1} / {total}
                    </span>
                  </>
                )}
              </div>

              {total > 1 && (
                <div
                  role="list"
                  aria-label={COPY.galleryLabel[lang]}
                  className="flex gap-2.5 overflow-x-auto pb-1"
                >
                  {images.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-current={index === activeIndex}
                      className={`shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                        index === activeIndex
                          ? 'border-[#14B8A6]'
                          : 'border-[#334155] hover:border-slate-500'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${project.name} thumbnail ${index + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="rounded-xl bg-[#334155]/20 border border-dashed border-[#334155] p-10 flex flex-col items-center gap-3 text-center">
              <ImageOff className="w-8 h-8 text-slate-500" aria-hidden="true" />
              <p className="text-sm text-slate-400">{COPY.noImage[lang]}</p>
            </div>
          )}

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {project.description[lang]}
          </p>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
          >
            {COPY.openDemo[lang]}
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
