import { lazy, Suspense, useEffect } from 'react';

import { attachMagneticButtons } from '@/lib/magnetic';

import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Skills from '@/sections/Skills';
import Experience from '@/sections/Experience';
import Projects from '@/sections/Projects';
import Education from '@/sections/Education';
import Contact from '@/sections/Contact';
import { SkillHighlightProvider } from '@/highlight/SkillHighlight';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';
import ExpeditionBar from '@/expedition/ExpeditionBar';
import { ExpeditionProvider, useExpedition } from '@/expedition/ExpeditionProvider';
import ExpeditionStage from '@/expedition/ExpeditionStage';
import ObservatoryGate from '@/expedition/ObservatoryGate';
import AstronautWidget from '@/components/mission-control/AstronautGuide';
import Navbar from '@/nav/Navbar';
import { PassportProvider } from '@/passport/PassportProvider';
import SkyCanvas from '@/sky/SkyCanvas';

const StarAtlasDialog = lazy(() => import('@/expedition/StarAtlasDialog'));

/**
 * Guided Observatory Expedition (default) + full linear Reading mode (1 click away).
 * - Expedition mode: theatrical Gate → 6 spacious full-viewport stations stepped
 *   via 1 scroll flick, Next/Prev buttons, arrow keys, or the Star Atlas jump map.
 * - Reading mode: complete linear 12-column editorial page with all 7 sections
 *   expanded for recruiters who prefer plain top-to-bottom scanning.
 */
function AppContent() {
  const { profile, sections, t } = useLanguage();
  const { mode, entered, atlasOpen } = useExpedition();
  const home = sections.find((section) => section.id === 'home');
  const isExpedition = mode === 'expedition';

  useEffect(() => attachMagneticButtons(), []);

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        {t.skipToContent}
      </a>

      <Navbar />

      <SkillHighlightProvider>
        <SkyCanvas />

        {isExpedition ? (
          <main>{entered ? <ExpeditionStage /> : <ObservatoryGate />}</main>
        ) : (
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Contact />
          </main>
        )}
      </SkillHighlightProvider>

      {isExpedition && entered && <ExpeditionBar />}

      {!isExpedition && (
        <footer className="px-6 md:px-10">
          <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-edge pt-8 pb-20 text-sm text-muted">
            <p>
              © {new Date().getFullYear()} {profile.name} · {t.builtWith}
            </p>
            <a
              href="#home"
              className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
            >
              {home?.label} ↑
            </a>
          </div>
        </footer>
      )}

      {atlasOpen && (
        <Suspense fallback={null}>
          <StarAtlasDialog />
        </Suspense>
      )}
      <AstronautWidget />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PassportProvider>
        <ExpeditionProvider>
          <AppContent />
        </ExpeditionProvider>
      </PassportProvider>
    </LanguageProvider>
  );
}
