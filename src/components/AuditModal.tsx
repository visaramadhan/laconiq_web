import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageSquare, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/laconiqData';

interface AuditModalProps {
  isOpen: boolean;
  initialNote?: string;
  onClose: () => void;
}

export const AuditModal: React.FC<AuditModalProps> = ({
  isOpen,
  initialNote = '',
  onClose,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [notes, setNotes] = useState(initialNote);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setNotes(initialNote);
    setSubmitted(false);
    setError('');
  }, [initialNote, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedWa = whatsapp.replace(/[\s-]/g, '');

    if (name.trim().length < 2) {
      setError('Mohon masukkan nama lengkap Anda.');
      return;
    }
    if (!/^(?:\+?62|0)[0-9]{8,13}$/.test(cleanedWa)) {
      setError('Format nomor WhatsApp tidak valid (contoh: 081234567890).');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Halo Tim LACONIQ, saya ${name || 'calon klien'}${
      company ? ` dari ${company}` : ''
    }.\nNomor WA: ${whatsapp || '-'}\nKebutuhan: ${
      notes || 'Konsultasi Free Tech & System Audit 30 Menit'
    }`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/80 backdrop-blur-sm"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#0F172A] border border-[#334155] p-6 sm:p-8 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup formulir"
          className="absolute top-4 right-4 w-9 h-9 rounded-lg border border-[#334155] flex items-center justify-center text-slate-300 hover:text-[#F8FAFC] hover:bg-[#334155]/40 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <>
            <div className="pr-8">
              <p className="text-xs font-semibold text-[#14B8A6]">
                Free Tech &amp; System Audit · 30 Menit
              </p>
              <h3
                id="audit-modal-title"
                className="text-2xl font-bold text-[#F8FAFC] mt-1"
              >
                Jadwalkan Diskusi Sistem Bersama PM
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Isi detail singkat di bawah ini agar Project Manager kami dapat menyiapkan estimasi
                jam kerja yang akurat sebelum sesi dimulai.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="audit-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  id="audit-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#334155]/30 border border-[#334155] text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:border-[#10B981]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="audit-company" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Nama Bisnis / Perusahaan
                  </label>
                  <input
                    id="audit-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Contoh: CV Maju Jaya"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#334155]/30 border border-[#334155] text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:border-[#10B981]"
                  />
                </div>
                <div>
                  <label htmlFor="audit-wa" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Nomor WhatsApp *
                  </label>
                  <input
                    id="audit-wa"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="081234567890"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#334155]/30 border border-[#334155] text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:border-[#10B981]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="audit-notes" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Sistem / Fitur yang Ingin Dibangun
                </label>
                <textarea
                  id="audit-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ceritakan singkat alur bisnis atau kendala sistem saat ini..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#334155]/30 border border-[#334155] text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:border-[#10B981]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 whitespace-nowrap px-5 py-3 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors cursor-pointer"
                >
                  Kirim Permintaan Audit
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="whitespace-nowrap px-5 py-3 text-sm font-medium text-slate-300 border border-[#334155] hover:bg-[#334155]/40 rounded-lg transition-colors cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-4 space-y-5">
            <div className="w-12 h-12 rounded-xl bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-[#F8FAFC]">
                Permintaan Audit Diterima, {name}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Project Manager kami akan menghubungi nomor{' '}
                <span className="font-mono text-[#F8FAFC]">{whatsapp}</span> dalam 1x24 jam kerja
                untuk menyepakati jadwal sesi 30 menit. Ingin respons lebih cepat? Langsung terhubung
                via WhatsApp sekarang.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 whitespace-nowrap inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#14B8A6] rounded-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Lanjut ke WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="whitespace-nowrap px-5 py-3 text-sm font-medium text-[#F8FAFC] border border-[#334155] hover:bg-[#334155]/40 rounded-lg transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
