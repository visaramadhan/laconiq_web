import { useState } from 'react';
import { AuditModal } from './components/AuditModal';
import { SectionDivider } from './components/SectionDivider';
import { FaqAndCtaSection } from './components/sections/FaqAndCtaSection';
import { FeatureEstimatorSection } from './components/sections/FeatureEstimatorSection';
import { Footer } from './components/sections/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { Navbar } from './components/sections/Navbar';
import { PricingSection } from './components/sections/PricingSection';
import { ProblemSolutionSection } from './components/sections/ProblemSolutionSection';
import { TrustSlaSection } from './components/sections/TrustSlaSection';
import { PricingTier, formatRupiah } from './data/laconiqData';

export default function App() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [auditContextNote, setAuditContextNote] = useState('');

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
      `Tertarik Paket ${tier.name} (${tier.level} Level${hoursLabel} · ${priceLabel})`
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
