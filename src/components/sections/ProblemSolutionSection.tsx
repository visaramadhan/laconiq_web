import React from 'react';
import { Check, Minus, X } from 'lucide-react';

interface ComparisonRow {
  aspect: string;
  freelancer: { text: string; tone: 'bad' | 'neutral' };
  agency: { text: string; tone: 'bad' | 'neutral' };
  laconiq: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    aspect: 'Biaya Awal (Upfront)',
    freelancer: { text: 'Terjangkau di awal, sering membengkak saat revisi', tone: 'neutral' },
    agency: { text: 'Berat di depan: Rp 10 – 30 Juta sebelum sistem rilis', tone: 'bad' },
    laconiq: 'Mulai Rp 3 Juta/bulan tanpa modal besar di awal',
  },
  {
    aspect: 'Risiko Ghosting & Keberlanjutan',
    freelancer: { text: 'Rawan menghilang di tengah proyek saat dapat kerja lain', tone: 'bad' },
    agency: { text: 'Aman selama kontrak, namun support pasca-rilis berbayar mahal', tone: 'neutral' },
    laconiq: 'Kontrak B2B jelas, tim siap sedia & kode terdokumentasi rapi',
  },
  {
    aspect: 'Project Manager & Quality Assurance',
    freelancer: { text: 'Tidak ada. Pemilik bisnis harus mengawasi & tes sendiri', tone: 'bad' },
    agency: { text: 'Ada di proyek besar, sering dilewati untuk paket ekonomis', tone: 'neutral' },
    laconiq: 'Selalu didampingi Project Management & QA Lite di setiap paket langganan',
  },
  {
    aspect: 'Fleksibilitas Ubah Fitur',
    freelancer: { text: 'Dikenakan biaya tambahan per perubahan alur', tone: 'neutral' },
    agency: { text: 'Kaku. Mengubah fitur butuh adendum kontrak & biaya baru', tone: 'bad' },
    laconiq: 'Bebas geser prioritas fitur tiap bulan sesuai kondisi bisnis',
  },
  {
    aspect: 'Hak Milik Source Code',
    freelancer: { text: 'Sering tidak rapi atau tanpa repositori standar', tone: 'bad' },
    agency: { text: 'Terkadang ditahan hingga pelunasan atau ada lisensi tertutup', tone: 'neutral' },
    laconiq: '100% milik klien di repositori perusahaan sejak hari pertama',
  },
];

export const ProblemSolutionSection: React.FC = () => {
  return (
    <section id="masalah-solusi" className="py-20 lg:py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-semibold text-[#14B8A6] mb-2">
            Masalah &amp; Solusi
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Mengapa Bisnis Berkembang Beralih dari Freelancer &amp; Agensi Kaku?
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Membangun sistem internal tidak seharusnya mempertaruhkan modal besar di awal atau
            stres menghadapi developer yang sulit dihubungi.
          </p>
        </div>

        {/* 3-Column Comparison Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Column 1: Freelancer Lepas */}
          <div className="rounded-xl bg-[#334155]/25 border border-[#334155] p-6 sm:p-7 flex flex-col">
            <div className="pb-5 border-b border-[#334155]">
              <p className="text-xs font-medium text-slate-400">Opsi Tradisional 01</p>
              <h3 className="text-xl font-bold text-[#F8FAFC] mt-1">Freelancer Lepas</h3>
              <p className="text-sm text-slate-300 mt-2">
                Terlihat hemat di permukaan, tetapi berisiko tinggi pada kualitas kode dan jadwal.
              </p>
            </div>
            <ul className="mt-6 space-y-5 flex-1">
              {COMPARISON_ROWS.map((row) => (
                <li key={row.aspect} className="space-y-1">
                  <p className="text-xs font-medium text-slate-400">{row.aspect}</p>
                  <div className="flex items-start gap-2.5 text-sm text-slate-300">
                    {row.freelancer.tone === 'bad' ? (
                      <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{row.freelancer.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Software House Konvensional */}
          <div className="rounded-xl bg-[#334155]/25 border border-[#334155] p-6 sm:p-7 flex flex-col">
            <div className="pb-5 border-b border-[#334155]">
              <p className="text-xs font-medium text-slate-400">Opsi Tradisional 02</p>
              <h3 className="text-xl font-bold text-[#F8FAFC] mt-1">
                Software House Konvensional
              </h3>
              <p className="text-sm text-slate-300 mt-2">
                Proses rapi, tetapi menuntut komitmen dana besar di muka dan sulit menyesuaikan
                perubahan pasar.
              </p>
            </div>
            <ul className="mt-6 space-y-5 flex-1">
              {COMPARISON_ROWS.map((row) => (
                <li key={row.aspect} className="space-y-1">
                  <p className="text-xs font-medium text-slate-400">{row.aspect}</p>
                  <div className="flex items-start gap-2.5 text-sm text-slate-300">
                    {row.agency.tone === 'bad' ? (
                      <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{row.agency.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: LACONIQ Dedicated Team */}
          <div className="rounded-xl bg-[#334155]/45 border border-[#10B981] p-6 sm:p-7 flex flex-col">
            <div className="pb-5 border-b border-[#334155]">
              <p className="text-xs font-semibold text-[#10B981]">Model Fractional Tech Team</p>
              <h3 className="text-xl font-bold text-[#F8FAFC] mt-1">
                LACONIQ Dedicated Team
              </h3>
              <p className="text-sm text-slate-200 mt-2">
                Standar agensi profesional dengan biaya berlangganan ringan dan kendali penuh di
                tangan Anda.
              </p>
            </div>
            <ul className="mt-6 space-y-5 flex-1">
              {COMPARISON_ROWS.map((row) => (
                <li key={row.aspect} className="space-y-1">
                  <p className="text-xs font-medium text-[#14B8A6]">{row.aspect}</p>
                  <div className="flex items-start gap-2.5 text-sm font-medium text-[#F8FAFC]">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{row.laconiq}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
