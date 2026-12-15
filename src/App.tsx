import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { IntroVideoSection } from './components/sections/IntroVideoSection';
import { DigitalGrowthEcosystem } from './components/sections/DigitalGrowthEcosystem';
import { FrequentlyNotAskedQuestions } from './components/sections/FrequentlyNotAskedQuestions';
import { OurApproachSection } from './components/sections/OurApproachSection';
import { FinalCTASection } from './components/sections/FinalCTASection';
import { Footer } from './components/layout/Footer';
import { ProjectPlannerModal } from './components/modals/ProjectPlannerModal';
import { CrivorraLoader } from './components/CrivorraLoader';
import { AboutCrivorraPage } from './components/pages/AboutCrivorraPage';
import { ServicesPage } from './components/pages/ServicesPage';
import { QuestionsPage } from './components/pages/QuestionsPage';
import { ContactPage } from './components/pages/ContactPage';
import { SEOServicesPage } from './components/pages/SEOServicesPage';
import { SeoHead } from './components/common/SeoHead';
import { HOME_SEO } from './seo/routes';

export default function App() {
  const [isProjectPlannerOpen, setIsProjectPlannerOpen] = useState(false);
  const [loaderKey, setLoaderKey] = useState(1);
  const [isLoaderActive, setIsLoaderActive] = useState(true);
  const location = useLocation();

  const lenisRef = React.useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll with support for prefers-reduced-motion
  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Synchronize scroll position on route or section hash changes
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash;
      const scrollToTarget = () => {
        const elem = document.querySelector(targetId) as HTMLElement | null;
        if (!elem) return false;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(elem);
        } else {
          elem.scrollIntoView({ behavior: 'smooth' });
        }
        return true;
      };

      if (!scrollToTarget()) {
        const timer = window.setTimeout(scrollToTarget, 80);
        return () => window.clearTimeout(timer);
      }
      return;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  // Pause Lenis smooth scroll when Project Planner Modal is open so modal content scrolls normally
  useEffect(() => {
    if (!lenisRef.current) return;
    if (isProjectPlannerOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [isProjectPlannerOpen]);

  const handleReplayIntro = () => {
    setIsLoaderActive(true);
    setLoaderKey((prev) => prev + 1);
  };

  const homePage = (
    <>
      <SeoHead {...HOME_SEO} />

      {/* Crivorra Digitals introduction in a desktop-style video frame */}
      <IntroVideoSection />

      {/* Full-Screen Premium Hero with 3D CRIVORRA C Growth Engine */}
      <HeroSection onOpenProjectPlanner={() => setIsProjectPlannerOpen(true)} />

      {/* 3D DIGITAL GROWTH ECOSYSTEM: Central CRIVORRA Hub & 8 Orbiting Services */}
      <DigitalGrowthEcosystem onOpenProjectPlanner={() => setIsProjectPlannerOpen(true)} />

      {/* FREQUENTLY NOT ASKED QUESTIONS (Visual & Interactive Video Vault) */}
      <FrequentlyNotAskedQuestions />

      {/* OUR APPROACH: 3D Central Brand Logo Connected to 6 Steps with Automatic 3-Second Light-Up */}
      <OurApproachSection onOpenProjectPlanner={() => setIsProjectPlannerOpen(true)} />

      {/* Final CTA with Rotating 3D C Symbol */}
      <FinalCTASection onOpenProjectPlanner={() => setIsProjectPlannerOpen(true)} />
    </>
  );

  return (
    <div className="min-h-screen bg-[#FCFCFD] text-[#0A0F1D] flex flex-col selection:bg-[#0066FF] selection:text-white relative">
      {/* Fullscreen Typographic Loader */}
      {isLoaderActive && (
        <CrivorraLoader
          key={loaderKey}
          onComplete={() => setIsLoaderActive(false)}
        />
      )}

      {/* Premium Transparent-to-Glass Navigation */}
      <Navbar onOpenProjectPlanner={() => setIsProjectPlannerOpen(true)} />

      {/* Main Content: Route-based Pages */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={homePage} />
          <Route
            path="/about/"
            element={
              <AboutCrivorraPage
                onOpenProjectPlanner={() => setIsProjectPlannerOpen(true)}
              />
            }
          />
          <Route
            path="/services/"
            element={
              <ServicesPage
                onOpenProjectPlanner={() => setIsProjectPlannerOpen(true)}
              />
            }
          />
          <Route
            path="/questions/"
            element={
              <QuestionsPage
                onOpenProjectPlanner={() => setIsProjectPlannerOpen(true)}
              />
            }
          />
          <Route
            path="/contact/"
            element={
              <ContactPage
                onOpenProjectPlanner={() => setIsProjectPlannerOpen(true)}
              />
            }
          />
          <Route
            path="/services/seo/"
            element={
              <SEOServicesPage
                onOpenProjectPlanner={() => setIsProjectPlannerOpen(true)}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Light Footer with Dark Navy Typography & Divisions */}
      <Footer
        onOpenProjectPlanner={() => setIsProjectPlannerOpen(true)}
        onReplayIntro={handleReplayIntro}
      />

      {/* Interactive Project Initiation & Scope Planner Drawer */}
      <ProjectPlannerModal
        isOpen={isProjectPlannerOpen}
        onClose={() => setIsProjectPlannerOpen(false)}
      />
    </div>
  );
}
