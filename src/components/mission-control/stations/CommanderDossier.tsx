import { useState } from 'react';

import GlassPanel from '@/components/mission-control/GlassPanel';
import TelemetryBadge from '@/components/mission-control/TelemetryBadge';
import { useLanguage } from '@/context/LanguageContext';
import { useExpedition } from '@/expedition/ExpeditionProvider';
import Dialog from '@/motion/Dialog';
import { usePassport } from '@/passport/PassportProvider';
import PassportPage from '@/sections/PassportPage';

const SECONDARY_BTN =
  'inline-flex min-h-10 items-center rounded-lg border border-edge bg-surface/65 px-4 text-sm font-medium text-primary transition-colors hover:border-telemetry hover:text-telemetry';

/**
 * Station 01 — Commander Profile, KPI Telemetry, & IEEE Published Research Log.
 */
export default function CommanderDossier() {
  const { profile, t } = useLanguage();
  const { earn } = usePassport();
  const { goToStation } = useExpedition();
  const [bioOpen, setBioOpen] = useState(false);
  const paper = profile.publication;

  return (
    <section id="home" className="mx-auto w-full max-w-[1120px]">
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="mc-stagger-1 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            {profile.openToWork && (
              <TelemetryBadge tone="online" pulse>
                {t.openToWork}
              </TelemetryBadge>
            )}
            <TelemetryBadge tone="telemetry">{profile.location}</TelemetryBadge>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[0.96] font-normal tracking-[-0.03em] text-primary">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-primary sm:text-xl">
            {profile.roles.slice(0, 2).join(' · ')}
          </p>
          <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted text-pretty sm:text-base md:text-justify md:hyphens-auto">
            {profile.bio[0]}
          </p>

          <dl className="mt-5 grid max-w-md grid-cols-3 gap-2.5">
            {profile.stats.map((stat) => (
              <GlassPanel key={stat.label} corners={false} className="px-3 py-2.5">
                <dd className="font-mono text-xl font-semibold tabular-nums text-telemetry">
                  {stat.value}
                  {stat.suffix ?? ''}
                </dd>
                <dt className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {stat.label}
                </dt>
              </GlassPanel>
            ))}
          </dl>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => earn('reach')}
              className="mc-btn-3d inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-semibold text-on-accent sm:px-5"
            >
              {t.downloadCv} ↗
            </a>
            <button
              type="button"
              onClick={() => goToStation('projects')}
              className={`${SECONDARY_BTN} justify-center`}
            >
              {t.viewProjects} →
            </button>
            <button
              type="button"
              onClick={() => setBioOpen(true)}
              className="col-span-2 inline-flex min-h-10 items-center justify-center text-sm font-medium text-telemetry underline underline-offset-4 hover:text-accent sm:col-span-1 sm:justify-start"
            >
              {t.readFullBio}
            </button>
          </div>
        </div>

        <div className="mc-stagger-2 space-y-5 lg:col-span-6">
          <PassportPage />

          {paper && (
            <GlassPanel
              code={paper.venue}
              title={t.publishedResearch}
              headerRight={<TelemetryBadge tone="accent">{paper.publisher}</TelemetryBadge>}
              active
              tilt
            >
              <div className="p-4 sm:p-5">
                <p className="text-sm font-medium leading-snug text-primary sm:text-base">
                  {paper.title}
                </p>
                <p className="mt-1.5 text-xs text-muted">{paper.authors.join(', ')}</p>
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex min-h-8 items-center font-mono text-xs font-medium text-accent underline underline-offset-4"
                >
                  DOI {paper.doi} ↗
                </a>
              </div>
            </GlassPanel>
          )}
        </div>
      </div>

      <Dialog open={bioOpen} onClose={() => setBioOpen(false)} label={t.readFullBio}>
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-telemetry">
                CMD-01 · {t.readFullBio}
              </p>
              <h2 className="mt-1 font-display text-3xl font-normal text-primary">
                {profile.name}
              </h2>
            </div>
            <button type="button" onClick={() => setBioOpen(false)} className={SECONDARY_BTN}>
              {t.close}
            </button>
          </div>
          <div className="mt-6 space-y-4">
            {profile.bio.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="text-sm leading-relaxed text-muted text-pretty sm:text-base md:text-justify md:hyphens-auto"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Dialog>
    </section>
  );
}
