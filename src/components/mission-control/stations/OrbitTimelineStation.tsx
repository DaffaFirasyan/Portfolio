import { useEffect, useState } from 'react';

import GlassPanel from '@/components/mission-control/GlassPanel';
import TelemetryBadge from '@/components/mission-control/TelemetryBadge';
import { useLanguage } from '@/context/LanguageContext';
import { orbitMetaOf } from '@/data/timeline';
import { useExpedition } from '@/expedition/ExpeditionProvider';
import Dialog from '@/motion/Dialog';
import type { Experience } from '@/types';

const SECONDARY_BTN =
  'inline-flex min-h-10 items-center rounded-lg border border-edge bg-surface/65 px-4 text-sm font-medium text-primary transition-colors hover:border-telemetry hover:text-telemetry';

function formatMonth(value: string, lang: 'en' | 'id'): string {
  const [year, month] = value.split('-');
  const name = new Date(Number(year), Number(month) - 1).toLocaleString(
    lang === 'id' ? 'id-ID' : 'en-US',
    { month: 'short' },
  );
  return `${name} ${year}`;
}

function formatShortRange(start: string, end: string | 'present', lang: 'en' | 'id', presentLabel: string): string {
  const [sy, sm] = start.split('-');
  if (end === 'present') return `${sy}–${presentLabel}`;
  const [ey, em] = end.split('-');
  if (sy === ey) {
    const sName = new Date(Number(sy), Number(sm) - 1).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { month: 'short' });
    const eName = new Date(Number(ey), Number(em) - 1).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { month: 'short' });
    return `${sName}–${eName} ${sy}`;
  }
  return `${sy}–${ey}`;
}

const RING_RADII: Record<1 | 2 | 3, number> = {
  1: 64,
  2: 106,
  3: 148,
};

/** Isometric Y-compression factor for the 3D tilted holographic orbital plane. */
const ORBIT_TILT_Y = 0.56;

/**
 * Station 03 — Orbital Career Timeline.
 * Balanced equal-height 2-panel Mission Console with a dedicated 3-station
 * orbital rail, animated telemetry lock beam, and 3D card-deck glide on scroll.
 */
