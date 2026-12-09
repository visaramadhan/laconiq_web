import React from 'react';
import { Mail, MessageSquare } from 'lucide-react';
import { LaconiqLogo } from '../LaconiqLogo';
import { buildWhatsAppUrl } from '../../data/laconiqData';

interface FooterProps {
  onOpenAuditModal: (contextNote?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAuditModal }) => {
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
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Software House berlangganan dengan model Fractional Dedicated Tech Team untuk UMKM naik
              kelas dan perusahaan skala menengah di Indonesia.
            </p>
          </div>

          {/* Column 2: Navigasi */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Navigasi</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#masalah-solusi" className="hover:text-[#F8FAFC] transition-colors">
                  Masalah &amp; Solusi
                </a>
              </li>
              <li>
                <a href="#cara-kerja" className="hover:text-[#F8FAFC] transition-colors">
                  Cara Kerja
                </a>
              </li>
              <li>
                <a href="#simulasi" className="hover:text-[#F8FAFC] transition-colors">
                  Simulasi Fitur
                </a>
              </li>
              <li>
                <a href="#harga" className="hover:text-[#F8FAFC] transition-colors">
                  Paket Harga
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#F8FAFC] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Kontak & Layanan */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Hubungi Tim LACONIQ</h3>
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
                  href={buildWhatsAppUrl(
                    'Halo Tim LACONIQ, saya ingin berdiskusi tentang kebutuhan sistem bisnis kami.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F8FAFC] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                  <span>Konsultasi via WhatsApp</span>
                </a>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenAuditModal('Audit Sistem Gratis via Footer')}
                  className="text-sm font-semibold text-[#10B981] hover:text-[#14B8A6] transition-colors cursor-pointer"
                >
                  Jadwalkan Free Tech Audit 30 Menit →
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#334155]/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} LACONIQ. Seluruh hak cipta dilindungi.</p>
          <p>Fractional Dedicated Tech Team · Custom System Development</p>
        </div>
      </div>
    </footer>
  );
};
