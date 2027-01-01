import React, { useCallback, useEffect, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import type { ServiceId } from './data/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ManagedItSection } from './components/ManagedItSection';
import { VisionMissionSection } from './components/VisionMissionSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';

export type AppRoute = '/' | '/managed-it';

function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return cleaned === '/managed-it' ? '/managed-it' : '/';
}

function scrollToSection(sectionId: string) {
  const target = document.getElementById(sectionId);
  if (!target) return;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}

const CorporateApp: React.FC = () => {
  const { lang } = useLanguage();
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/',
  );
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceId | ''>('');
  const [prefilledDetails, setPrefilledDetails] = useState<string>('');
  const [prefillVersion, setPrefillVersion] = useState<number>(0);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll to pending hash section after returning to home route
  useEffect(() => {
    if (!pendingSection) return;
    const raf = window.requestAnimationFrame(() => {
      scrollToSection(pendingSection);
      setPendingSection(null);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [route, pendingSection]);

  // Update page title when switching route or language
  useEffect(() => {
    if (route === '/managed-it') {
      document.title =
        lang === 'ar'
          ? 'الإدارة والدعم الفني (Managed IT) | كرو تيكس (CROWTEKX)'
          : 'Managed IT — Proactive Monitoring & Support | CROWTEKX';
    } else {
      document.title =
        lang === 'ar'
          ? 'كرو تيكس (CROWTEKX) | هندسة البنية التحتية الرقمية والحلول التكنولوجية للمؤسسات'
          : "CROWTEKX | Architecting Iraq's Technical Infrastructure";
    }
  }, [route, lang]);

  const navigate = useCallback(
    (nextRoute: AppRoute, sectionId?: string) => {
      const targetUrl = sectionId ? `${nextRoute}#${sectionId}` : nextRoute;

      if (nextRoute !== route) {
        window.history.pushState({}, '', targetUrl);
        setRoute(nextRoute);
        if (sectionId) {
          setPendingSection(sectionId);
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      if (sectionId) {
        window.history.replaceState({}, '', targetUrl);
        scrollToSection(sectionId);
      } else {
        window.history.replaceState({}, '', nextRoute);
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    },
    [route],
  );

  const handleQualifyManagedIt = (brief: string) => {
    setSelectedService('managed-it');
    setPrefilledDetails(brief);
    setPrefillVersion((v) => v + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#415A77]">
      <Navbar route={route} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {route === '/managed-it' ? (
          <>
            <ManagedItSection
              isStandalonePage
              onBackHome={() => navigate('/')}
              onQualifyManagedIt={handleQualifyManagedIt}
            />
            <ContactSection
              preselectedService={selectedService || 'managed-it'}
              prefilledDetails={prefilledDetails}
              prefillVersion={prefillVersion}
            />
          </>
        ) : (
          <>
            <HeroSection />
            <ServicesSection onOpenManagedIt={() => navigate('/managed-it')} />
            <VisionMissionSection />
            <ProcessSection />
            <ContactSection
              preselectedService={selectedService}
              prefilledDetails={prefilledDetails}
              prefillVersion={prefillVersion}
            />
          </>
        )}
      </main>

      <Footer route={route} onNavigate={navigate} />
      <MobileActionBar />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <CorporateApp />
    </LanguageProvider>
  );
};

export default App;
