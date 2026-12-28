import { useLanguage } from '@/context/LanguageContext';
import Dialog from '@/motion/Dialog';
import { usePassport } from '@/passport/PassportProvider';
import StampMark from '@/passport/StampMark';
import { stampHint, stampName } from '@/passport/stampName';
import { ALL_STAMPS, TOTAL, isSecret, sectionsComplete } from '@/passport/stamps';
import { STATION_IDS, useExpedition } from './ExpeditionProvider';
import { stationTitle } from './ExpeditionBar';

const MAP_POINTS: Array<{ x: number; y: number }> = [
  { x: 75, y: 120 },
  { x: 185, y: 58 },
  { x: 300, y: 126 },
  { x: 415, y: 56 },
  { x: 525, y: 124 },
  { x: 625, y: 66 },
];

/**
 * Combined Star Atlas Jump Map & Night Passport dialog.
 * Lets visitors see their current station ("You are here"), jump directly to
 * any of the 6 stations in 1 click, and inspect collected & secret stamps.
 */
export default function StarAtlasDialog() {
  const { t, sections, profile } = useLanguage();
  const { stamps, has, soundOn, setSoundOn } = usePassport();
  const { mode, stationIndex, goToStation, setMode, atlasOpen, setAtlasOpen } = useExpedition();

  const handleSelectStation = (idx: number) => {
    setAtlasOpen(false);
    if (mode === 'expedition') {
      goToStation(idx);
    } else {
      const id = STATION_IDS[idx];
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Dialog open={atlasOpen} onClose={() => setAtlasOpen(false)} label={t.starAtlas} wide>
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-normal tracking-[-0.02em] text-primary">
              {t.starAtlas} · {t.passport} ({stamps.length}/{TOTAL})
            </h2>
            <p className="mt-1.5 max-w-[54ch] text-sm text-muted">{t.passportHint}</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setAtlasOpen(false);
                setMode(mode === 'expedition' ? 'read' : 'expedition');
              }}
              className="inline-flex min-h-10 items-center rounded-full border border-edge px-4 text-xs font-medium text-primary hover:border-primary"
            >
              {mode === 'expedition' ? t.viewRead : t.viewMap}
            </button>
            <button
              type="button"
              onClick={() => setAtlasOpen(false)}
              className="inline-flex min-h-10 items-center rounded-full border border-edge px-4 text-sm font-medium text-primary hover:border-primary"
            >
              {t.close}
            </button>
          </div>
        </div>

        {/* Interactive 6-station Constellation Route Chart */}
        <div className="mt-6 border border-edge bg-void p-4">
          <svg
            viewBox="0 0 700 185"
            role="img"
            aria-label={t.starAtlas}
            className="h-auto w-full"
          >
            <polyline
              points={MAP_POINTS.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="var(--color-edge)"
              strokeWidth={1.5}
              strokeDasharray="4 6"
            />

            {STATION_IDS.map((id, idx) => {
              const pt = MAP_POINTS[idx];
              const isCurrent = mode === 'expedition' && idx === stationIndex;
              const visited = has(id);
              const label = stationTitle(id, t);
              return (
                <g
                  key={id}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${String(idx + 1).padStart(2, '0')} ${label}`}
                  onClick={() => handleSelectStation(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectStation(idx);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <circle r={24} fill="transparent" />
                  {isCurrent && (
                    <circle
                      r={15}
                      fill="var(--color-accent)"
                      fillOpacity={0.2}
                      stroke="var(--color-accent)"
                      strokeWidth={1.2}
                    />
                  )}
                  <circle
                    r={isCurrent ? 7 : 5.5}
                    fill={isCurrent || visited ? 'var(--color-accent)' : 'var(--color-void)'}
                    stroke={isCurrent || visited ? 'var(--color-accent)' : 'var(--color-primary)'}
                    strokeWidth={1.5}
                  />
                  <text
                    y={-18}
                    textAnchor="middle"
                    fill="var(--color-muted)"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </text>
                  <text
                    y={27}
                    textAnchor="middle"
                    fill={isCurrent ? 'var(--color-accent)' : 'var(--color-primary)'}
                    fontSize="10.5"
                    fontFamily="var(--font-sans)"
                    fontWeight={isCurrent ? 600 : 400}
                  >
                    {label.split(' ')[0]}
                  </text>
                  {isCurrent && (
                    <text
                      y={41}
                      textAnchor="middle"
                      fill="var(--color-accent)"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                    >
                      {t.youAreHere}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Night Passport 10-Stamp Collection */}
        <ul className="mt-7 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-5">
          {ALL_STAMPS.map((id) => {
            const earned = has(id);
            return (
              <li key={id} className="flex flex-col items-center gap-1.5 text-center">
                <StampMark
                  stampId={id}
                  label={stampName(id, sections, t)}
                  earned={earned}
                  className="h-16 w-16"
                />
                <span className="text-xs font-medium text-primary">
                  {isSecret(id) && !earned ? t.secretStamp : stampName(id, sections, t)}
                </span>
                {isSecret(id) && !earned && (
                  <span className="text-[11px] text-pretty text-muted">{stampHint(id, t)}</span>
                )}
              </li>
            );
          })}
        </ul>

        {sectionsComplete(stamps) && (
          <div className="mt-7 border-t border-edge pt-5">
            <p className="font-display text-2xl text-primary">{t.completeTitle}</p>
            <p className="mt-1.5 max-w-[48ch] text-sm text-muted text-pretty">{t.completeNote}</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
            >
              {t.emailMe}
            </a>
          </div>
        )}

        <label className="mt-6 flex min-h-10 items-center gap-3 text-sm text-primary">
          <input
            type="checkbox"
            checked={soundOn}
            onChange={(event) => setSoundOn(event.target.checked)}
            className="h-4 w-4 accent-accent"
          />
          {t.sound}
        </label>
      </div>
    </Dialog>
  );
}
