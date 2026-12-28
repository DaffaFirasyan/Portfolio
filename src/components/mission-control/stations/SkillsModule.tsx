import { useMemo, useState } from 'react';

import GlassPanel from '@/components/mission-control/GlassPanel';
import TelemetryBadge from '@/components/mission-control/TelemetryBadge';
import { useLanguage } from '@/context/LanguageContext';
import { useExpedition } from '@/expedition/ExpeditionProvider';
import { ALL } from '@/lib/filter';
import type { Skill } from '@/types';

interface GraphNode {
  id: string;
  x: number;
  y: number;
  code: string;
}

const GRAPH_NODES: GraphNode[] = [
  { id: 'ai', x: 110, y: 42, code: 'AI · RAG' },
  { id: 'languages', x: 310, y: 42, code: 'CORE STACK' },
  { id: 'data-infra', x: 510, y: 42, code: 'DATA · CLOUD' },
  { id: 'domain', x: 710, y: 42, code: 'DESIGN · OPS' },
];

const GRAPH_EDGES: Array<[string, string]> = [
  ['ai', 'languages'],
  ['languages', 'data-infra'],
  ['data-infra', 'domain'],
  ['ai', 'data-infra'],
];

/**
 * Station 02 — Technology Command Center.
 * Combines an interactive Subsystem Topology Graph with the full 41-skill
 * filterable matrix and live Mission cross-link telemetry readout.
 */