export default function OrbitTimelineStation() {
  const { experiences, education, experienceTypeLabel, sections, language, t } = useLanguage();
  const { registerStepHandler } = useExpedition();
  const [activeId, setActiveId] = useState<string>(experiences[0]?.id ?? '');
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [openEntry, setOpenEntry] = useState<Experience | null>(null);

  const heading = sections.find((s) => s.id === 'experience')?.title ?? t.stationExperience;
  const activeIndex = Math.max(
    0,
    experiences.findIndex((e) => e.id === activeId),
  );
  const activeEntry = experiences[activeIndex] ?? experiences[0];
  const activeMeta = activeEntry ? orbitMetaOf(activeEntry.id, activeIndex) : null;
  const origin = education[0];

  const selectStation = (idx: number) => {
    if (idx === activeIndex || idx < 0 || idx >= experiences.length) return;
    setSlideDir(idx > activeIndex ? 1 : -1);
    setActiveId(experiences[idx].id);
  };

  // Pin this station: scroll glides through all 3 orbital stations before warping to Projects
  useEffect(() => {
    registerStepHandler((dir) => {
      const nextIdx = activeIndex + dir;
      if (nextIdx < 0 || nextIdx >= experiences.length) return false;
      setSlideDir(dir);
      setActiveId(experiences[nextIdx].id);
      return true;
    });
    return () => registerStepHandler(null);
  }, [activeIndex, experiences, registerStepHandler]);

  const cx = 190;
  const cy = 142;
  const progressPct = ((activeIndex + 1) / Math.max(1, experiences.length)) * 100;

  // Coordinates for active 3D curved telemetry arc from CORE to active node
  const activeRad = activeMeta ? (activeMeta.angleDeg * Math.PI) / 180 : 0;
  const activeR = activeMeta ? RING_RADII[activeMeta.ring] : 0;
  const activeNx = cx + Math.cos(activeRad) * activeR;
  const activeNy = cy + Math.sin(activeRad) * activeR * ORBIT_TILT_Y;
  const arcMidX = (cx + activeNx) / 2;
  const arcMidY = (cy + activeNy) / 2 - 28;

  return (
    <section id="experience" className="mx-auto w-full max-w-[1120px]">
      {/* Compact single-row header with inline badge & sub-step progress track */}
      <div className="mc-stagger-1 flex flex-wrap items-center justify-between gap-3 border-b border-edge pb-2.5">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display text-3xl leading-none font-normal tracking-[-0.02em] text-primary md:text-4xl">
            {heading}
          </h2>
          <TelemetryBadge tone="telemetry">
            {`ORB-03 · ${String(activeIndex + 1).padStart(2, '0')} / ${String(experiences.length).padStart(2, '0')}`}
          </TelemetryBadge>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            {language === 'id' ? 'Scroll untuk geser orbit' : 'Scroll to glide orbit'}
          </span>
          <div
            aria-hidden="true"
            className="h-1.5 w-20 overflow-hidden rounded-full bg-edge/70"
          >
            <div
              className="h-full rounded-full bg-telemetry transition-all duration-300 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Slim 3-column Orbital Timeline Selector Rail */}
      <div className="mc-stagger-1 mt-3 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
        {experiences.map((entry, idx) => {
          const meta = orbitMetaOf(entry.id, idx);
          const selected = entry.id === activeEntry?.id;
          return (
            <button
              key={entry.id}
              type="button"
              aria-pressed={selected}
              onClick={() => selectStation(idx)}
              className={`mc-glass-chip group relative flex min-w-[210px] shrink-0 flex-col rounded-xl border px-3 py-2 text-left transition-all duration-200 sm:min-w-0 ${
                selected
                  ? 'border-telemetry/80 shadow-[0_0_20px_rgba(56,189,248,0.18)]'
                  : 'border-edge/80 hover:border-telemetry/60'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                    selected ? 'text-telemetry' : 'text-accent'
                  }`}
                >
                  {meta.code} · {experienceTypeLabel[entry.type]}
                </span>
                <span className="font-mono text-[10px] tabular-nums text-muted">
                  {formatShortRange(entry.startDate, entry.endDate, language, t.present)}
                </span>
              </div>
              <span className="mt-0.5 truncate text-xs font-semibold text-primary sm:text-[13px]">
                {entry.organization}
              </span>
              <span
                aria-hidden="true"
                className={`mt-1.5 block h-0.5 rounded-full transition-all duration-300 ${
                  selected ? 'w-full bg-telemetry' : 'w-0 bg-telemetry/50 group-hover:w-1/3'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Equal-height 2-panel Mission Console — sized to fit comfortably inside 720px+ viewports */}
      <div className="mc-stagger-2 mt-3 grid gap-4 lg:grid-cols-12 lg:items-stretch">
        {/* Left on desktop / Below dossier on mobile: 3D Holographic Orbital Orrery */}
        <GlassPanel
          code="ORBITAL CHART"
          title={origin ? origin.institution : 'CAREER ORBIT'}
          className="order-2 flex h-full flex-col lg:order-1 lg:col-span-5"
        >
          <div className="flex flex-1 flex-col justify-between gap-2.5 p-3">
            {/* Live Signal Lock HUD bar */}
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className="inline-flex items-center gap-1.5 text-online">
                <span className="h-1.5 w-1.5 rounded-full bg-online motion-safe:animate-pulse" />
                {language === 'id' ? 'SINYAL TERKUNCI' : 'SIGNAL LOCKED'}
              </span>
              {activeMeta && activeEntry && (
                <span className="text-telemetry">
                  {activeMeta.code} · {experienceTypeLabel[activeEntry.type]}
                </span>
              )}
            </div>

            {/* 3D Isometric Hologram Orrery SVG (pure SVG + GPU CSS, zero text distortion) */}
            <div className="relative flex flex-1 items-center justify-center">
              <svg
                viewBox="0 0 380 264"
                className="mx-auto h-auto w-full max-w-[330px]"
                role="img"
                aria-label={heading}
              >
                <defs>
                  <radialGradient id="mc-holo-glow" cx="50%" cy="54%" r="52%">
                    <stop offset="0%" stopColor="var(--color-telemetry)" stopOpacity={0.18} />
                    <stop offset="55%" stopColor="var(--color-telemetry)" stopOpacity={0.05} />
                    <stop offset="100%" stopColor="var(--color-telemetry)" stopOpacity={0} />
                  </radialGradient>
                  <linearGradient id="mc-holo-beam" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="var(--color-telemetry)" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="var(--color-telemetry)" stopOpacity={0} />
                  </linearGradient>
                  <radialGradient id="mc-core-3d" cx="35%" cy="30%" r="72%">
                    <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.95} />
                    <stop offset="48%" stopColor="var(--color-elevated)" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="var(--color-void)" stopOpacity={0.98} />
                  </radialGradient>
                  <radialGradient id="mc-node-active-3d" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity={0.95} />
                    <stop offset="45%" stopColor="var(--color-telemetry)" stopOpacity={1} />
                    <stop offset="100%" stopColor="var(--color-void)" stopOpacity={0.9} />
                  </radialGradient>
                  <radialGradient id="mc-node-idle-3d" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#fef3c7" stopOpacity={0.95} />
                    <stop offset="55%" stopColor="var(--color-accent)" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="var(--color-void)" stopOpacity={0.85} />
                  </radialGradient>
                </defs>

                {/* Volumetric holographic table glow & bottom projector disc */}
                <ellipse cx={cx} cy={cy + 4} rx={166} ry={96} fill="url(#mc-holo-glow)" />
                <polygon
                  points={`${cx - 56},246 ${cx + 56},246 ${cx + 150},${cy} ${cx - 150},${cy}`}
                  fill="url(#mc-holo-beam)"
                  opacity={0.42}
                />
                <ellipse
                  cx={cx}
                  cy={246}
                  rx={58}
                  ry={8}
                  fill="none"
                  stroke="var(--color-telemetry)"
                  strokeOpacity={0.35}
                  strokeWidth={1}
                />
                <ellipse
                  cx={cx}
                  cy={246}
                  rx={32}
                  ry={4.5}
                  fill="var(--color-telemetry)"
                  fillOpacity={0.22}
                />

                {/* Outer astronomical compass ring with 30-degree tick marks */}
                <ellipse
                  cx={cx}
                  cy={cy}
                  rx={164}
                  ry={164 * ORBIT_TILT_Y}
                  fill="none"
                  stroke="var(--color-edge)"
                  strokeOpacity={0.42}
                  strokeWidth={0.9}
                  strokeDasharray="2 6"
                />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const major = deg % 90 === 0;
                  const rIn = major ? 156 : 160;
                  const rOut = 166;
                  return (
                    <line
                      key={deg}
                      x1={cx + Math.cos(rad) * rIn}
                      y1={cy + Math.sin(rad) * rIn * ORBIT_TILT_Y}
                      x2={cx + Math.cos(rad) * rOut}
                      y2={cy + Math.sin(rad) * rOut * ORBIT_TILT_Y}
                      stroke={major ? 'var(--color-telemetry)' : 'var(--color-edge)'}
                      strokeOpacity={major ? 0.55 : 0.45}
                      strokeWidth={major ? 1.2 : 0.8}
                    />
                  );
                })}
                <text x={cx} y={cy - 164 * ORBIT_TILT_Y - 7} textAnchor="middle" fill="var(--color-muted)" fontSize={7.5} fontFamily="var(--font-mono)" opacity={0.7}>
                  000°
                </text>
                <text x={cx + 172} y={cy + 3} textAnchor="start" fill="var(--color-muted)" fontSize={7.5} fontFamily="var(--font-mono)" opacity={0.7}>
                  090°
                </text>
                <text x={cx} y={cy + 164 * ORBIT_TILT_Y + 13} textAnchor="middle" fill="var(--color-muted)" fontSize={7.5} fontFamily="var(--font-mono)" opacity={0.7}>
                  180°
                </text>
                <text x={cx - 172} y={cy + 3} textAnchor="end" fill="var(--color-muted)" fontSize={7.5} fontFamily="var(--font-mono)" opacity={0.7}>
                  270°
                </text>

                {/* Crosshair grid axes on tilted plane */}
                <line
                  x1={cx - 154}
                  y1={cy}
                  x2={cx + 154}
                  y2={cy}
                  stroke="var(--color-edge)"
                  strokeOpacity={0.28}
                  strokeWidth={1}
                />
                <line
                  x1={cx}
                  y1={cy - 154 * ORBIT_TILT_Y}
                  x2={cx}
                  y2={cy + 154 * ORBIT_TILT_Y}
                  stroke="var(--color-edge)"
                  strokeOpacity={0.28}
                  strokeWidth={1}
                />

                {/* 3D Concentric elliptical orbit rings */}
                {([1, 2, 3] as const).map((ring) => {
                  const isRingActive = activeMeta?.ring === ring;
                  const rx = RING_RADII[ring];
                  const ry = rx * ORBIT_TILT_Y;
                  return (
                    <g key={ring}>
                      {isRingActive && (
                        <ellipse
                          cx={cx}
                          cy={cy}
                          rx={rx}
                          ry={ry}
                          fill="none"
                          stroke="var(--color-telemetry)"
                          strokeOpacity={0.22}
                          strokeWidth={5}
                        />
                      )}
                      <ellipse
                        cx={cx}
                        cy={cy}
                        rx={rx}
                        ry={ry}
                        fill="none"
                        stroke={isRingActive ? 'var(--color-telemetry)' : 'var(--color-edge)'}
                        strokeWidth={isRingActive ? 1.7 : 1}
                        strokeDasharray={isRingActive ? undefined : '4 6'}
                        opacity={isRingActive ? 0.96 : 0.65}
                        className="transition-all duration-300"
                      />
                    </g>
                  );
                })}

                {/* Curved 3D energy trajectory arc & flowing signal pulse from CORE to active node */}
                {activeMeta && (
                  <g key={`arc-${activeEntry?.id}`}>
                    <path
                      d={`M ${cx} ${cy - 4} Q ${arcMidX} ${arcMidY} ${activeNx} ${activeNy - 4}`}
                      fill="none"
                      stroke="var(--color-telemetry)"
                      strokeOpacity={0.22}
                      strokeWidth={4.5}
                      strokeLinecap="round"
                    />
                    <path
                      d={`M ${cx} ${cy - 4} Q ${arcMidX} ${arcMidY} ${activeNx} ${activeNy - 4}`}
                      fill="none"
                      stroke="var(--color-telemetry)"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                      className="mc-beam-lock"
                    />
                    <path
                      d={`M ${cx} ${cy - 4} Q ${arcMidX} ${arcMidY} ${activeNx} ${activeNy - 4}`}
                      fill="none"
                      stroke="#ffffff"
                      strokeOpacity={0.8}
                      strokeWidth={1.2}
                      strokeDasharray="4 14"
                      strokeLinecap="round"
                      className="mc-signal-flow"
                    />
                  </g>
                )}

                {/* Academic Origin 3D Core (floating over subtle holographic pedestal shadow) */}
                <ellipse cx={cx} cy={cy + 20} rx={19} ry={7} fill="var(--color-void)" opacity={0.55} />
                <circle
                  cx={cx}
                  cy={cy}
                  r={27}
                  fill="var(--color-accent)"
                  fillOpacity={0.14}
                  className="mc-core-breathe"
                />
                <ellipse
                  cx={cx}
                  cy={cy + 1}
                  rx={31}
                  ry={11}
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeOpacity={0.45}
                  strokeWidth={1}
                  strokeDasharray="3 4"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={20}
                  fill="url(#mc-core-3d)"
                  stroke="var(--color-accent)"
                  strokeWidth={1.6}
                />
                <text
                  x={cx}
                  y={cy - 2}
                  textAnchor="middle"
                  fill="var(--color-accent)"
                  fontSize={7.5}
                  fontWeight={600}
                  fontFamily="var(--font-mono)"
                >
                  CORE
                </text>
                <text
                  x={cx}
                  y={cy + 8.5}
                  textAnchor="middle"
                  fill="var(--color-primary)"
                  fontSize={7.5}
                  fontFamily="var(--font-mono)"
                >
                  TEL-U
                </text>

                {/* Clickable 3D orbital station nodes with target lock reticle & anti-collision callout pills */}
                {experiences.map((entry, idx) => {
                  const meta = orbitMetaOf(entry.id, idx);
                  const rad = (meta.angleDeg * Math.PI) / 180;
                  const r = RING_RADII[meta.ring];
                  const nx = cx + Math.cos(rad) * r;
                  const ny = cy + Math.sin(rad) * r * ORBIT_TILT_Y;
                  const isSelected = entry.id === activeEntry?.id;
                  const liftY = isSelected ? 5 : 2;
                  const sy = ny - liftY;

                  // Place callout chip cleanly outside the ring so it never overlaps lines
                  const labelRight = Math.cos(rad) >= 0;
                  const lx = nx + (labelRight ? 18 : -18);
                  const ly = sy + (Math.sin(rad) >= 0 ? 18 : -18);
                  const pillW = 46;
                  const pillH = 16;
                  const pillX = labelRight ? lx : lx - pillW;
                  const pillY = ly - pillH / 2;

                  return (
                    <g
                      key={entry.id}
                      onClick={() => selectStation(idx)}
                      className="cursor-pointer"
                    >
                      {/* Ground-plane shadow + hologram elevation stem */}
                      <ellipse cx={nx} cy={ny + 2} rx={isSelected ? 8 : 5} ry={3.2} fill="var(--color-void)" opacity={0.6} />
                      <line
                        x1={nx}
                        y1={ny}
                        x2={nx}
                        y2={sy}
                        stroke={isSelected ? 'var(--color-telemetry)' : 'var(--color-accent)'}
                        strokeOpacity={0.65}
                        strokeWidth={1}
                      />

                      {/* Rotating target lock reticle + sonar pulse on active node */}
                      {isSelected && (
                        <>
                          <circle
                            cx={nx}
                            cy={sy}
                            r={16}
                            fill="var(--color-telemetry)"
                            className="mc-orbit-pulse"
                          />
                          <g className="mc-gyro-ccw" style={{ transformOrigin: `${nx}px ${sy}px` }}>
                            <circle
                              cx={nx}
                              cy={sy}
                              r={13}
                              fill="none"
                              stroke="var(--color-telemetry)"
                              strokeWidth={1.3}
                              strokeDasharray="6 4"
                            />
                          </g>
                        </>
                      )}

                      {/* 3D shaded orbital planetoid */}
                      <circle
                        cx={nx}
                        cy={sy}
                        r={isSelected ? 7.5 : 5.5}
                        fill={isSelected ? 'url(#mc-node-active-3d)' : 'url(#mc-node-idle-3d)'}
                        stroke="var(--color-void)"
                        strokeWidth={1.6}
                      />

                      {/* Leader line + anti-collision floating callout pill */}
                      <line
                        x1={nx + (labelRight ? 8 : -8)}
                        y1={sy + (Math.sin(rad) >= 0 ? 5 : -5)}
                        x2={lx}
                        y2={ly}
                        stroke={isSelected ? 'var(--color-telemetry)' : 'var(--color-edge)'}
                        strokeOpacity={isSelected ? 0.85 : 0.65}
                        strokeWidth={1}
                      />
                      <rect
                        x={pillX}
                        y={pillY}
                        width={pillW}
                        height={pillH}
                        rx={4}
                        fill="var(--color-void)"
                        fillOpacity={0.86}
                        stroke={isSelected ? 'var(--color-telemetry)' : 'var(--color-edge)'}
                        strokeWidth={isSelected ? 1.1 : 0.8}
                      />
                      <text
                        x={pillX + pillW / 2}
                        y={pillY + 10.8}
                        textAnchor="middle"
                        fill={isSelected ? 'var(--color-telemetry)' : 'var(--color-muted)'}
                        fontSize={8.5}
                        fontFamily="var(--font-mono)"
                        fontWeight={isSelected ? 600 : 400}
                      >
                        {meta.code}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Live Telemetry Strip — real data from the active orbital station */}
            {activeEntry && (
              <div className="grid grid-cols-3 gap-1.5 border-t border-edge/70 pt-2.5 text-center">
                <div className="mc-glass-chip rounded-lg border border-edge/70 px-2 py-1.5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    {language === 'id' ? 'Periode' : 'Window'}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10.5px] font-medium tabular-nums text-primary">
                    {formatShortRange(activeEntry.startDate, activeEntry.endDate, language, t.present)}
                  </p>
                </div>
                <div className="mc-glass-chip rounded-lg border border-edge/70 px-2 py-1.5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    {language === 'id' ? 'Lokasi' : 'Sector'}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10.5px] font-medium text-primary">
                    {activeEntry.location}
                  </p>
                </div>
                <div className="mc-glass-chip rounded-lg border border-edge/70 px-2 py-1.5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    {language === 'id' ? 'Muatan' : 'Payload'}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10.5px] font-medium tabular-nums text-telemetry">
                    {activeEntry.stack?.length ?? 0} Tech · {activeEntry.highlights.length}{' '}
                    {language === 'id' ? 'Log' : 'Logs'}
                  </p>
                </div>
              </div>
            )}

            {origin && (
              <p className="border-t border-edge/80 pt-2 text-center font-mono text-[11px] text-muted">
                CORE-00 · {origin.institution} ({origin.startYear}–
                {origin.endYear === 'present' ? t.present : origin.endYear})
              </p>
            )}
          </div>
        </GlassPanel>

        {/* Right on desktop / First on mobile: Equal-Height Active Station Dossier */}
        <div className="order-1 flex flex-col lg:order-2 lg:col-span-7">
          {activeEntry && activeMeta && (
            <GlassPanel
              code={activeMeta.code}
              title={activeMeta.sectorTag[language]}
              headerRight={
                <TelemetryBadge tone="accent">
                  {experienceTypeLabel[activeEntry.type]}
                </TelemetryBadge>
              }
              active
              className="flex h-full flex-col"
            >
              <div
                key={activeEntry.id}
                className={`${slideDir > 0 ? 'mc-slide-next' : 'mc-slide-prev'} flex flex-1 flex-col justify-between p-4 sm:px-5 sm:py-4`}
              >
                <div>
                  <div className="border-b border-edge/60 pb-2.5">
                    <p className="font-mono text-[11px] tracking-[0.06em] text-muted">
                      {`${formatMonth(activeEntry.startDate, language)} — ${
                        activeEntry.endDate === 'present'
                          ? t.present
                          : formatMonth(activeEntry.endDate, language)
                      }`}
                      {activeEntry.location ? ` · ${activeEntry.location}` : ''}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold tracking-[-0.015em] text-primary sm:text-xl">
                      {activeEntry.role}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-telemetry sm:text-sm">
                      {activeEntry.organization}
                    </p>
                  </div>

                  <p className="mt-2.5 text-[13px] leading-relaxed text-muted text-pretty md:text-justify md:hyphens-auto">
                    {activeEntry.summary}
                  </p>

                  <ul className="mt-2.5 space-y-1.5 text-[13px] leading-relaxed text-primary/90 md:text-justify md:hyphens-auto">
                    {activeEntry.highlights.slice(0, 2).map((h) => (
                      <li key={h.slice(0, 32)} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-telemetry"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3">
                  {activeEntry.stack && activeEntry.stack.length > 0 && (
                    <ul
                      aria-label="Tech stack"
                      className="flex flex-wrap gap-1.5 border-t border-edge/70 pt-2.5"
                    >
                      {activeEntry.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-edge bg-void/70 px-2 py-0.5 font-mono text-[11px] text-primary/90"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 border-t border-edge/70 pt-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      {language === 'id'
                        ? `${activeEntry.highlights.length} poin pencapaian`
                        : `${activeEntry.highlights.length} key highlights`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setOpenEntry(activeEntry)}
                      className="mc-btn-3d inline-flex min-h-9 items-center rounded-lg bg-accent px-4 text-xs font-semibold text-on-accent sm:text-sm"
                    >
                      {t.openRecord} →
                    </button>
                  </div>
                </div>
              </div>
            </GlassPanel>
          )}
        </div>
      </div>

      <Dialog
        open={openEntry !== null}
        onClose={() => setOpenEntry(null)}
        label={openEntry ? `${openEntry.role} — ${openEntry.organization}` : ''}
      >
        {openEntry && (
          <div className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-telemetry">
                  {`${formatMonth(openEntry.startDate, language)} — ${
                    openEntry.endDate === 'present'
                      ? t.present
                      : formatMonth(openEntry.endDate, language)
                  }`}
                  {openEntry.location ? ` · ${openEntry.location}` : ''}
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal text-primary">
                  {openEntry.role}
                </h2>
                <p className="mt-1 text-sm font-medium text-accent">
                  {openEntry.organization} · {experienceTypeLabel[openEntry.type]}
                </p>
              </div>
              <button type="button" onClick={() => setOpenEntry(null)} className={SECONDARY_BTN}>
                {t.close}
              </button>
            </div>

            <p className="mt-5 text-base leading-relaxed text-primary md:text-justify md:hyphens-auto">
              {openEntry.summary}
            </p>

            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-telemetry md:text-justify md:hyphens-auto">
              {openEntry.highlights.map((h) => (
                <li key={h.slice(0, 32)}>{h}</li>
              ))}
            </ul>

            {openEntry.stack && (
              <p className="mt-6 border-t border-edge pt-4 font-mono text-xs text-primary">
                {openEntry.stack.join(' · ')}
              </p>
            )}
          </div>
        )}
      </Dialog>
    </section>
  );
}
