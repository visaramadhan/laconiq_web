import React from 'react';
import { Check, Minus, X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageProvider';
import type { LS } from '../../i18n/types';

interface ComparisonRow {
  aspect: LS;
  freelancer: { text: LS; tone: 'bad' | 'neutral' };
  agency: { text: LS; tone: 'bad' | 'neutral' };
  laconiq: LS;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    aspect: { id: 'Biaya Awal (Upfront)', en: 'Upfront Cost' },
    freelancer: {
      text: {
        id: 'Terjangkau di awal, sering membengkak saat revisi',
        en: 'Affordable at first, often balloons during revisions',
      },
      tone: 'neutral',
    },
    agency: {
      text: {
        id: 'Berat di depan: Rp 10 – 30 Juta sebelum sistem rilis',
        en: 'Heavy upfront: Rp 10 – 30 million before the system ships',
      },
      tone: 'bad',
    },
    laconiq: {
      id: 'Mulai Rp 3 Juta/bulan tanpa modal besar di awal',
      en: 'From Rp 3 million/month with no large upfront capital',
    },
  },
  {
    aspect: { id: 'Risiko Ghosting & Keberlanjutan', en: 'Ghosting Risk & Continuity' },
    freelancer: {
      text: {
        id: 'Rawan menghilang di tengah proyek saat dapat kerja lain',
        en: 'Prone to disappearing mid-project when another gig appears',
      },
      tone: 'bad',
    },
    agency: {
      text: {
        id: 'Aman selama kontrak, namun support pasca-rilis berbayar mahal',
        en: 'Safe during the contract, but post-release support is costly',
      },
      tone: 'neutral',
    },
    laconiq: {
      id: 'Kontrak B2B jelas, tim siap sedia & kode terdokumentasi rapi',
      en: 'Clear B2B contract, an on-standby team & well-documented code',
    },
  },
  {
    aspect: { id: 'Project Manager & Quality Assurance', en: 'Project Manager & Quality Assurance' },
    freelancer: {
      text: {
        id: 'Tidak ada. Pemilik bisnis harus mengawasi & tes sendiri',
        en: 'None. The business owner must supervise & test it themselves',
      },
      tone: 'bad',
    },
    agency: {
      text: {
        id: 'Ada di proyek besar, sering dilewati untuk paket ekonomis',
        en: 'Present on large projects, often skipped for economy packages',
      },
      tone: 'neutral',
    },
    laconiq: {
      id: 'Selalu didampingi Project Management & QA Lite di setiap paket langganan',
      en: 'Always backed by Project Management & QA Lite in every subscription package',
    },
  },
  {
    aspect: { id: 'Fleksibilitas Ubah Fitur', en: 'Flexibility to Change Features' },
    freelancer: {
      text: {
        id: 'Dikenakan biaya tambahan per perubahan alur',
        en: 'Extra charge for every change in workflow',
      },
      tone: 'neutral',
    },
    agency: {
      text: {
        id: 'Kaku. Mengubah fitur butuh adendum kontrak & biaya baru',
        en: 'Rigid. Changing features needs a contract addendum & new cost',
      },
      tone: 'bad',
    },
    laconiq: {
      id: 'Bebas geser prioritas fitur tiap bulan sesuai kondisi bisnis',
      en: 'Freely shift feature priorities monthly to match business conditions',
    },
  },
  {
    aspect: { id: 'Hak Milik Source Code', en: 'Source Code Ownership' },
    freelancer: {
      text: {
        id: 'Sering tidak rapi atau tanpa repositori standar',
        en: 'Often messy or without a standard repository',
      },
      tone: 'bad',
    },
    agency: {
      text: {
        id: 'Terkadang ditahan hingga pelunasan atau ada lisensi tertutup',
        en: 'Sometimes withheld until full payment, or locked behind a license',
      },
      tone: 'neutral',
    },
    laconiq: {
      id: '100% milik klien di repositori perusahaan sejak hari pertama',
      en: '100% owned by the client in the company repository from day one',
    },
  },
];

