import { useEffect, useState } from 'react';
import { AuditModal } from './components/AuditModal';
import { SectionDivider } from './components/SectionDivider';
import { ClientsSection } from './components/sections/ClientsSection';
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
import { TeamPlan, formatPlanPrice } from './data/laconiqData';
import { useHashRoute } from './hooks/useHashRoute';
import { useLanguage } from './i18n/LanguageProvider';
import { AcademyPage } from './pages/AcademyPage';
import { DigitalMarketingPage } from './pages/DigitalMarketingPage';
import { PortfolioPage } from './pages/PortfolioPage';

const PORTFOLIO_ROUTE = '/portofolio';
const ACADEMY_ROUTE = '/academy';
const DIGITAL_MARKETING_ROUTE = '/digital-marketing';

export default function App() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [auditContextNote, setAuditContextNote] = useState('');
  const { lang } = useLanguage();
  const route = useHashRoute();
  const isPortfolioPage = route === PORTFOLIO_ROUTE;
  const isAcademyPage = route === ACADEMY_ROUTE;
  const isDigitalMarketingPage = route === DIGITAL_MARKETING_ROUTE;
  const isSubPage = isPortfolioPage || isAcademyPage || isDigitalMarketingPage;

  useEffect(() => {
    if (isPortfolioPage) {
      document.title =
        lang === 'en' ? 'Portfolio — LACONIQ | Build. Grow. Impact.' : 'Portofolio — LACONIQ | Build. Grow. Impact.';
      return;
    }
    if (isAcademyPage) {
      document.title =
        lang === 'en'
          ? 'Academy — LACONIQ | Smart Catalog & Real-Case IT Bootcamp'
          : 'Academy — LACONIQ | Bootcamp Katalog & Real-Case IT';
      return;
    }
    if (isDigitalMarketingPage) {
      document.title =
        lang === 'en'
          ? 'Digital Marketing — LACONIQ | Paid Ads, Social & Performance Growth'
          : 'Digital Marketing — LACONIQ | Paid Ads, Sosmed & Performance Growth';
      return;
    }
    document.title =
      lang === 'en'
        ? 'LACONIQ — Dedicated Tech Team Subscription from $2,000/Month | Build. Grow. Impact.'
        : 'LACONIQ — Tim IT Berlangganan Mulai Rp 3 Juta/Bulan | Build. Grow. Impact.';
  }, [lang, isPortfolioPage, isAcademyPage, isDigitalMarketingPage]);

  // Saat berpindah halaman: gulir ke atas untuk halaman sub (portofolio/academy/digital-marketing),
  // atau ke anchor section terkait saat kembali ke beranda (mis. #harga).
  useEffect(() => {
    if (isSubPage) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash || hash.startsWith('/')) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [isSubPage]);

  const handleOpenAuditModal = (contextNote = '') => {
    setAuditContextNote(contextNote);
    setAuditModalOpen(true);
  };

  const handleSelectPlan = (plan: TeamPlan) => {
    const price = formatPlanPrice(plan.priceMonthly, plan.currency);
    const note =
      lang === 'en'
        ? `Interested in the ${plan.name} package (${plan.levelTag} · ${plan.hoursLabel} · ${
            plan.startFrom ? 'From ' : ''
          }${price}/month)`
        : `Tertarik Paket ${plan.name} (${plan.levelTag} · ${plan.hoursLabel} · ${
            plan.startFrom ? 'Mulai ' : ''
          }${price}/bln)`;
    handleOpenAuditModal(note);
  };

  const handleOpenCustomProject = () => {
    handleOpenAuditModal(
      'Diskusi Layanan Custom Project (One-Time) sesuai kebutuhan spesifik perusahaan'
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0F172A] text-[#F8FAFC]">
      <Navbar />

      {isPortfolioPage ? (
        <PortfolioPage onOpenAuditModal={handleOpenAuditModal} />
      ) : isAcademyPage ? (
        <AcademyPage />
      ) : isDigitalMarketingPage ? (
        <DigitalMarketingPage />
      ) : (
        <main className="flex-1">
          <HeroSection />
          <ClientsSection variant="strip" />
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
      )}

      <Footer onOpenAuditModal={handleOpenAuditModal} />

      <AuditModal
        isOpen={auditModalOpen}
        initialNote={auditContextNote}
        onClose={() => setAuditModalOpen(false)}
      />
    </div>
  );
}
