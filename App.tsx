import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SolutionSection } from './components/SolutionSection';
import { ProductOverviewSection } from './components/ProductOverviewSection';
import { MaintainSection } from './components/MaintainSection';
import { ProductComparisonSection } from './components/ProductComparisonSection';
import { ApiSecuritySection } from './components/ApiSecuritySection';
import { TeamSection } from './components/TeamSection';
import { Footer } from './components/Footer';
import { NAV_LINKS } from './constants';
import { ProcessSection } from './components/ProcessSection';
import { TechCarousel } from './components/TechCarousel';
import { AboutUsPage } from './components/AboutUsPage';
import { FeaturesPage } from './components/FeaturesPage';
import { BlogsPage } from './components/BlogsPage';
import { BlogPostPage } from './components/BlogPostPage';
import { ContactUsPage } from './components/ContactUsPage';
import { CallToActionBanner } from './components/CallToActionBanner';
import { BioPage } from './components/BioPage';
import { ScrollToTopButton } from './components/ScrollToTopButton';

// Page components defined here. Homepage is now the primary content hub.
const HomePage: React.FC<{ onNavClick: (page: string) => void }> = ({ onNavClick }) => (
  <>
    <Hero onNavClick={onNavClick} />
    <SolutionSection />
    <ProductOverviewSection />
    <ProcessSection />
    <MaintainSection />
    <TechCarousel />
    <ProductComparisonSection />
    <ApiSecuritySection />
    <div className="bg-black/20">
      <TeamSection />
    </div>
  </>
);

interface PageState {
  page: string;
  postSlug?: string | null;
  bioSlug?: string | null;
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageState>({ page: 'Home', postSlug: null, bioSlug: null });

  const handleSetPage = (page: string, postSlug: string | null = null, bioSlug: string | null = null) => {
    setCurrentPage({ page, postSlug, bioSlug });
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    if (currentPage.page === 'Blogs') {
      if (currentPage.postSlug) {
        return <BlogPostPage postSlug={currentPage.postSlug} onBack={() => handleSetPage('Blogs')} />;
      }
      return <BlogsPage onPostClick={(slug) => handleSetPage('Blogs', slug)} />;
    }

    if (currentPage.page === 'About Us' && currentPage.bioSlug) {
      return <BioPage bioSlug={currentPage.bioSlug} onBack={() => handleSetPage('About Us')} />;
    }

    switch (currentPage.page) {
      case 'Home':
        return <HomePage onNavClick={handleSetPage} />;
      case 'About Us':
        return <AboutUsPage onMemberClick={(slug) => handleSetPage('About Us', null, slug)} />;
      case 'Features':
        return <FeaturesPage />;
      case 'Contact Us':
        return <ContactUsPage />;
      default:
        return <HomePage onNavClick={handleSetPage} />;
    }
  };


  return (
    <div className="min-h-screen bg-brand-dark-blue text-slate-300 transition-colors duration-500 ease-in-out">
      <Header
        navLinks={NAV_LINKS}
        currentPage={currentPage.page}
        onNavClick={(page) => handleSetPage(page)}
      />
      <main>{renderPage()}</main>
      <CallToActionBanner />
      <Footer onNavClick={(page) => handleSetPage(page)}/>
      <ScrollToTopButton />
    </div>
  );
};

export default App;