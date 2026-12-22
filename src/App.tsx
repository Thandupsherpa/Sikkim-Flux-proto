/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkHighlightsSection } from './components/WorkHighlightsSection';
import { InitiativesAndIndustries } from './components/InitiativesAndIndustries';
import { BlueprintConceptSection } from './components/BlueprintConceptSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollProgressRail } from './components/ScrollProgressRail';
import { ServiceId } from './data/sikkimFluxData';

const MARQUEE_ITEMS = [
  'Content & Media Production',
  'Advertising',
  'Marketing & Branding',
  'Management',
  'Events & Experiences',
  'Web & Technology',
  'Public Relations',
  'Business Strategy',
];

export default function App() {
  const [preselectedService, setPreselectedService] = useState<ServiceId | 'package'>('package');

  const scrollToContact = useCallback((serviceId: ServiceId | 'package' = 'package') => {
    setPreselectedService(serviceId);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-[#101010] text-white font-sans antialiased overflow-x-clip">
        <ScrollProgressRail />
        <Navbar onStartProject={() => scrollToContact('package')} />

        <main>
          <HeroSection onStartProject={() => scrollToContact('package')} />

          {/* Clean editorial marquee divider */}
          <div
            className="w-full overflow-hidden border-b border-white/10 bg-[#0c0c0c] py-3 sm:py-4 select-none"
            aria-hidden="true"
          >
            <div className="sf-marquee-track items-center gap-6 sm:gap-10">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <div key={`${item}-${idx}`} className="flex items-center gap-6 sm:gap-10 shrink-0">
                  <span className="font-display font-semibold text-xs sm:text-sm tracking-wide text-[#9a9a9a]">
                    {item}
                  </span>
                  <span className="text-[#F9DC28] text-xs">/</span>
                </div>
              ))}
            </div>
          </div>

          <AboutSection />

          <ServicesSection onEnquireForService={(id) => scrollToContact(id)} />

          <WorkHighlightsSection onEnquireForService={(id) => scrollToContact(id)} />

          <InitiativesAndIndustries onStartProject={() => scrollToContact('web')} />

          <BlueprintConceptSection />

          <ContactSection preselectedService={preselectedService} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
