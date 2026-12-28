import { useLanguage } from '@/context/LanguageContext';
import { usePassport } from '@/passport/PassportProvider';
import { STATION_IDS, useExpedition, type StationId } from './ExpeditionProvider';

export function stationTitle(id: StationId, t: ReturnType<typeof useLanguage>['t']): string {
  switch (id) {
    case 'home':
      return t.stationProfile;
    case 'skills':
      return t.stationSkills;
    case 'experience':
      return t.stationExperience;
    case 'projects':
      return t.stationProjects;
    case 'education':
      return t.stationEducation;
    case 'contact':
      return t.stationContact;
  }
}

/**
 * Persistent guided navigation bar anchored at the bottom in Expedition mode.
 * Gives zero-effort 1-click Previous / Next progression, clickable progress
 * stations, and clear orientation ("01 / 06 · Profile & Research").
 */
export default function ExpeditionBar() {
  const { t } = useLanguage();
  const { has } = usePassport();
  const {
    stationIndex,
    stationId,
    travelTargetIndex,
    travelTargetId,
    isTraveling,
    goToStation,
    nextStation,
    prevStation,
  } = useExpedition();

  const shownIndex = travelTargetIndex ?? stationIndex;
  const shownId = travelTargetId ?? stationId;
  const isFirst = shownIndex === 0;
  const isLast = shownIndex === STATION_IDS.length - 1;
  const activeName = stationTitle(shownId, t);

  return (
    <div
      role="region"
      aria-label={t.starAtlas}
      className="mc-glass-bar fixed inset-x-0 bottom-0 z-30 border-t border-edge/75 px-4 sm:px-6 md:px-10"
    >
      <div className="mx-auto flex h-16 w-full max-w-[1120px] items-center justify-between gap-2.5 sm:gap-4">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">
          <span className="shrink-0 rounded-md border border-telemetry/35 bg-surface/75 px-2 py-1 font-mono text-[11px] tracking-[0.12em] tabular-nums text-telemetry sm:px-2.5 sm:text-xs sm:tracking-[0.14em]">
            {t.stationOf(shownIndex + 1, STATION_IDS.length)}
          </span>
          <span className="truncate text-xs font-medium text-primary sm:text-sm">
            {activeName}
          </span>

          <div className="hidden items-center gap-1.5 md:flex">
            {STATION_IDS.map((id, idx) => {
              const current = idx === shownIndex;
              const visited = has(id);
              const label = stationTitle(id, t);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => goToStation(idx)}
                  aria-label={`${String(idx + 1).padStart(2, '0')} ${label}`}
                  aria-current={current ? 'step' : undefined}
                  title={label}
                  className="inline-flex h-7 items-center px-0.5"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-1.5 rounded-full transition-all duration-200 motion-reduce:transition-none ${
                      current
                        ? 'w-7 bg-telemetry'
                        : visited
                          ? 'w-2.5 bg-accent/65 hover:bg-accent'
                          : 'w-2 bg-edge hover:bg-muted'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={prevStation}
            disabled={isFirst || isTraveling}
            aria-label={
              isFirst ? t.previous : t.prevSection(stationTitle(STATION_IDS[shownIndex - 1], t))
            }
            className="inline-flex min-h-10 items-center rounded-lg border border-edge bg-surface/65 px-3 text-xs font-medium text-primary transition-colors hover:border-telemetry hover:text-telemetry disabled:opacity-35 sm:px-4 sm:text-sm"
          >
            ← <span className="ml-1 hidden sm:inline">{t.previous}</span>
          </button>
          <button
            type="button"
            onClick={nextStation}
            disabled={isTraveling}
            aria-label={
              isLast ? t.backToStart : t.nextSection(stationTitle(STATION_IDS[shownIndex + 1], t))
            }
            className="mc-btn-3d inline-flex min-h-10 items-center rounded-lg bg-accent px-3.5 text-xs font-semibold text-on-accent disabled:opacity-60 sm:px-5 sm:text-sm"
          >
            {isLast ? `${t.backToStart} ↺` : `${t.next} →`}
          </button>
        </div>
      </div>
    </div>
  );
}