export default function SkillsModule() {
  const { skillCategories, projects, sections, language, t } = useLanguage();
  const { jumpToProject } = useExpedition();
  const [catId, setCatId] = useState<string>(ALL);
  const [selected, setSelected] = useState<Skill | null>(null);

  const heading = sections.find((s) => s.id === 'skills')?.title ?? t.stationSkills;

  const visibleSkills = useMemo(() => {
    if (catId === ALL) {
      return skillCategories.flatMap((c) =>
        c.skills.map((skill) => ({ skill, categoryId: c.id, categoryName: c.name })),
      );
    }
    const found = skillCategories.find((c) => c.id === catId);
    return (found?.skills ?? []).map((skill) => ({
      skill,
      categoryId: found?.id ?? '',
      categoryName: found?.name ?? '',
    }));
  }, [skillCategories, catId]);

  const linkedProjects = useMemo(() => {
    if (!selected?.relatedProjectIds?.length) return [];
    return projects.filter((p) => selected.relatedProjectIds!.includes(p.id));
  }, [selected, projects]);

  // Sibling skills that share at least one real project with the active skill (constellation highlight)
  const coLinkedNames = useMemo(() => {
    const ids = selected?.relatedProjectIds;
    if (!selected || !ids?.length) return new Set<string>();
    const idSet = new Set(ids);
    const siblings = new Set<string>();
    for (const cat of skillCategories) {
      for (const s of cat.skills) {
        if (s.name !== selected.name && s.relatedProjectIds?.some((pid) => idSet.has(pid))) {
          siblings.add(s.name);
        }
      }
    }
    return siblings;
  }, [selected, skillCategories]);

  const selectedCategoryId = useMemo(() => {
    if (!selected) return null;
    return skillCategories.find((c) => c.skills.some((s) => s.name === selected.name))?.id ?? null;
  }, [selected, skillCategories]);

  const nodeMap = useMemo(() => new Map(GRAPH_NODES.map((n) => [n.id, n])), []);

  return (
    <section id="skills" className="mx-auto w-full max-w-[1120px]">
      <div className="mc-stagger-1 flex flex-wrap items-end justify-between gap-4 border-b border-edge pb-4">
        <div>
          <TelemetryBadge tone="telemetry">SYS-02 · {visibleSkills.length} MODULES</TelemetryBadge>
          <h2 className="mt-2 font-display text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-primary md:text-5xl">
            {heading}
          </h2>
        </div>

        <div className="flex w-full flex-nowrap gap-2 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0">
          <button
            type="button"
            aria-pressed={catId === ALL}
            onClick={() => setCatId(ALL)}
            className={`inline-flex min-h-9 shrink-0 items-center rounded-lg border px-3.5 text-xs font-medium transition-colors ${
              catId === ALL
                ? 'border-telemetry bg-telemetry text-on-telemetry'
                : 'border-edge bg-surface/55 text-muted hover:border-telemetry hover:text-primary'
            }`}
          >
            {t.all}
          </button>
          {skillCategories.map((cat) => {
            const active = catId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCatId(cat.id)}
                className={`inline-flex min-h-9 shrink-0 items-center rounded-lg border px-3.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-telemetry bg-telemetry text-on-telemetry'
                    : 'border-edge bg-surface/55 text-muted hover:border-telemetry hover:text-primary'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Subsystem Topology Graph */}
      <GlassPanel
        corners={false}
        className="mc-stagger-2 mt-3 hidden md:block"
      >
        <div className="px-4 py-1.5">
          <svg
            viewBox="0 0 820 72"
            className="h-[62px] w-full"
            aria-hidden="true"
          >
            {GRAPH_EDGES.map(([fromId, toId]) => {
              const a = nodeMap.get(fromId);
              const b = nodeMap.get(toId);
              if (!a || !b) return null;
              const isLit = catId === ALL || catId === fromId || catId === toId;
              const isArch = fromId === 'ai' && toId === 'data-infra';
              return isArch ? (
                <g key={`${fromId}-${toId}`}>
                  <path
                    d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} 80 ${b.x} ${b.y}`}
                    fill="none"
                    stroke={isLit ? 'var(--color-telemetry)' : 'var(--color-edge)'}
                    strokeOpacity={isLit ? 0.35 : 0.25}
                    strokeWidth={1.2}
                    strokeDasharray="4 4"
                  />
                  {isLit && (
                    <path
                      d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} 80 ${b.x} ${b.y}`}
                      fill="none"
                      stroke="var(--color-telemetry)"
                      strokeOpacity={0.85}
                      strokeWidth={1.8}
                      strokeDasharray="6 30"
                      strokeLinecap="round"
                      className="mc-signal-flow"
                    />
                  )}
                </g>
              ) : (
                <g key={`${fromId}-${toId}`}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={isLit ? 'var(--color-telemetry)' : 'var(--color-edge)'}
                    strokeOpacity={isLit ? 0.35 : 0.25}
                    strokeWidth={1.5}
                  />
                  {isLit && (
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke="var(--color-telemetry)"
                      strokeOpacity={0.9}
                      strokeWidth={2}
                      strokeDasharray="8 28"
                      strokeLinecap="round"
                      className="mc-signal-flow"
                    />
                  )}
                </g>
              );
            })}

            {GRAPH_NODES.map((node) => {
              const cat = skillCategories.find((c) => c.id === node.id);
              const isActive = catId === node.id || selectedCategoryId === node.id;
              return (
                <g
                  key={node.id}
                  onClick={() => setCatId(isActive ? ALL : node.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x={node.x - 68}
                    y={node.y - 20}
                    width={136}
                    height={40}
                    rx={8}
                    fill={isActive ? 'var(--color-elevated)' : 'var(--color-surface)'}
                    stroke={isActive ? 'var(--color-telemetry)' : 'var(--color-edge)'}
                    strokeWidth={isActive ? 1.5 : 1}
                  />
                  <text
                    x={node.x}
                    y={node.y - 3}
                    textAnchor="middle"
                    fill={isActive ? 'var(--color-telemetry)' : 'var(--color-accent)'}
                    fontSize={9}
                    fontFamily="var(--font-mono)"
                    fontWeight={600}
                  >
                    {node.code}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 11}
                    textAnchor="middle"
                    fill="var(--color-primary)"
                    fontSize={9.5}
                    fontFamily="var(--font-sans)"
                  >
                    {cat ? `${cat.skills.length} modules` : ''}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </GlassPanel>

      <ul className="mc-stagger-3 mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {visibleSkills.map(({ skill, categoryName }) => {
          const isSelected = selected?.name === skill.name;
          const isCoLinked = !isSelected && coLinkedNames.has(skill.name);
          const linkCount = skill.relatedProjectIds?.length ?? 0;
          const hasEvidence = linkCount > 0;
          return (
            <li key={`${categoryName}-${skill.name}`}>
              <button
                type="button"
                onClick={() => setSelected(skill)}
                onMouseEnter={() => setSelected(skill)}
                onFocus={() => setSelected(skill)}
                className={`mc-glass-chip flex min-h-9 w-full items-center justify-between gap-1.5 rounded-lg border px-2.5 py-1 text-left text-xs transition-all duration-200 sm:text-[13px] ${
                  isSelected
                    ? 'mc-skill-pulse border-telemetry text-telemetry shadow-[0_0_16px_rgba(56,189,248,0.22)]'
                    : isCoLinked
                      ? 'border-accent/60 text-accent shadow-[0_0_12px_rgba(245,185,66,0.12)]'
                      : 'border-edge/80 text-primary hover:border-telemetry/60'
                }`}
              >
                <span className="truncate font-medium">{skill.name}</span>
                {hasEvidence && (
                  <span className="inline-flex shrink-0 items-center gap-1">
                    {isSelected && (
                      <span className="font-mono text-[10px] font-semibold tabular-nums text-telemetry">
                        {linkCount}
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? 'bg-telemetry' : 'bg-accent'
                      }`}
                    />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <GlassPanel
        corners={false}
        active={Boolean(selected && linkedProjects.length > 0)}
        className="mt-4 px-5 py-3"
      >
        <div
          aria-live="polite"
          className="flex min-h-10 flex-wrap items-center justify-between gap-4"
        >
          {selected && linkedProjects.length > 0 ? (
            <>
              <p className="text-sm text-primary">
                <span className="font-mono text-xs font-semibold uppercase text-telemetry">
                  {selected.name}
                </span>
                <span className="mx-2 font-mono text-[11px] tabular-nums text-accent">
                  [{linkedProjects.length} {language === 'id' ? 'misi' : linkedProjects.length === 1 ? 'mission' : 'missions'}]
                </span>
                <span className="text-muted">{t.usedInLabel}: </span>
                {linkedProjects.map((p) => p.title).join(', ')}
              </p>
              <div className="flex flex-wrap gap-2">
                {linkedProjects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => jumpToProject(p.id)}
                    className="inline-flex min-h-9 items-center rounded-lg border border-accent bg-accent/10 px-3.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-on-accent"
                  >
                    {t.openProject} →
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p className="font-mono text-xs text-muted">{t.selectSkillHint}</p>
          )}
        </div>
      </GlassPanel>
    </section>
  );
}
