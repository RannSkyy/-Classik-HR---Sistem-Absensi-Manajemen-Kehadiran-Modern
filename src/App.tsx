/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VelocityScroll } from './components/VelocityScroll';
import { OverlappingFeatures } from './components/OverlappingFeatures';
import { LiveSimulatorSection } from './components/LiveSimulatorSection';
import { FeatureGrid } from './components/FeatureGrid';
import { AnnouncementsSection } from './components/AnnouncementsSection';
import { PricingCalculator } from './components/PricingCalculator';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { ModuleDetailModal } from './components/ModuleDetailModal';
import { AnnouncementModal } from './components/AnnouncementModal';
import { DemoRequestModal } from './components/DemoRequestModal';
import { AppModuleItem, AnnouncementItem } from './types';

export default function App() {
  const [selectedModule, setSelectedModule] = useState<AppModuleItem | null>(null);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<AnnouncementItem | null>(null);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [selectedPlanForDemo, setSelectedPlanForDemo] = useState('Enterprise Pro');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleOpenDemoWithPlan = (planName: string) => {
    setSelectedPlanForDemo(planName);
    setIsDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-blue-600 selection:text-white">
      
      {/* Top Fixed Header Navigation */}
      <Navbar
        onOpenDemoRequest={() => setIsDemoModalOpen(true)}
        onScrollToSection={scrollToSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero with Triple Mobile Phone Mockups (Exact replica from reference) */}
        <Hero
          onSelectModule={(mod) => setSelectedModule(mod)}
          onSelectAnnouncement={(ann) => setSelectedAnnouncement(ann)}
          onTryInteractiveSimulator={() => scrollToSection('app-simulator')}
          onOpenConsultation={() => scrollToSection('contact')}
        />

        {/* 2. Velocity Scroll Ticker (Smooth velocity running ticker) */}
        <VelocityScroll />

        {/* 3. Overlapping Sections (Stacked sticky cards design) */}
        <OverlappingFeatures
          onExploreDemo={() => scrollToSection('app-simulator')}
        />

        {/* 4. Interactive Live Simulator Section */}
        <LiveSimulatorSection
          onSelectModule={(mod) => setSelectedModule(mod)}
          onSelectAnnouncement={(ann) => setSelectedAnnouncement(ann)}
        />

        {/* 5. 10 Services & Modules HRIS Grid */}
        <FeatureGrid
          onSelectModule={(mod) => setSelectedModule(mod)}
        />

        {/* 6. Internal Announcements Feed */}
        <AnnouncementsSection
          onSelectAnnouncement={(ann) => setSelectedAnnouncement(ann)}
        />

        {/* 7. Pricing & Headcount Estimator */}
        <PricingCalculator
          onSelectPlan={handleOpenDemoWithPlan}
        />

        {/* 8. Frequently Asked Questions */}
        <FaqSection
          onContactClick={() => scrollToSection('contact')}
        />

        {/* 9. Interactive Contact Form & WhatsApp Direct */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onScrollToSection={scrollToSection}
        onOpenDemo={() => setIsDemoModalOpen(true)}
      />

      {/* Floating Back To Top Button with Scroll Progress */}
      <BackToTop />

      {/* Interactive Modals */}
      <ModuleDetailModal
        module={selectedModule}
        onClose={() => setSelectedModule(null)}
        onTryInSimulator={() => scrollToSection('app-simulator')}
      />

      <AnnouncementModal
        announcement={selectedAnnouncement}
        onClose={() => setSelectedAnnouncement(null)}
      />

      <DemoRequestModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        initialPlan={selectedPlanForDemo}
      />

    </div>
  );
}
