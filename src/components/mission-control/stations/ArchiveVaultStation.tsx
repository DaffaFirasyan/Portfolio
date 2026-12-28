import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import GlassPanel from '@/components/mission-control/GlassPanel';
import TelemetryBadge from '@/components/mission-control/TelemetryBadge';
import { useLanguage } from '@/context/LanguageContext';
import { certificates } from '@/data/certificates';
import { useExpedition } from '@/expedition/ExpeditionProvider';
import { cycleIndex } from '@/lib/cycle';
import { CATEGORY_ORDER, groupByCategory } from '@/lib/group';
import Dialog from '@/motion/Dialog';
import type { CertificateCategory } from '@/types';

const CERT_ALL = 'All' as const;
type CertFilter = typeof CERT_ALL | CertificateCategory;
const LABEL_OF = Object.fromEntries(
  groupByCategory(certificates).map((g) => [g.category, g.label]),
) as Record<CertificateCategory, string>;
const INDEXED_CERTS = certificates.map((certificate, index) => ({ certificate, index }));
const CERTS_PER_PAGE = 4;

/**
 * Station 05 — Mission Archive & Academic Origin.
 * Paginates all 14 verified certificate scans cleanly (4 per page, zero nested scroll)
 * with category filtering and keyboard-accessible full-resolution lightbox inspection.
 */
