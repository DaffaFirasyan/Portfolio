import { useEffect, useRef, useState } from 'react';

import LanguageToggle from '@/components/ui/LanguageToggle';
import { useLanguage } from '@/context/LanguageContext';
import { STATION_IDS, useExpedition, type StationId } from '@/expedition/ExpeditionProvider';
import { useActiveSection } from '@/hooks/useActiveSection';
import { usePassport } from '@/passport/PassportProvider';
import { TOTAL } from '@/passport/stamps';

const LINK = 'inline-flex min-h-9 items-center text-sm transition-colors';

/**
 * Fixed 56px top navigation bar shared across Expedition and Reading modes.
 * - Hidden while on the opening ObservatoryGate (which renders its own minimal utility strip).
 * - Holds short name, section links, Star Atlas & Passport pill (`n/10`),
 *   Expedition ↔ Reading mode switch, EN/ID toggle, and CV link.
 */
export default function Navbar() {
  const { profile, sections, language, t } = useLanguage();
  const { mode, entered, stationId, goToStation, setMode, setAtlasOpen } = useExpedition();
  const { activeId } = useActiveSection(sections, mode === 'read');
  const { earn, stamps } = usePassport();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  const isExpedition = mode === 'expedition';
  const current = isExpedition ? stationId : activeId;
  const switchLabel = isExpedition ? t.viewRead : t.viewMap;
  const switchMode = () => setMode(isExpedition ? 'read' : 'expedition');
  const listed = sections.filter((section) => section.id !== 'home');
  const cvLabel = language === 'id' ? 'CV (ID)' : 'CV (EN)';

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (isExpedition && !entered) return null;

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!isExpedition) return;
    event.preventDefault();
    const target: StationId = id === 'about' ? 'home' : (id as StationId);
    if ((STATION_IDS as readonly string[]).includes(target)) {
      goToStation(target);
    }
  };

  return (
    <header className="mc-glass-bar fixed inset-x-0 top-0 z-40 border-b border-edge/75 px-6 md:px-10">
      <div className="mx-auto flex h-14 w-full max-w-[1120px] items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="inline-flex min-h-11 items-center gap-2.5 text-base font-semibold tracking-[-0.02em] text-primary"
        >
          {profile.openToWork && (
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-online opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-online" />
            </span>
          )}
          <span>{profile.shortName}</span>
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {listed.map((section) => {
              const isCurrent =
                section.id === current || (isExpedition && section.id === 'about' && current === 'home');
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    onClick={(e) => handleNavClick(e, section.id)}
                    className={`${LINK} text-muted underline-offset-[10px] hover:text-primary aria-[current=true]:text-primary aria-[current=true]:underline aria-[current=true]:decoration-telemetry aria-[current=true]:decoration-2`}
                  >
                    {section.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => setAtlasOpen(true)}
            className={`${LINK} gap-1.5 rounded-full border border-edge bg-surface/65 px-3.5 font-mono text-xs tabular-nums text-primary hover:border-telemetry hover:text-telemetry`}
          >
            <span>{t.starAtlas}</span>
            <span className="text-telemetry">
              {stamps.length}/{TOTAL}
            </span>
          </button>
          <button
            type="button"
            onClick={switchMode}
            className={`${LINK} rounded-full border border-edge bg-surface/50 px-3.5 text-primary hover:border-telemetry hover:text-telemetry`}
          >
            {switchLabel}
          </button>
          <LanguageToggle className="ml-1 text-primary" />
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => earn('reach')}
            className={`${LINK} ml-1 font-medium text-accent underline underline-offset-4`}
          >
            {cvLabel} ↗
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setAtlasOpen(true)}
            className="inline-flex min-h-9 items-center gap-1 rounded-full border border-edge bg-surface/65 px-3 font-mono text-xs tabular-nums text-primary hover:border-telemetry"
          >
            <span>{t.starAtlas}</span>
            <span className="text-telemetry">
              {stamps.length}/{TOTAL}
            </span>
          </button>
          <button
            ref={toggle}
            type="button"
            aria-label={open ? t.close : t.menu}
            aria-expanded={open}
            aria-controls="mobile-sections"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex min-h-9 items-center rounded-full border border-edge bg-surface/50 px-4 text-sm text-primary"
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-sections"
          aria-label="Sections, mobile"
          className="border-t border-edge pb-5 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(e) => {
                    handleNavClick(e, section.id);
                    setOpen(false);
                  }}
                  className="flex min-h-11 items-center text-primary"
                >
                  {section.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  switchMode();
                  setOpen(false);
                }}
                className="flex min-h-11 w-full items-center text-left text-primary"
              >
                {switchLabel}
              </button>
            </li>
            <li>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => earn('reach')}
                className="flex min-h-11 items-center font-medium text-accent"
              >
                {cvLabel} ↗
              </a>
            </li>
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="flex min-h-11 items-center font-medium text-primary"
              >
                {t.emailMe}
              </a>
            </li>
          </ul>
          <div className="mt-3 flex justify-end">
            <LanguageToggle className="text-primary" />
          </div>
        </nav>
      )}
    </header>
  );
}
