/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScanModeProvider } from './context/ScanModeContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { OpenSourceSection } from './components/OpenSourceSection';
import { HackathonsSection } from './components/HackathonsSection';
import { EducationSection } from './components/EducationSection';
import { StorySection } from './components/StorySection';
import { CinemaSection } from './components/CinemaSection';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <ScanModeProvider>
        <div className="min-h-screen bg-[#F8F8F6] text-[#0F0F0F]">
          <Header onOpenContact={() => setContactOpen(true)} />
          <main>
            <Hero />
            <ProjectsSection />
            <OpenSourceSection />
            <HackathonsSection />
            <EducationSection />
            <StorySection />
            <CinemaSection />
          </main>
          <Footer />
          <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
        </div>
      </ScanModeProvider>
    </MotionConfig>
  );
}