export default function ArchiveVaultStation() {
  const { education, sections, t } = useLanguage();
  const { registerStepHandler } = useExpedition();
  const [category, setCategory] = useState<CertFilter>(CERT_ALL);
  const [page, setPage] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [openAt, setOpenAt] = useState<number | null>(null);
  const [imageBroken, setImageBroken] = useState(false);

  const heading = sections.find((s) => s.id === 'education')?.title ?? t.stationEducation;

  const getCategoryLabel = (name: CertFilter): string => {
    if (name === CERT_ALL) return t.all;
    switch (name) {
      case 'competition':
        return t.catCompetition;
      case 'professional':
        return t.catProfessional;
      case 'bootcamp':
        return t.catBootcamp;
      case 'course':
        return t.catCourse;
      case 'workshop':
        return t.catWorkshop;
      default:
        return LABEL_OF[name] ?? name;
    }
  };

  const visible = useMemo(
    () =>
      category === CERT_ALL
        ? INDEXED_CERTS
        : INDEXED_CERTS.filter(({ certificate }) => certificate.category === category),
    [category],
  );

  const totalPages = Math.max(1, Math.ceil(visible.length / CERTS_PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);
  const start = safePage * CERTS_PER_PAGE;
  const pageSlice = visible.slice(start, start + CERTS_PER_PAGE);

  // Pin this station: scroll glides horizontally through all 4 certificate pages before warping
  useEffect(() => {
    registerStepHandler((dir) => {
      const nextPage = safePage + dir;
      if (nextPage < 0 || nextPage >= totalPages) return false;
      setSlideDir(dir);
      setPage(nextPage);
      return true;
    });
    return () => registerStepHandler(null);
  }, [safePage, totalPages, registerStepHandler]);

  const stepLightbox = useCallback((delta: number) => {
    setImageBroken(false);
    setOpenAt((at) => (at === null ? at : cycleIndex(at, certificates.length, delta)));
  }, []);

  useEffect(() => {
    if (openAt === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') stepLightbox(1);
      if (event.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openAt, stepLightbox]);

  const shown = openAt === null ? null : certificates[openAt];
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = openAt !== null;
  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);

  const degree = education[0];

  return (
    <section id="education" className="mx-auto w-full max-w-[1120px]">
      <div className="mc-stagger-1 flex flex-wrap items-end justify-between gap-4 border-b border-edge pb-4">
        <div>
          <TelemetryBadge tone="telemetry">ARC-05 · {certificates.length} VERIFIED SCANS</TelemetryBadge>
          <h2 className="mt-2 font-display text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-primary md:text-5xl">
            {heading}
          </h2>
          {degree && (
            <p className="mt-2 text-sm text-primary">
              <span className="font-medium">{degree.degree}</span>
              <span className="text-muted">
                {` · ${degree.institution} (${degree.startYear} — ${
                  degree.endYear === 'present' ? t.present : degree.endYear
                })`}
                {degree.gpa ? ` · ${t.gpaLabel}: ${degree.gpa}` : ''}
              </span>
            </p>
          )}
        </div>

        <div className="flex w-full flex-nowrap items-center gap-4 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0">
          {[CERT_ALL, ...CATEGORY_ORDER].map((name) => {
            const count =
              name === CERT_ALL
                ? certificates.length
                : certificates.filter((c) => c.category === name).length;
            if (count === 0) return null;
            const isSelected = name === category;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${getCategoryLabel(name)} ${count}`}
                onClick={() => {
                  setCategory(name);
                  setPage(0);
                }}
                className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm transition-colors ${
                  isSelected
                    ? 'font-semibold text-telemetry underline decoration-telemetry decoration-2 underline-offset-8'
                    : 'text-muted hover:text-primary'
                }`}
              >
                {getCategoryLabel(name)}
                <span aria-hidden="true" className="tabular-nums text-muted">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ul
        key={`${category}-${safePage}`}
        className={`${slideDir > 0 ? 'mc-slide-next' : 'mc-slide-prev'} mc-stagger-2 mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4`}
      >
        {pageSlice.map(({ certificate: c, index }) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => {
                setImageBroken(false);
                setOpenAt(index);
              }}
              aria-label={`${c.title} — ${c.issuer}`}
              className="group block h-full w-full text-left"
            >
              <GlassPanel
                corners={false}
                tilt
                className="flex h-full flex-col p-2.5 transition-colors group-hover:border-telemetry sm:p-3"
              >
                <span className="block overflow-hidden rounded-md border border-edge/80 bg-void/70 p-1.5">
                  <img
                    src={c.thumbnailUrl}
                    alt=""
                    width={320}
                    height={200}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-contain"
                  />
                </span>
                <span className="mt-2.5 block text-xs font-medium leading-snug text-primary group-hover:text-telemetry sm:mt-3 sm:text-sm">
                  {c.title}
                </span>
                <span className="mt-1 block font-mono text-[10px] text-muted sm:text-[11px]">
                  {c.issuer}
                </span>
              </GlassPanel>
            </button>
          </li>
        ))}
      </ul>

      <div className="mc-stagger-3 mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-edge pt-4">
        <p className="font-mono text-xs tabular-nums text-muted">
          {t.certificatesHeading}: {t.pageOf(start + 1, start + pageSlice.length, visible.length)}
        </p>

        {totalPages > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={safePage === 0}
              aria-label={t.previousCertAria}
              className="inline-flex min-h-9 items-center rounded-lg border border-edge bg-surface/65 px-3.5 text-xs font-medium text-primary hover:border-telemetry hover:text-telemetry disabled:opacity-35"
            >
              ← {t.previous}
            </button>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs tabular-nums text-telemetry">
                {safePage + 1} / {totalPages}
              </span>
              <div
                aria-hidden="true"
                className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-edge/70 sm:block"
              >
                <div
                  className="h-full rounded-full bg-telemetry transition-all duration-300 ease-out"
                  style={{ width: `${((safePage + 1) / totalPages) * 100}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={safePage >= totalPages - 1}
              aria-label={t.nextCertAria}
              className="inline-flex min-h-9 items-center rounded-lg border border-edge bg-surface/65 px-3.5 text-xs font-medium text-primary hover:border-telemetry hover:text-telemetry disabled:opacity-35"
            >
              {t.next} →
            </button>
          </div>
        )}
      </div>

      <Dialog
        open={shown !== null}
        onClose={() => setOpenAt(null)}
        label={shown ? `${shown.title}, enlarged` : ''}
        wide
      >
        {shown && (
          <div className="p-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-telemetry">
              {shown.issuer}
            </p>
            <h2 className="mt-2 text-3xl font-normal tracking-[-0.02em] break-words text-primary">
              {shown.title}
            </h2>
            <p className="mt-2 text-sm text-muted">{shown.skills.join(' · ')}</p>

            {imageBroken ? (
              <p className="mt-6 rounded-lg border border-edge p-8 text-center text-muted">
                {t.scanError(shown.issuer)}
              </p>
            ) : (
              <img
                src={shown.imageUrl}
                alt={`${shown.title}, issued by ${shown.issuer}`}
                onError={() => setImageBroken(true)}
                decoding="async"
                className="mx-auto mt-6 max-h-[60vh] w-auto max-w-full rounded-lg border border-edge object-contain"
              />
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label={t.previousCertAria}
                className="inline-flex min-h-11 items-center rounded-lg border border-edge px-5 text-sm text-muted hover:border-telemetry hover:text-primary"
              >
                {t.previous}
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label={t.nextCertAria}
                className="inline-flex min-h-11 items-center rounded-lg border border-edge px-5 text-sm text-muted hover:border-telemetry hover:text-primary"
              >
                {t.next}
              </button>
              <p className="font-mono text-xs text-telemetry">
                {`${(openAt ?? 0) + 1} / ${certificates.length}`}
              </p>
              {shown.credentialUrl && (
                <a
                  href={shown.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm text-accent"
                >
                  {t.verifyCredential}
                </a>
              )}
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpenAt(null)}
                className="ml-auto inline-flex min-h-11 items-center rounded-lg border border-edge px-5 text-sm font-semibold text-primary hover:border-telemetry"
              >
                {t.close}
              </button>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
