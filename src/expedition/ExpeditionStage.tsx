import { useState } from 'react';

import { AstronautWarpPilot } from '@/components/mission-control/AstronautGuide';
import ArchiveVaultStation from '@/components/mission-control/stations/ArchiveVaultStation';
import CommanderDossier from '@/components/mission-control/stations/CommanderDossier';
import MissionGridStation from '@/components/mission-control/stations/MissionGridStation';
import OrbitTimelineStation from '@/components/mission-control/stations/OrbitTimelineStation';
import SkillsModule from '@/components/mission-control/stations/SkillsModule';
import TransmissionStation from '@/components/mission-control/stations/TransmissionStation';
import { useLanguage } from '@/context/LanguageContext';
import { STORY_CHAPTERS } from '@/data/storyline';
import { stationTitle } from './ExpeditionBar';
import { STATION_IDS, useExpedition } from './ExpeditionProvider';

function StationBackdrop({ variant }: { variant: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 720"
      className="pointer-events-none fixed inset-0 -z-[5] h-full w-full opacity-25"
      preserveAspectRatio="xMidYMid slice"
    >
      <circle
        cx={variant % 2 === 0 ? 960 : 240}
        cy={variant % 3 === 0 ? 180 : 540}
        r={320}
        fill="none"
        stroke="var(--color-edge)"
        strokeWidth={1}
        strokeDasharray="4 8"
      />
      <circle
        cx={variant % 2 === 0 ? 960 : 240}
        cy={variant % 3 === 0 ? 180 : 540}
        r={200}
        fill="none"
        stroke="var(--color-telemetry)"
        strokeOpacity={0.25}
        strokeWidth={1}
      />
    </svg>
  );
}

/**
 * Full-viewport Mission Control orchestrator rendering the active station module.
 * Handles the unobstructed 3D warp tunnel HUD during flight and delegates each
 * sector to its own modular station component under `src/components/mission-control/stations/`.
 */
export default function ExpeditionStage() {
  const { language, t } = useLanguage();
  const { stationId, stationIndex, travelPhase, travelDir, travelTargetId, travelTargetIndex } =
    useExpedition();
  const [initialStation] = useState(stationId);
  const [hasNavigated, setHasNavigated] = useState(false);

  if (!hasNavigated && (travelPhase !== 'idle' || stationId !== initialStation)) {
    setHasNavigated(true);
  }

  if (travelPhase === 'warping') {
    const destId = travelTargetId ?? stationId;
    const destIdx = travelTargetIndex ?? stationIndex;
    const destTitle = stationTitle(destId, t);
    const chapter = STORY_CHAPTERS[destId];

    return (
      <div
        role="status"
        aria-live="polite"
        className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center"
      >
        {/* Soft cinematic hyper-jump radial flash */}
        <div
          aria-hidden="true"
          className="mc-warp-flash pointer-events-none absolute h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,var(--color-telemetry)_0%,var(--color-accent)_35%,transparent_72%)]"
        />
        <div className="warp-hud relative max-w-xl">
          <AstronautWarpPilot />
          <p className="font-mono text-[11px] font-semibold tracking-[0.26em] tabular-nums text-telemetry uppercase">
            SECTOR {t.stationOf(destIdx + 1, STATION_IDS.length)} · {chapter.code} · HYPER-JUMP
          </p>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-px w-32 bg-gradient-to-r from-transparent via-telemetry to-transparent"
          />
          <p className="mt-3 font-display text-4xl font-normal tracking-[-0.02em] text-primary sm:text-6xl">
            {destTitle}
          </p>
          <p className="mt-3 font-mono text-xs tracking-[0.08em] text-muted sm:text-sm">
            {chapter.warpLine[language]}
          </p>
        </div>
      </div>
    );
  }

  const animateArrival = hasNavigated || stationId !== initialStation;
  const phaseClass =
    travelPhase === 'departing'
      ? travelDir > 0
        ? 'expedition-depart-fwd pointer-events-none'
        : 'expedition-depart-back pointer-events-none'
      : animateArrival
        ? travelDir > 0
          ? 'expedition-arrive-fwd'
          : 'expedition-arrive-back'
        : '';

  return (
    <div
      key={stationId}
      className={`${phaseClass} relative flex min-h-[100svh] items-start px-4 pt-20 pb-36 sm:items-center sm:px-6 md:px-10 lg:h-[100svh] lg:overflow-hidden lg:py-20`}
    >
      <StationBackdrop variant={stationIndex} />
      {stationId === 'home' && <CommanderDossier />}
      {stationId === 'skills' && <SkillsModule />}
      {stationId === 'experience' && <OrbitTimelineStation />}
      {stationId === 'projects' && <MissionGridStation />}
      {stationId === 'education' && <ArchiveVaultStation />}
      {stationId === 'contact' && <TransmissionStation />}
    </div>
  );
}
