import { useState } from 'react';
import CursorGlow from './components/CursorGlow';
import IntroPreloader from './components/IntroPreloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsPlayground from './components/SkillsPlayground';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificatesSection from './components/CertificatesSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  const [booted, setBooted] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A1828] text-slate-100">
      <CursorGlow />
      {!booted && <IntroPreloader onComplete={() => setBooted(true)} />}

      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <SkillsPlayground />
        <ProjectsSection />
        <ExperienceSection />
        <CertificatesSection />
        <TestimonialsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
