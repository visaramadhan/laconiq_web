import React from 'react';
import { Mail, MessageSquare } from 'lucide-react';
import { LaconiqLogo } from '../LaconiqLogo';
import { buildWhatsAppUrl } from '../../data/laconiqData';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

interface FooterProps {
  onOpenAuditModal: (contextNote?: string) => void;
}

const FOOTER_LINKS: { href: string; label: LS }[] = [
  { href: '#masalah-solusi', label: { id: 'Masalah & Solusi', en: 'Problem & Solution' } },
  { href: '#cara-kerja', label: { id: 'Cara Kerja', en: 'How It Works' } },
  { href: '#simulasi', label: { id: 'Simulasi Fitur', en: 'Feature Estimator' } },
  { href: '#harga', label: { id: 'Paket Harga', en: 'Pricing' } },
  { href: '#/portofolio', label: { id: 'Portofolio', en: 'Portfolio' } },
  { href: '#faq', label: { id: 'FAQ', en: 'FAQ' } },
];

const COPY: Record<string, LS> = {
  tagline: { id: 'Software House berlangganan dengan model Fractional Dedicated Tech Team untuk UMKM naik kelas dan perusahaan skala menengah di Indonesia.', en: 'A subscription software house with a Fractional Dedicated Tech Team model for growing SMBs and mid-size companies.' },
  navTitle: { id: 'Navigasi', en: 'Navigation' },
  contactTitle: { id: 'Hubungi Tim LACONIQ', en: 'Contact the LACONIQ Team' },
  whatsappLabel: { id: 'Konsultasi via WhatsApp', en: 'Consult via WhatsApp' },
  auditCta: { id: 'Jadwalkan Free Tech Audit 30 Menit →', en: 'Schedule a Free 30-Minute Tech Audit →' },
  rights: { id: 'Seluruh hak cipta dilindungi.', en: 'All rights reserved.' },
  serviceLine: { id: 'Fractional Dedicated Tech Team · Custom System Development', en: 'Fractional Dedicated Tech Team · Custom System Development' },
  footerAuditNote: { id: 'Audit Sistem Gratis via Footer', en: 'Free System Audit via Footer' },
  waMessage: {
    id: 'Halo Tim LACONIQ, saya ingin berdiskusi tentang kebutuhan sistem bisnis kami.',
    en: 'Hello LACONIQ team, I would like to discuss our business system needs.',
  },
};

export const Footer: React.FC<FooterProps> = ({ onOpenAuditModal }) => {
  const { lang } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] border-t border-[#334155]/70 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Logo Full & Tagline */}
          <div className="lg:col-span-5 space-y-4">
            <LaconiqLogo variant="full" size={36} />
            <p className="text-sm font-semibold tracking-wide text-[#14B8A6]">
              Build. Grow. Impact.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">{COPY.tagline[lang]}</p>
          </div>

          {/* Column 2: Navigasi */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">{COPY.navTitle[lang]}</h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#F8FAFC] transition-colors">
                    {link.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Kontak & Layanan */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">{COPY.contactTitle[lang]}</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:laconiq.id@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-[#F8FAFC] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                  <span>laconiq.id@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(COPY.waMessage[lang])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F8FAFC] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                  <span>{COPY.whatsappLabel[lang]}</span>
                </a>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenAuditModal(COPY.footerAuditNote[lang])}
                  className="text-sm font-semibold text-[#10B981] hover:text-[#14B8A6] transition-colors cursor-pointer"
                >
                  {COPY.auditCta[lang]}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#334155]/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} LACONIQ. {COPY.rights[lang]}
          </p>
          <p>{COPY.serviceLine[lang]}</p>
        </div>
      </div>
    </footer>
  );
};
