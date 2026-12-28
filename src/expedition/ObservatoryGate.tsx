import GlassPanel from '@/components/mission-control/GlassPanel';
import TelemetryBadge from '@/components/mission-control/TelemetryBadge';
import LanguageToggle from '@/components/ui/LanguageToggle';
import { useLanguage } from '@/context/LanguageContext';
import { useExpedition } from './ExpeditionProvider';

/**
 * Mission Control Launch Dashboard Gate.
 * Pairs live system-verification telemetry and clear primary CTAs with a crisp
 * SVG Orbital Earth & Radar viewport (zero extra canvas, full reduced-motion support).
 */
export default function ObservatoryGate() {
  const { profile, projects, skillCategories, t, language } = useLanguage();
  const { enter, setMode, travelPhase } = useExpedition();
  const launching = travelPhase === 'departing' || travelPhase === 'warping';
  const totalSkills = skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0);

  return (
    <section
      id="home"
      className={`relative flex min-h-[100svh] flex-col justify-between px-4 py-5 pb-20 sm:px-6 sm:py-6 md:px-10 md:py-8 ${
        launching ? 'expedition-depart-fwd pointer-events-none' : ''
      }`}
    >
      {/* Top telemetry utility strip */}
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <TelemetryBadge tone="online" pulse>
            {language === 'id' ? 'SISTEM ONLINE' : 'MISSION CONTROL ONLINE'}
          </TelemetryBadge>
          <span className="hidden font-mono text-xs tracking-[0.14em] text-muted uppercase sm:inline">
            {profile.location}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <LanguageToggle className="text-primary" />
          <button
            type="button"
            onClick={() => setMode('read')}
            className="inline-flex min-h-9 items-center text-xs font-medium text-muted underline underline-offset-4 transition-colors hover:text-telemetry"
          >
            {t.skipToRead} ↗
          </button>
        </div>
      </div>

      {/* Main asymmetric Mission Control launch grid */}
      <div className="mx-auto my-auto grid w-full max-w-[1120px] items-center gap-6 py-5 sm:gap-8 sm:py-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            {profile.openToWork && <TelemetryBadge tone="accent">{t.openToWork}</TelemetryBadge>}
            <TelemetryBadge tone="telemetry">
              {`0${projects.length} MISSIONS · 14 CREDENTIALS · ${totalSkills} MODULES`}
            </TelemetryBadge>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.94] font-normal tracking-[-0.03em] text-primary">
            {profile.name}
          </h1>

          <p className="mt-4 text-lg font-medium text-telemetry sm:text-xl">
            {profile.roles.slice(0, 3).join(' · ')}
          </p>

          <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted text-pretty sm:text-base md:text-justify md:hyphens-auto">
            {profile.tagline}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={() => enter('home')}
              className="mc-btn-3d inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent px-7 text-sm font-semibold text-on-accent sm:w-auto"
            >
              {t.mapStart} →
            </button>
            <button
              type="button"
              onClick={() => setMode('read')}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-edge bg-surface/65 px-6 text-sm font-medium text-primary transition-colors hover:border-telemetry hover:text-telemetry sm:w-auto"
            >
              {t.viewRead}
            </button>
          </div>
        </div>

        {/* Right: Orbital Earth Wireframe & Satellite Telemetry Viewport */}
        <GlassPanel
          code="ORBITAL DECK"
          title="LIVE TELEMETRY"
          headerRight={<TelemetryBadge tone="telemetry">IEEE 2026</TelemetryBadge>}
          active
          tilt
          className="lg:col-span-5"
        >
          <div className="p-3.5 sm:p-5">
            <svg
              viewBox="0 0 320 260"
              aria-hidden="true"
              className="mx-auto h-auto w-full max-w-[230px] sm:max-w-[300px]"
            >
              <defs>
                <linearGradient id="mc-gate-sweep" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--color-telemetry)" stopOpacity={0} />
                  <stop offset="100%" stopColor="var(--color-telemetry)" stopOpacity={0.22} />
                </linearGradient>
                <radialGradient id="mc-planet-3d" cx="34%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="var(--color-telemetry)" stopOpacity={0.45} />
                  <stop offset="48%" stopColor="var(--color-elevated)" stopOpacity={0.85} />
                  <stop offset="100%" stopColor="var(--color-void)" stopOpacity={0.96} />
                </radialGradient>
              </defs>
              {/* Outer telemetry radar rings */}
              <circle
                cx={160}
                cy={130}
                r={114}
                fill="none"
                stroke="var(--color-edge)"
                strokeWidth={1}
                strokeDasharray="3 6"
              />
              {/* Slow GPU-only radar sweep wedge */}
              <g className="mc-radar-spin" style={{ transformOrigin: '160px 130px' }}>
                <path
                  d="M 160 130 L 160 16 A 114 114 0 0 1 258 73 Z"
                  fill="url(#mc-gate-sweep)"
                />
                <line
                  x1={160}
                  y1={130}
                  x2={160}
                  y2={16}
                  stroke="var(--color-telemetry)"
                  strokeOpacity={0.4}
                  strokeWidth={1}
                />
              </g>
              <circle
                cx={160}
                cy={130}
                r={82}
                fill="none"
                stroke="var(--color-telemetry)"
                strokeOpacity={0.35}
                strokeWidth={1}
              />

              {/* Tilted orbital ellipses */}
              <ellipse
                cx={160}
                cy={130}
                rx={112}
                ry={44}
                transform="rotate(-22 160 130)"
                fill="none"
                stroke="var(--color-telemetry)"
                strokeOpacity={0.55}
                strokeWidth={1}
              />
              <ellipse
                cx={160}
                cy={130}
                rx={98}
                ry={36}
                transform="rotate(28 160 130)"
                fill="none"
                stroke="var(--color-accent)"
                strokeOpacity={0.45}
                strokeWidth={1}
                strokeDasharray="4 4"
              />

              {/* 3D Shaded Earth sphere core */}
              <circle
                cx={160}
                cy={130}
                r={52}
                fill="url(#mc-planet-3d)"
                stroke="var(--color-telemetry)"
                strokeOpacity={0.78}
                strokeWidth={1.4}
              />
              <ellipse
                cx={160}
                cy={130}
                rx={24}
                ry={52}
                fill="none"
                stroke="var(--color-telemetry)"
                strokeOpacity={0.28}
                strokeWidth={1}
              />
              <ellipse
                cx={160}
                cy={130}
                rx={52}
                ry={18}
                fill="none"
                stroke="var(--color-telemetry)"
                strokeOpacity={0.28}
                strokeWidth={1}
              />

              {/* DF Constellation emblem inside core */}
              <polyline
                points="135,114 135,130 135,146 149,144 156,130 149,116 135,114"
                fill="none"
                stroke="var(--color-primary)"
                strokeOpacity={0.8}
                strokeWidth={1.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points="186,114 166,114 166,130 166,146"
                fill="none"
                stroke="var(--color-primary)"
                strokeOpacity={0.8}
                strokeWidth={1.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points="166,130 181,130"
                fill="none"
                stroke="var(--color-primary)"
                strokeOpacity={0.8}
                strokeWidth={1.2}
                strokeLinecap="round"
              />

              {/* Satellite nodes on orbits */}
              <circle
                cx={66}
                cy={166}
                r={11}
                fill="var(--color-telemetry)"
                className="mc-orbit-pulse"
              />
              <circle cx={66} cy={166} r={5} fill="var(--color-telemetry)" />
              <text
                x={66}
                y={184}
                textAnchor="middle"
                fill="var(--color-telemetry)"
                fontSize={8.5}
                fontFamily="var(--font-mono)"
              >
                AI · KG-RAG
              </text>

              <circle cx={254} cy={94} r={5} fill="var(--color-accent)" />
              <text
                x={254}
                y={82}
                textAnchor="middle"
                fill="var(--color-accent)"
                fontSize={8.5}
                fontFamily="var(--font-mono)"
              >
                FULL-STACK
              </text>

              <circle cx={238} cy={176} r={4.5} fill="var(--color-online)" />
              <text
                x={238}
                y={193}
                textAnchor="middle"
                fill="var(--color-online)"
                fontSize={8.5}
                fontFamily="var(--font-mono)"
              >
                IOT · DATA
              </text>
            </svg>

            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-edge/80 pt-3 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
              <div>
                <span className="block text-sm font-semibold text-primary">4.73/5</span>
                <span>KG-RAG</span>
              </div>
              <div>
                <span className="block text-sm font-semibold text-telemetry">350+</span>
                <span>PORTALS</span>
              </div>
              <div>
                <span className="block text-sm font-semibold text-accent">7.6K+</span>
                <span>USERS</span>
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>

      {/* Bottom subtle orientation footer */}
      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-center">
        <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
          {t.mapScrollHint}
        </p>
      </div>
    </section>
  );
}
