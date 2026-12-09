import React, { useState } from 'react';
import { Menu, MessageSquare, X } from 'lucide-react';
import { LaconiqLogo } from '../LaconiqLogo';
import { buildWhatsAppUrl } from '../../data/laconiqData';

interface NavbarProps {
  onOpenAuditModal: (contextNote?: string) => void;
}

const NAV_LINKS = [
  { href: '#masalah-solusi', label: 'Masalah & Solusi' },
  { href: '#cara-kerja', label: 'Cara Kerja' },
  { href: '#simulasi', label: 'Simulasi Fitur' },
  { href: '#harga', label: 'Paket Harga' },
  { href: '#faq', label: 'FAQ' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuditModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    'Halo Tim LACONIQ, saya tertarik konsultasi mengenai sewa tim IT berlangganan untuk bisnis kami.'
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0F172A]/90 backdrop-blur-md border-b border-[#334155]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          aria-label="LACONIQ Beranda"
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10B981] rounded-md shrink-0"
        >
          <LaconiqLogo variant="full" size={36} />
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden xl:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#F8FAFC] transition-colors duration-150 py-1 border-b border-transparent hover:border-[#14B8A6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Action Buttons */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAuditModal('Audit Sistem Gratis via Navbar')}
            className="whitespace-nowrap shrink-0 px-4 py-2 text-sm font-medium text-[#F8FAFC] border border-[#334155] rounded-lg hover:bg-[#334155]/40 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14B8A6]"
          >
            Audit Sistem Gratis
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Konsultasi via WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#334155] text-[#F8FAFC] hover:bg-[#334155]/40 transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0F172A] border-b border-[#334155] px-4 py-4 space-y-3">
          <nav className="flex flex-col space-y-1" aria-label="Navigasi Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-slate-200 hover:text-[#F8FAFC] hover:bg-[#334155]/30 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#334155]/70 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuditModal('Audit Sistem Gratis via Mobile Menu');
              }}
              className="w-full sm:w-auto px-4 py-2.5 text-sm font-medium text-[#F8FAFC] border border-[#334155] rounded-lg hover:bg-[#334155]/40 transition-colors cursor-pointer"
            >
              Audit Sistem Gratis
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Konsultasi via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
