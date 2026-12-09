import React from 'react';
import { Bug, Code, RefreshCw, Users } from 'lucide-react';

const SLA_CARDS = [
  {
    id: 'ownership',
    title: '100% Hak Milik Source Code',
    description:
      'Seluruh repositori kode, struktur database, dokumentasi API, hingga akun server terdaftar penuh atas nama perusahaan Anda sejak hari pertama. Tidak ada kode terkunci atau biaya tebusan saat kontrak berakhir.',
    detail: 'Serah terima repositori Git & panduan deployment lengkap',
    icon: Code,
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'pm-qa',
    title: 'Dedicated PM & QA',
    description:
      'Anda tidak perlu berbicara langsung dengan bahasa teknis ke programmer. Project Manager mengawal jadwal sprint, sementara QA menguji setiap fitur sebelum masuk ke operasional bisnis.',
    detail: 'Koordinasi satu pintu & laporan sprint mingguan',
    icon: Users,
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'rollover',
    title: 'Roll-Over Sisa Jam Kerja',
    description:
      'Kuota jam tidak langsung hangus ketika operasional sedang landai. Hingga 25% sisa jam kerja bulanan otomatis diakumulasikan ke bulan berikutnya selama langganan aktif.',
    detail: 'Akumulasi hingga 25% kuota per bulan',
    icon: RefreshCw,
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'bug-warranty',
    title: 'Garansi Perbaikan Bug',
    description:
      'Setiap modul yang sudah berstatus QA Passed dan dirilis ke produksi dilindungi garansi perbaikan bug fungsional. Error yang berasal dari logika kode kami ditangani tanpa memotong kuota fitur baru.',
    detail: 'SLA respons prioritas untuk kendala produksi',
    icon: Bug,
    spanClass: 'lg:col-span-7',
  },
];

export const TrustSlaSection: React.FC = () => {
  return (
    <section id="jaminan" className="py-20 lg:py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-semibold text-[#14B8A6] mb-2">
            Jaminan &amp; SLA Kerja
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Standar Perlindungan Klien Tanpa Area Abu-Abu
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Setiap kerja sama dilindungi perjanjian layanan (SLA) yang jelas untuk menjaga aset
            digital dan kelancaran operasional bisnis Anda.
          </p>
        </div>

        {/* Asymmetric 12-col Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {SLA_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className={`${card.spanClass} rounded-xl bg-[#334155]/30 border border-[#334155] p-6 sm:p-8 flex flex-col justify-between hover:border-[#14B8A6]/60 transition-colors`}
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-[#0F172A] border border-[#334155] flex items-center justify-center text-[#14B8A6] mb-5">
                    <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[#F8FAFC] mb-3">{card.title}</h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#334155]/80 text-xs font-medium text-[#14B8A6]">
                  {card.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
