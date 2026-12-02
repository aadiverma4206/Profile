import React, { useState, useEffect } from 'react';
import Navbar from './components/hud/Navbar';
import JarvisCursor from './components/hud/JarvisCursor';
import ConstellationCanvas from './components/hud/ConstellationCanvas';
import BackgroundHologram from './components/hud/BackgroundHologram';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ExperienceSection from './components/sections/ExperienceSection';
import ProjectsSection from './components/sections/ProjectsSection';
import SkillsSection from './components/sections/SkillsSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/hud/Footer';
import { ScrollProgressBar } from './components/common/ScrollReveal';

const CHAPTERS = [
  { id: 'hero', label: '00 Overview' },
  { id: 'about', label: '01 About' },
  { id: 'experience', label: '02 Experience' },
  { id: 'projects', label: '03 Projects' },
  { id: 'skills', label: '04 Skills' },
  { id: 'contact', label: '05 Contact' }
];

export default function App() {
  const theme = 'dark';
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', '#050814');
    }
  }, []);

  // Track active chapter cleanly via IntersectionObserver
  useEffect(() => {
    const observers = [];
    const visibleRatios = new Map();

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleRatios.set(id, entry.intersectionRatio);
          });

          let bestId = 'hero';
          let bestRatio = -1;
          for (const [secId, ratio] of visibleRatios.entries()) {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = secId;
            }
          }
          if (bestRatio > 0) {
            setActiveSection(bestId);
          }
        },
        { threshold: [0, 0.15, 0.35, 0.55, 0.75] }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        backgroundColor: 'var(--bg-dark)',
        minHeight: '100vh',
        color: 'var(--text-primary)',
        overflowX: 'hidden',
        transition: 'background-color 0.35s ease, color 0.35s ease'
      }}
    >
      {/* 0. Top Reading / Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* 1. Ambient Dynamic Gradient Mesh Background */}
      <BackgroundHologram theme={theme} />

      {/* 2. Sleek Custom Magnetic Pointer Dot */}
      <JarvisCursor />

      {/* 3. Interactive WebGL/Canvas Constellation Particles */}
      <ConstellationCanvas theme={theme} />

      {/* 4. Top Floating Island Glass Navbar */}
      <Navbar
        theme={theme}
        activeSection={activeSection}
      />

      {/* 5. Main Portfolio Modules */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <HeroSection theme={theme} />
        <AboutSection theme={theme} />
        <ExperienceSection theme={theme} />
        <ProjectsSection theme={theme} />
        <SkillsSection theme={theme} />
        <ContactSection theme={theme} />
      </main>

      {/* 6. Refined Footer */}
      <Footer theme={theme} />
    </div>
  );
}
