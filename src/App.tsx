import { useEffect, useState } from 'react';
import { AuditModal } from './components/AuditModal';
import { SectionDivider } from './components/SectionDivider';
import { FaqAndCtaSection } from './components/sections/FaqAndCtaSection';
import { FeatureEstimatorSection } from './components/sections/FeatureEstimatorSection';
import { Footer } from './components/sections/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { Navbar } from './components/sections/Navbar';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { PricingSection } from './components/sections/PricingSection';
import { ProblemSolutionSection } from './components/sections/ProblemSolutionSection';
import { TrustSlaSection } from './components/sections/TrustSlaSection';
import { PricingTier, formatRupiah } from './data/laconiqData';
import { useLanguage } from './i18n/LanguageProvider';

export default function App() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [auditContextNote, setAuditContextNote] = useState('');
  const { lang } = useLanguage();

  useEffect(() => {
    if (lang === 'en') {
      document.title =
        'LACONIQ — Dedicated Tech Team Subscription from Rp 3M/Month | Build. Grow. Impact.';
    } else {
      document.title =
        'LACONIQ — Tim IT Berlangganan Mulai Rp 3 Juta/Bulan | Build. Grow. Impact.';
    }
  }, [lang]);

  const handleOpenAuditModal = (contextNote = '') => {
    setAuditContextNote(contextNote);
    setAuditModalOpen(true);
  };

  const handleSelectPlan = (tier: PricingTier) => {
    const priceLabel = tier.startFrom
      ? `Mulai ${formatRupiah(tier.priceMonthly)}/bln`
      : `${formatRupiah(tier.priceMonthly)}/bln`;
    const hoursLabel = tier.hoursPerMonth ? ` · ${tier.hoursPerMonth} Jam/Bln` : '';
    handleOpenAuditModal(
      `Tertarik Paket ${tier.name[lang]} (${tier.level} Level${hoursLabel} · ${priceLabel})`
    );
  };

  const handleOpenCustomProject = () => {
    handleOpenAuditModal(
      'Diskusi Layanan Custom Project (One-Time) sesuai kebutuhan spesifik perusahaan'
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0F172A] text-[#F8FAFC]">
      <Navbar onOpenAuditModal={handleOpenAuditModal} />

      <main className="flex-1">
        <HeroSection />
        <SectionDivider surface="dark" />
        <ProblemSolutionSection />
        <SectionDivider surface="dark" />
        <HowItWorksSection />
        <FeatureEstimatorSection onOpenAuditModal={handleOpenAuditModal} />
        <PricingSection
          onSelectPlan={handleSelectPlan}
          onOpenCustomProject={handleOpenCustomProject}
        />
        <SectionDivider surface="dark" />
        <TrustSlaSection />
        <SectionDivider surface="dark" />
        <PortfolioSection />
        <FaqAndCtaSection onOpenAuditModal={handleOpenAuditModal} />
      </main>

      <Footer onOpenAuditModal={handleOpenAuditModal} />

      <AuditModal
        isOpen={auditModalOpen}
        initialNote={auditContextNote}
        onClose={() => setAuditModalOpen(false)}
      />
    </div>
  );
}
