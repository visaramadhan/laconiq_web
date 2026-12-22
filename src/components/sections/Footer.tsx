import React from 'react';
import { Building2, ExternalLink, Instagram, Mail, MapPin, MessageSquare } from 'lucide-react';
import { LaconiqLogo } from '../LaconiqLogo';
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  HUB_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LEGAL_ADDRESS,
  LEGAL_ENTITY,
  WHATSAPP_DISPLAY,
} from '../../data/laconiqData';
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
  { href: '#/digital-marketing', label: { id: 'Digital Marketing', en: 'Digital Marketing' } },
  { href: '#/academy', label: { id: 'Academy', en: 'Academy' } },
  { href: '#faq', label: { id: 'FAQ', en: 'FAQ' } },
];

const COPY: Record<string, LS> = {
  tagline: { id: 'Software House berlangganan dengan model Fractional Dedicated Tech Team untuk UMKM naik kelas dan perusahaan skala menengah di Indonesia.', en: 'A subscription software house with a Fractional Dedicated Tech Team model for growing SMBs and mid-size companies.' },
  navTitle: { id: 'Navigasi', en: 'Navigation' },
  contactTitle: { id: 'Hubungi Tim LACONIQ', en: 'Contact the LACONIQ Team' },
  whatsappLabel: { id: 'Konsultasi via WhatsApp', en: 'Consult via WhatsApp' },
  hubLabel: { id: 'Buka LACONIQ Hub', en: 'Open LACONIQ Hub' },
  auditCta: { id: 'Jadwalkan Free Tech Audit 30 Menit →', en: 'Schedule a Free 30-Minute Tech Audit →' },
  rights: { id: 'Seluruh hak cipta dilindungi.', en: 'All rights reserved.' },
  serviceLine: { id: 'Fractional Dedicated Tech Team · Custom System Development', en: 'Fractional Dedicated Tech Team · Custom System Development' },
  footerAuditNote: { id: 'Audit Sistem Gratis via Footer', en: 'Free System Audit via Footer' },
  legalBrand: {
    id: 'LACONIQ — Brand Digital & Software Engineering oleh',
    en: 'LACONIQ — A Digital & Software Engineering Brand by',
  },
  legalEntity: { id: LEGAL_ENTITY, en: LEGAL_ENTITY },
  registeredAddress: { id: 'Alamat Terdaftar:', en: 'Registered Address:' },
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
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 hover:text-[#F8FAFC] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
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
                  <span className="inline-flex flex-col">
                    <span>{COPY.whatsappLabel[lang]}</span>
                    <span className="text-xs text-slate-400">{WHATSAPP_DISPLAY}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F8FAFC] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                  <span>@{INSTAGRAM_HANDLE}</span>
                </a>
              </li>
              <li>
                <a
                  href={HUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F8FAFC] transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                  <span>{COPY.hubLabel[lang]}</span>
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

        {/* Legal entity attribution */}
        <div className="mt-10 pt-8 border-t border-[#334155]/70 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#334155]/40 border border-[#334155] flex items-center justify-center text-[#14B8A6] shrink-0">
              <Building2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {COPY.legalBrand[lang]}{' '}
              <span className="font-semibold text-[#F8FAFC]">{COPY.legalEntity[lang]}</span>
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#334155]/40 border border-[#334155] flex items-center justify-center text-[#14B8A6] shrink-0">
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              <span className="font-medium text-[#F8FAFC]">{COPY.registeredAddress[lang]}</span> {LEGAL_ADDRESS}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#334155]/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} LACONIQ. {COPY.rights[lang]}
          </p>
          <p>{COPY.serviceLine[lang]}</p>
        </div>
      </div>
    </footer>
  );
};