const COPY: Record<string, LS> = {
  kicker: { id: 'Masalah & Solusi', en: 'Problem & Solution' },
  title: {
    id: 'Mengapa Bisnis Berkembang Beralih dari Freelancer & Agensi Kaku?',
    en: 'Why Are Growing Businesses Moving Away from Freelancers & Rigid Agencies?',
  },
  subtitle: {
    id: 'Membangun sistem internal tidak seharusnya mempertaruhkan modal besar di awal atau stres menghadapi developer yang sulit dihubungi.',
    en: 'Building an internal system should not risk large upfront capital or mean stressing over hard-to-reach developers.',
  },
  optionLabel1: { id: 'Opsi Tradisional 01', en: 'Traditional Option 01' },
  columnFreelancer: { id: 'Freelancer Lepas', en: 'Loose Freelancer' },
  freelancerDesc: {
    id: 'Terlihat hemat di permukaan, tetapi berisiko tinggi pada kualitas kode dan jadwal.',
    en: 'Looks cheap on the surface, but carries high risk to code quality and schedule.',
  },
  optionLabel2: { id: 'Opsi Tradisional 02', en: 'Traditional Option 02' },
  columnAgency: { id: 'Software House Konvensional', en: 'Conventional Software House' },
  agencyDesc: {
    id: 'Proses rapi, tetapi menuntut komitmen dana besar di muka dan sulit menyesuaikan perubahan pasar.',
    en: 'A tidy process, but it demands a large upfront commitment and struggles to adapt to market changes.',
  },
  modelLabel: { id: 'Model Fractional Tech Team', en: 'Fractional Tech Team Model' },
  columnLaconiq: { id: 'LACONIQ Dedicated Team', en: 'LACONIQ Dedicated Team' },
  laconiqDesc: {
    id: 'Standar agensi profesional dengan biaya berlangganan ringan dan kendali penuh di tangan Anda.',
    en: 'Professional agency standards with a light subscription cost and full control in your hands.',
  },
};

export const ProblemSolutionSection: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="masalah-solusi" className="py-20 lg:py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-semibold text-[#14B8A6] mb-2">{COPY.kicker[lang]}</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            {COPY.title[lang]}
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">{COPY.subtitle[lang]}</p>
        </div>

        {/* 3-Column Comparison Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Column 1: Freelancer Lepas */}
          <div className="rounded-xl bg-[#334155]/25 border border-[#334155] p-6 sm:p-7 flex flex-col">
            <div className="pb-5 border-b border-[#334155]">
              <p className="text-xs font-medium text-slate-400">{COPY.optionLabel1[lang]}</p>
              <h3 className="text-xl font-bold text-[#F8FAFC] mt-1">
                {COPY.columnFreelancer[lang]}
              </h3>
              <p className="text-sm text-slate-300 mt-2">{COPY.freelancerDesc[lang]}</p>
            </div>
            <ul className="mt-6 space-y-5 flex-1">
              {COMPARISON_ROWS.map((row) => (
                <li key={row.aspect.id} className="space-y-1">
                  <p className="text-xs font-medium text-slate-400">{row.aspect[lang]}</p>
                  <div className="flex items-start gap-2.5 text-sm text-slate-300">
                    {row.freelancer.tone === 'bad' ? (
                      <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{row.freelancer.text[lang]}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Software House Konvensional */}
          <div className="rounded-xl bg-[#334155]/25 border border-[#334155] p-6 sm:p-7 flex flex-col">
            <div className="pb-5 border-b border-[#334155]">
              <p className="text-xs font-medium text-slate-400">{COPY.optionLabel2[lang]}</p>
              <h3 className="text-xl font-bold text-[#F8FAFC] mt-1">{COPY.columnAgency[lang]}</h3>
              <p className="text-sm text-slate-300 mt-2">{COPY.agencyDesc[lang]}</p>
            </div>
            <ul className="mt-6 space-y-5 flex-1">
              {COMPARISON_ROWS.map((row) => (
                <li key={row.aspect.id} className="space-y-1">
                  <p className="text-xs font-medium text-slate-400">{row.aspect[lang]}</p>
                  <div className="flex items-start gap-2.5 text-sm text-slate-300">
                    {row.agency.tone === 'bad' ? (
                      <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{row.agency.text[lang]}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: LACONIQ Dedicated Team */}
          <div className="rounded-xl bg-[#334155]/45 border border-[#10B981] p-6 sm:p-7 flex flex-col">
            <div className="pb-5 border-b border-[#334155]">
              <p className="text-xs font-semibold text-[#10B981]">{COPY.modelLabel[lang]}</p>
              <h3 className="text-xl font-bold text-[#F8FAFC] mt-1">{COPY.columnLaconiq[lang]}</h3>
              <p className="text-sm text-slate-200 mt-2">{COPY.laconiqDesc[lang]}</p>
            </div>
            <ul className="mt-6 space-y-5 flex-1">
              {COMPARISON_ROWS.map((row) => (
                <li key={row.aspect.id} className="space-y-1">
                  <p className="text-xs font-medium text-[#14B8A6]">{row.aspect[lang]}</p>
                  <div className="flex items-start gap-2.5 text-sm font-medium text-[#F8FAFC]">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{row.laconiq[lang]}</span>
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
