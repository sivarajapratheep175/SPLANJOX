import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoreCapabilitiesSection } from './components/CoreCapabilitiesSection';
import { SelectedProjectsSection } from './components/SelectedProjectsSection';
import { ExperienceStatsSection } from './components/ExperienceStatsSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import { AboutSection } from './components/AboutSection';
import {
  LatestUpdatesSection,
  UserFeedbackSection,
} from './components/HomepageContentSections';
import { Footer } from './components/Footer';
import { LegalPage } from './components/LegalPage';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { OFFICIAL_EMAIL } from './config/contactInfo';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  if (path === '/privacy-policy') {
    return <LegalPage type="privacy" />;
  }

  if (path === '/terms-and-conditions') {
    return <LegalPage type="terms" />;
  }

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (projectType: string, serviceTitle: string) => {
    const subject = `Project enquiry: ${serviceTitle}`;
    const body = `Hello SPLANJOX,\n\nI would like to discuss ${serviceTitle} for our project.\nProject type: ${projectType}`;
    window.location.href = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-white text-[#080F1C] flex flex-col selection:bg-[#2563EB] selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#080F1C] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
        <HeroSection
          onStartProject={() => scrollToSection('contact')}
          onExploreOurWork={() => scrollToSection('projects')}
        />

        <CoreCapabilitiesSection />

        {/* <SelectedProjectsSection /> */}

        <ExperienceStatsSection />

        <WhatWeDoSection onSelectService={handleSelectService} />

        <HowWeWorkSection />

        {/* <UserFeedbackSection /> */}

        {/* <LatestUpdatesSection /> */}

        <AboutSection />
      </main>

      <Footer />
    </div>
  );
}
