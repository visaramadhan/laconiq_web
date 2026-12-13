import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, FileDown, Images, MessageSquare, Layers } from 'lucide-react';
import { LaconiqLogo } from '../components/LaconiqLogo';
import { PortfolioDetailModal } from '../components/PortfolioDetailModal';
import { buildWhatsAppUrl } from '../data/laconiqData';
import {
  FEATURED_PROJECTS,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_TOTAL_CATEGORIES,
  PORTFOLIO_TOTAL_SCREENSHOTS,
  REGULAR_PROJECTS,
  type PortfolioProject,
} from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageProvider';
import type { LS } from '../i18n/types';

interface PortfolioPageProps {
  onOpenAuditModal: (contextNote?: string) => void;
}

const COPY: Record<string, LS> = {
  backHome: { id: 'Kembali ke Beranda', en: 'Back to Home' },
  kicker: { id: 'Portofolio', en: 'Portfolio' },
  title: { id: 'Karya & Sistem yang Telah Kami Rilis', en: 'Work & Systems We Have Shipped' },
  subtitle: {
    id: 'Kumpulan produk digital, sistem internal, dan platform yang dibangun LACONIQ bersama klien kami. Setiap proyek memiliki link demo yang bisa Anda coba langsung.',
    en: 'A collection of digital products, internal systems, and platforms LACONIQ has built with our clients. Each project includes a live demo link you can try right away.',
  },
  statProjects: { id: 'Proyek', en: 'Projects' },
  statScreenshots: { id: 'Screenshot', en: 'Screenshots' },
  statCategories: { id: 'Kategori', en: 'Categories' },
  featuredLabel: { id: 'Produk Unggulan', en: 'Featured Product' },
  openDetail: { id: 'Lihat Detail', en: 'View Detail' },
  demo: { id: 'Demo', en: 'Demo' },
  noPreview: { id: 'Preview segera hadir', en: 'Preview coming soon' },
  ctaTitle: {
    id: 'Punya ide sistem serupa untuk bisnis Anda?',
    en: 'Have a similar system in mind for your business?',
  },
  ctaSubtitle: {
    id: 'Mulai dari sesi Free Tech & System Audit 30 menit bersama tim kami.',
    en: 'Start with a free 30-minute Tech & System Audit session with our team.',
  },
  ctaButton: { id: 'Jadwalkan Audit Gratis', en: 'Schedule a Free Audit' },
  ctaWa: { id: 'Konsultasi via WhatsApp', en: 'Consult via WhatsApp' },
  ctaNote: { id: 'Portofolio — Jadwalkan Audit Gratis', en: 'Portfolio — Schedule a Free Audit' },
  downloadPdf: { id: 'Unduh PDF', en: 'Download PDF' },
};

/** PDF portofolio yang dihasilkan oleh `npm run portfolio:pdf`. */
const PDF_URL: Record<'id' | 'en', string> = {
  id: '/portofolio-laconiq-id.pdf',
  en: '/portofolio-laconiq-en.pdf',
};

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  onOpen: (project: PortfolioProject) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onOpen }) => {
  const { lang } = useLanguage();
  const cover = project.images[0];

  return (
    <article
      className={`group rounded-xl bg-[#334155]/25 border border-[#334155] overflow-hidden flex flex-col hover:border-[#14B8A6]/60 transition-colors ${
        project.featured ? 'sm:col-span-2' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="text-left flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#10B981]"
      >
        <div className="relative aspect-video overflow-hidden bg-[#0B1220]">
          {cover ? (
            <img
              src={cover}
              alt={`${project.name} preview`}
              loading={index < 3 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-[#14B8A6]/25">
              <LaconiqLogo variant="logogram" size={44} />
              <span className="text-xs font-medium text-slate-400">{COPY.noPreview[lang]}</span>
            </div>
          )}

          {project.featured && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#10B981] text-[#0F172A] text-xs font-bold">
              {COPY.featuredLabel[lang]}
            </span>
          )}
          {project.images.length > 1 && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0F172A]/85 border border-[#334155] text-xs font-semibold text-slate-200">
              <Images className="w-3.5 h-3.5" aria-hidden="true" />
              {project.images.length}
            </span>
          )}
        </div>

        <div className="p-5">
          <span className="text-xs font-semibold text-[#14B8A6]">{project.category[lang]}</span>
          <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC] mt-1">{project.name}</h3>
          <p className="text-sm text-slate-400 mt-0.5">{project.title[lang]}</p>
        </div>
      </button>

      <div className="px-5 pb-5 pt-1 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="text-sm font-semibold text-slate-300 hover:text-[#F8FAFC] transition-colors cursor-pointer"
        >
          {COPY.openDetail[lang]}
        </button>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10B981] hover:text-[#14B8A6] transition-colors"
        >
          {COPY.demo[lang]}
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

const Stat: React.FC<{ icon: React.ReactNode; value: number; label: string }> = ({
  icon,
  value,
  label,
}) => (
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 rounded-lg bg-[#334155]/40 border border-[#334155] flex items-center justify-center text-[#14B8A6]">
      {icon}
    </div>
    <div>
      <p className="text-xl font-bold text-[#F8FAFC] leading-none">{value}</p>
      <p className="text-xs text-slate-400 mt-1">{label}</p>
    </div>
  </div>
);

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onOpenAuditModal }) => {
  const { lang } = useLanguage();
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const handleOpenProject = (project: PortfolioProject) => setActiveProject(project);
  const whatsappNote = COPY.ctaNote[lang];

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="pt-10 lg:pt-14 pb-10 lg:pb-12 bg-gradient-to-b from-[#0F172A] to-[#0B1220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <a
              href="#/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {COPY.backHome[lang]}
            </a>
            <a
              href={PDF_URL[lang]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#F8FAFC] border border-[#334155] rounded-lg hover:bg-[#334155]/40 transition-colors"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              {COPY.downloadPdf[lang]}
            </a>
          </div>

          <p className="text-sm font-semibold text-[#14B8A6] mb-2">{COPY.kicker[lang]}</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC] max-w-3xl">
            {COPY.title[lang]}
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
            {COPY.subtitle[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Stat
              icon={<Layers className="w-5 h-5" aria-hidden="true" />}
              value={PORTFOLIO_PROJECTS.length}
              label={COPY.statProjects[lang]}
            />
            <Stat
              icon={<Images className="w-5 h-5" aria-hidden="true" />}
              value={PORTFOLIO_TOTAL_SCREENSHOTS}
              label={COPY.statScreenshots[lang]}
            />
            <Stat
              icon={<Layers className="w-5 h-5" aria-hidden="true" />}
              value={PORTFOLIO_TOTAL_CATEGORIES}
              label={COPY.statCategories[lang]}
            />
          </div>
        </div>
      </section>

      {/* Project grid */}
      <section className="py-12 lg:py-16 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...FEATURED_PROJECTS, ...REGULAR_PROJECTS].map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={handleOpenProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 lg:pb-24 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-[#14B8A6]/20 border border-[#334155] p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">{COPY.ctaTitle[lang]}</h2>
            <p className="mt-3 text-base text-slate-300">{COPY.ctaSubtitle[lang]}</p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenAuditModal(whatsappNote)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors cursor-pointer"
              >
                {COPY.ctaButton[lang]}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(whatsappNote)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#F8FAFC] border border-[#334155] rounded-lg hover:bg-[#334155]/40 transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                {COPY.ctaWa[lang]}
              </a>
            </div>
          </div>
        </div>
      </section>

      <PortfolioDetailModal project={activeProject} onClose={() => setActiveProject(null)} />
    </main>
  );
};
