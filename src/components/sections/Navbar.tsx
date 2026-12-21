import React, { useState } from 'react';
import { ExternalLink, Menu, MessageSquare, X } from 'lucide-react';
import { LaconiqLogo } from '../LaconiqLogo';
import { buildWhatsAppUrl, HUB_URL } from '../../data/laconiqData';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

interface NavbarProps {
  onOpenAuditModal: (contextNote?: string) => void;
}

const NAV_LINKS: { href: string; label: LS }[] = [
  { href: '#masalah-solusi', label: { id: 'Masalah & Solusi', en: 'Problem & Solution' } },
  { href: '#cara-kerja', label: { id: 'Cara Kerja', en: 'How It Works' } },
  { href: '#simulasi', label: { id: 'Simulasi Fitur', en: 'Feature Estimator' } },
  { href: '#harga', label: { id: 'Paket Harga', en: 'Pricing' } },
  { href: '#/portofolio', label: { id: 'Portofolio', en: 'Portfolio' } },
  { href: '#/academy', label: { id: 'Academy', en: 'Academy' } },
  { href: '#faq', label: { id: 'FAQ', en: 'FAQ' } },
];

const COPY: Record<string, LS> = {
  brandHome: { id: 'LACONIQ Beranda', en: 'LACONIQ Home' },
  mainNav: { id: 'Navigasi Utama', en: 'Main Navigation' },
  mobileNav: { id: 'Navigasi Mobile', en: 'Mobile Navigation' },
  openMenu: { id: 'Buka menu navigasi', en: 'Open navigation menu' },
  closeMenu: { id: 'Tutup menu navigasi', en: 'Close navigation menu' },
  auditCta: { id: 'Audit Sistem Gratis', en: 'Free System Audit' },
  whatsappCta: { id: 'Konsultasi via WhatsApp', en: 'Consult via WhatsApp' },
  hubCta: { id: 'LACONIQ Hub', en: 'LACONIQ Hub' },
  hubAria: { id: 'Buka aplikasi LACONIQ Hub', en: 'Open the LACONIQ Hub app' },
  langGroup: { id: 'Pilih bahasa', en: 'Select language' },
};

const LangToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang, setLang } = useLanguage();
  return (
    <div
      role="group"
      aria-label={COPY.langGroup[lang]}
      className={`inline-flex items-center p-0.5 rounded-lg border border-[#334155] bg-[#0F172A] ${className}`}
    >
      {(['id', 'en'] as const).map((code) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={isActive}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              isActive ? 'bg-[#10B981] text-[#0F172A]' : 'text-slate-300 hover:text-[#F8FAFC]'
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
};

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuditModal }) => {
  const { lang } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    lang === 'en'
      ? 'Hello LACONIQ team, I am interested in consulting about a dedicated tech team subscription for our business.'
      : 'Halo Tim LACONIQ, saya tertarik konsultasi mengenai sewa tim IT berlangganan untuk bisnis kami.'
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0F172A]/90 backdrop-blur-md border-b border-[#334155]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          aria-label={COPY.brandHome[lang]}
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10B981] rounded-md shrink-0"
        >
          <LaconiqLogo variant="full" size={36} />
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label={COPY.mainNav[lang]}
          className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#F8FAFC] transition-colors duration-150 py-1 border-b border-transparent hover:border-[#14B8A6]"
            >
              {link.label[lang]}
            </a>
          ))}
        </nav>

        {/* Zone 3: Action Buttons */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <LangToggle />
          <a
            href={HUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={COPY.hubAria[lang]}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#14B8A6] border border-[#14B8A6]/60 rounded-lg hover:bg-[#14B8A6]/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14B8A6]"
          >
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{COPY.hubCta[lang]}</span>
          </a>
          <button
            type="button"
            onClick={() =>
              onOpenAuditModal(lang === 'en' ? 'Free System Audit via Navbar' : 'Audit Sistem Gratis via Navbar')
            }
            className="whitespace-nowrap shrink-0 px-4 py-2 text-sm font-medium text-[#F8FAFC] border border-[#334155] rounded-lg hover:bg-[#334155]/40 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14B8A6]"
          >
            {COPY.auditCta[lang]}
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{COPY.whatsappCta[lang]}</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? COPY.closeMenu[lang] : COPY.openMenu[lang]}
          className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#334155] text-[#F8FAFC] hover:bg-[#334155]/40 transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0F172A] border-b border-[#334155] px-4 py-4 space-y-3">
          <nav className="flex flex-col space-y-1" aria-label={COPY.mobileNav[lang]}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-slate-200 hover:text-[#F8FAFC] hover:bg-[#334155]/30 rounded-lg transition-colors"
              >
                {link.label[lang]}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#334155]/70 flex flex-wrap items-center gap-2.5">
            <LangToggle />
            <a
              href={HUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={COPY.hubAria[lang]}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#14B8A6] border border-[#14B8A6]/60 rounded-lg hover:bg-[#14B8A6]/10 transition-colors"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{COPY.hubCta[lang]}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuditModal(
                  lang === 'en' ? 'Free System Audit via Mobile Menu' : 'Audit Sistem Gratis via Mobile Menu'
                );
              }}
              className="px-4 py-2.5 text-sm font-medium text-[#F8FAFC] border border-[#334155] rounded-lg hover:bg-[#334155]/40 transition-colors cursor-pointer"
            >
              {COPY.auditCta[lang]}
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{COPY.whatsappCta[lang]}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
