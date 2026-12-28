import { useEffect, useMemo, useState } from 'react';

import GlassPanel from '@/components/mission-control/GlassPanel';
import TelemetryBadge from '@/components/mission-control/TelemetryBadge';
import { useLanguage } from '@/context/LanguageContext';
import { missionMetaOf } from '@/data/missions';
import { useExpedition } from '@/expedition/ExpeditionProvider';
import { cycleIndex } from '@/lib/cycle';
import { ALL, categoriesOf, filterByCategory } from '@/lib/filter';
import Dialog from '@/motion/Dialog';
import type { Project } from '@/types';

const LABEL = 'font-mono text-xs uppercase tracking-[0.14em] text-telemetry';
const SECONDARY_BTN =
  'inline-flex min-h-10 items-center rounded-lg border border-edge bg-surface/65 px-4 text-sm font-medium text-primary transition-colors hover:border-telemetry hover:text-telemetry';

/**
 * Station 04 — Missions Showcase (`MSN-01` through `MSN-04`).
 * Frames every real project as an engineered mission with domain code, verified
 * status, outcome highlight, stack payload, and spacious Mission Detail Modal.
 */
export default function MissionGridStation() {
  const { projects, sections, language, t } = useLanguage();
  const { focusedProjectId, goToStation, registerStepHandler } = useExpedition();
  const [category, setCategory] = useState(ALL);
  const [selectedId, setSelectedId] = useState<string | null>(focusedProjectId);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [detailProject, setDetailProject] = useState<Project | null>(null);

  const heading = sections.find((s) => s.id === 'projects')?.title ?? t.stationProjects;
  const categories = useMemo(() => categoriesOf(projects), [projects]);
  const visible = useMemo(() => filterByCategory(projects, category), [projects, category]);
  const ordered = useMemo(
    () =>
      category === ALL
        ? [...visible].sort((a, b) => Number(b.featured) - Number(a.featured))
        : visible,
    [visible, category],
  );

  const activeIdx = Math.max(
    0,
    ordered.findIndex((p) => p.id === selectedId),
  );
  const active = ordered[activeIdx] ?? ordered[0];
  const activeMeta = active ? missionMetaOf(active.id, activeIdx) : null;
  const detailMeta = detailProject
    ? missionMetaOf(
        detailProject.id,
        Math.max(0, projects.findIndex((p) => p.id === detailProject.id)),
      )
    : null;

  const stepProject = (delta: number) => {
    if (ordered.length === 0) return;
    setSlideDir(delta >= 0 ? 1 : -1);
    const next = ordered[cycleIndex(activeIdx, ordered.length, delta)];
    setSelectedId(next.id);
  };

  // Pin this station: scroll glides horizontally through all visible missions before warping
  useEffect(() => {
    registerStepHandler((dir) => {
      const nextIdx = activeIdx + dir;
      if (nextIdx < 0 || nextIdx >= ordered.length) return false;
      setSlideDir(dir);
      setSelectedId(ordered[nextIdx].id);
      return true;
    });
    return () => registerStepHandler(null);
  }, [activeIdx, ordered, registerStepHandler]);

  return (
    <section id="projects" className="mx-auto w-full max-w-[1120px]">
      <div className="mc-stagger-1 flex flex-wrap items-end justify-between gap-4 border-b border-edge pb-3">
        <div>
          <TelemetryBadge tone="telemetry">MSN-04 · {projects.length} MISSIONS</TelemetryBadge>
          <h2 className="mt-1.5 font-display text-3xl leading-[1.08] font-normal tracking-[-0.02em] text-primary md:text-4xl">
            {heading}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap gap-3">
            {categories.map((name) => {
              const selected = name === category;
              const count =
                name === ALL ? projects.length : projects.filter((p) => p.category === name).length;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setCategory(name);
                    setSelectedId(null);
                  }}
                  className={`inline-flex min-h-9 items-center gap-1.5 text-sm transition-colors ${
                    selected
                      ? 'font-medium text-primary underline decoration-telemetry decoration-2 underline-offset-8'
                      : 'text-muted hover:text-primary'
                  }`}
                >
                  {name === ALL ? t.all : name}
                  <span aria-hidden="true" className="tabular-nums text-muted">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          {ordered.length > 1 && (
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs tabular-nums text-telemetry">
                {String(activeIdx + 1).padStart(2, '0')} / {String(ordered.length).padStart(2, '0')}
              </span>
              <div
                aria-hidden="true"
                className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-edge/70 sm:block"
              >
                <div
                  className="h-full rounded-full bg-telemetry transition-all duration-300 ease-out"
                  style={{ width: `${((activeIdx + 1) / ordered.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {active && activeMeta && (
        <div
          key={active.id}
          className={`${slideDir > 0 ? 'mc-slide-next' : 'mc-slide-prev'} mc-stagger-2 mt-4 grid items-center gap-6 lg:grid-cols-12`}
        >
          <GlassPanel
            code={activeMeta.code}
            title={activeMeta.domainCode}
            headerRight={
              <TelemetryBadge tone={activeMeta.tone} pulse={activeMeta.tone === 'online'}>
                {activeMeta.status[language]}
              </TelemetryBadge>
            }
            active
            tilt
            className="lg:col-span-6"
          >
            <div className="p-2.5">
              <img
                src={active.thumbnail}
                alt=""
                width={800}
                height={500}
                decoding="async"
                className="aspect-[16/10] max-h-[260px] w-full rounded-md object-cover object-top lg:max-h-[285px]"
              />
            </div>
          </GlassPanel>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.14em] text-telemetry uppercase">
              {[activeMeta.code, active.category, active.year, active.role]
                .filter(Boolean)
                .join(' · ')}
            </p>
            <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-primary sm:text-2xl">
              {active.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-justify md:hyphens-auto">
              {active.solution}
            </p>
            {active.outcome && (
              <p className="mt-2.5 border-l-2 border-accent pl-3 text-sm leading-relaxed text-primary md:text-justify md:hyphens-auto">
                {active.outcome}
              </p>
            )}
            <p className="mt-3 font-mono text-xs text-muted">{active.stack.join(' · ')}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setDetailProject(active)}
                className="mc-btn-3d inline-flex min-h-10 items-center rounded-lg bg-accent px-5 text-sm font-semibold text-on-accent"
              >
                {t.viewDetails} →
              </button>
              {activeMeta.externalLink && (
                <a
                  href={activeMeta.externalLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={SECONDARY_BTN}
                >
                  {activeMeta.externalLink.label[language]} ↗
                </a>
              )}
              {ordered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepProject(-1)}
                    aria-label={t.previous}
                    className={SECONDARY_BTN}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => stepProject(1)}
                    aria-label={t.next}
                    className={SECONDARY_BTN}
                  >
                    →
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {ordered.length > 1 && (
        <ul className="mc-stagger-3 mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
          {ordered.map((project, idx) => {
            const isCurrent = project.id === active?.id;
            const meta = missionMetaOf(project.id, idx);
            return (
              <li key={project.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`mc-glass-chip flex w-full items-center gap-3 rounded-xl border p-2 text-left transition-colors ${
                    isCurrent
                      ? 'border-telemetry text-primary shadow-[0_0_16px_rgba(56,189,248,0.18)]'
                      : 'border-edge/80 text-muted hover:border-telemetry/60 hover:text-primary'
                  }`}
                >
                  <img
                    src={project.thumbnail}
                    alt=""
                    width={80}
                    height={50}
                    loading="lazy"
                    decoding="async"
                    className="h-10 w-14 shrink-0 rounded object-cover object-top"
                  />
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] text-telemetry">
                      {meta.code} · {project.category}
                    </span>
                    <span className="block truncate text-xs font-medium text-primary">
                      {project.title.split('—')[0].trim()}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <Dialog
        open={detailProject !== null}
        onClose={() => setDetailProject(null)}
        label={detailProject?.title ?? ''}
        wide
      >
        {detailProject && detailMeta && (
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-[0.14em] text-telemetry uppercase">
                  {[detailMeta.code, detailProject.category, detailProject.year, detailProject.role]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-normal text-primary">
                  {detailProject.title}
                </h2>
              </div>
              <button type="button" onClick={() => setDetailProject(null)} className={SECONDARY_BTN}>
                {t.close}
              </button>
            </div>

            <div className="mt-6 rounded-lg border border-edge bg-void p-2">
              <img
                src={detailProject.thumbnail}
                alt=""
                width={800}
                height={500}
                className="aspect-[16/10] w-full rounded object-cover object-top"
              />
            </div>

            <dl className="mt-6 grid gap-6 md:grid-cols-3">
              <div>
                <dt className={LABEL}>{t.problem}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted md:text-justify md:hyphens-auto">
                  {detailProject.problem}
                </dd>
              </div>
              <div>
                <dt className={LABEL}>{t.solution}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted md:text-justify md:hyphens-auto">
                  {detailProject.solution}
                </dd>
              </div>
              {detailProject.outcome && (
                <div>
                  <dt className={LABEL}>{t.outcome}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-primary md:text-justify md:hyphens-auto">
                    {detailProject.outcome}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-edge pt-5">
              <p className="font-mono text-xs text-primary">{detailProject.stack.join(' · ')}</p>
              <div className="flex flex-wrap items-center gap-2.5">
                {detailMeta.externalLink && (
                  <a
                    href={detailMeta.externalLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={SECONDARY_BTN}
                  >
                    {detailMeta.externalLink.label[language]} ↗
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setDetailProject(null);
                    goToStation('contact');
                  }}
                  className="inline-flex min-h-10 items-center rounded-lg bg-accent px-5 text-sm font-semibold text-on-accent hover:opacity-90"
                >
                  {t.discussProject} →
                </button>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
