import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageSquare, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/laconiqData';
import { useLanguage } from '../i18n/LanguageProvider';
import type { LS } from '../i18n/types';

interface AuditModalProps {
  isOpen: boolean;
  initialNote?: string;
  onClose: () => void;
}

const COPY: Record<string, LS> = {
  closeAria: { id: 'Tutup formulir', en: 'Close form' },
  kicker: { id: 'Free Tech & System Audit · 30 Menit', en: 'Free Tech & System Audit · 30 Minutes' },
  title: { id: 'Jadwalkan Diskusi Sistem Bersama PM', en: 'Schedule a System Discussion With Our PM' },
  subtitle: {
    id: 'Isi detail singkat di bawah ini agar Project Manager kami dapat menyiapkan estimasi jam kerja yang akurat sebelum sesi dimulai.',
    en: 'Fill in the brief details below so our Project Manager can prepare an accurate work-hour estimate before the session begins.',
  },
  nameLabel: { id: 'Nama Lengkap *', en: 'Full Name *' },
  namePlaceholder: { id: 'Contoh: Budi Santoso', en: 'e.g. John Doe' },
  companyLabel: { id: 'Nama Bisnis / Perusahaan', en: 'Business / Company Name' },
  companyPlaceholder: { id: 'Contoh: CV Maju Jaya', en: 'e.g. Acme Corp' },
  waLabel: { id: 'Nomor WhatsApp *', en: 'WhatsApp Number *' },
  notesLabel: { id: 'Sistem / Fitur yang Ingin Dibangun', en: 'System / Features You Want to Build' },
  notesPlaceholder: {
    id: 'Ceritakan singkat alur bisnis atau kendala sistem saat ini...',
    en: 'Briefly describe your business flow or current system challenges...',
  },
  errName: { id: 'Mohon masukkan nama lengkap Anda.', en: 'Please enter your full name.' },
  errWa: {
    id: 'Format nomor WhatsApp tidak valid (contoh: 081234567890).',
    en: 'Invalid WhatsApp number format (e.g. 081234567890).',
  },
  submit: { id: 'Kirim Permintaan Audit', en: 'Send Audit Request' },
  cancel: { id: 'Batal', en: 'Cancel' },
  successTitle: { id: 'Permintaan Audit Diterima,', en: 'Audit Request Received,' },
  successBodyPrefix: { id: 'Project Manager kami akan menghubungi nomor', en: 'Our Project Manager will contact the number' },
  successBodySuffix: {
    id: 'dalam 1x24 jam kerja untuk menyepakati jadwal sesi 30 menit. Ingin respons lebih cepat? Langsung terhubung via WhatsApp sekarang.',
    en: 'within 1x24 business hours to agree on a 30-minute session. Want a faster response? Connect directly via WhatsApp now.',
  },
  goWhatsapp: { id: 'Lanjut ke WhatsApp', en: 'Continue to WhatsApp' },
  close: { id: 'Tutup', en: 'Close' },
  fallbackClient: { id: 'calon klien', en: 'a prospective client' },
  fallbackNeed: {
    id: 'Konsultasi Free Tech & System Audit 30 Menit',
    en: 'Free Tech & System Audit 30-Minute Consultation',
  },
  waGreeting: { id: 'Halo Tim LACONIQ, saya', en: 'Hello LACONIQ team, I am' },
  waFrom: { id: 'dari', en: 'from' },
  waNumberLabel: { id: 'Nomor WA:', en: 'WA Number:' },
  waNeedLabel: { id: 'Kebutuhan:', en: 'Needs:' },
};

export const AuditModal: React.FC<AuditModalProps> = ({
  isOpen,
  initialNote = '',
  onClose,
}) => {
  const { lang } = useLanguage();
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
      setError(COPY.errName[lang]);
      return;
    }
    if (!/^(?:\+?62|0)[0-9]{8,13}$/.test(cleanedWa)) {
      setError(COPY.errWa[lang]);
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    `${COPY.waGreeting[lang]} ${name || COPY.fallbackClient[lang]}${
      company ? ` ${COPY.waFrom[lang]} ${company}` : ''
    }.\n${COPY.waNumberLabel[lang]} ${whatsapp || '-'}\n${COPY.waNeedLabel[lang]} ${
      notes || COPY.fallbackNeed[lang]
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
          aria-label={COPY.closeAria[lang]}
          className="absolute top-4 right-4 w-9 h-9 rounded-lg border border-[#334155] flex items-center justify-center text-slate-300 hover:text-[#F8FAFC] hover:bg-[#334155]/40 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <>
            <div className="pr-8">
              <p className="text-xs font-semibold text-[#14B8A6]">{COPY.kicker[lang]}</p>
              <h3
                id="audit-modal-title"
                className="text-2xl font-bold text-[#F8FAFC] mt-1"
              >
                {COPY.title[lang]}
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">{COPY.subtitle[lang]}</p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="audit-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                  {COPY.nameLabel[lang]}
                </label>
                <input
                  id="audit-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={COPY.namePlaceholder[lang]}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#334155]/30 border border-[#334155] text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:border-[#10B981]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="audit-company" className="block text-xs font-medium text-slate-300 mb-1.5">
                    {COPY.companyLabel[lang]}
                  </label>
                  <input
                    id="audit-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={COPY.companyPlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#334155]/30 border border-[#334155] text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:border-[#10B981]"
                  />
                </div>
                <div>
                  <label htmlFor="audit-wa" className="block text-xs font-medium text-slate-300 mb-1.5">
                    {COPY.waLabel[lang]}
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
                  {COPY.notesLabel[lang]}
                </label>
                <textarea
                  id="audit-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={COPY.notesPlaceholder[lang]}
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
                  {COPY.submit[lang]}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="whitespace-nowrap px-5 py-3 text-sm font-medium text-slate-300 border border-[#334155] hover:bg-[#334155]/40 rounded-lg transition-colors cursor-pointer"
                >
                  {COPY.cancel[lang]}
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
                {COPY.successTitle[lang]} {name}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {COPY.successBodyPrefix[lang]}{' '}
                <span className="font-mono text-[#F8FAFC]">{whatsapp}</span>{' '}
                {COPY.successBodySuffix[lang]}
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
                <span>{COPY.goWhatsapp[lang]}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="whitespace-nowrap px-5 py-3 text-sm font-medium text-[#F8FAFC] border border-[#334155] hover:bg-[#334155]/40 rounded-lg transition-colors cursor-pointer"
              >
                {COPY.close[lang]}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
