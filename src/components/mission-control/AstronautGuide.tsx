import { useEffect, useRef, useState } from 'react';
import { ChevronRight, RotateCcw, Send, Sparkles, X } from 'lucide-react';

import GlassPanel from '@/components/mission-control/GlassPanel';
import TelemetryBadge from '@/components/mission-control/TelemetryBadge';
import { useLanguage } from '@/context/LanguageContext';
import {
  answerMissionQuery,
  QUICK_PROMPTS,
  type AssistantAction,
  type AssistantReply,
} from '@/data/assistant';
import { certificates } from '@/data/certificates';
import { STORY_CHAPTERS } from '@/data/storyline';
import { STATION_IDS, useExpedition } from '@/expedition/ExpeditionProvider';
import { usePassport } from '@/passport/PassportProvider';

export type AstronautSize = 'sm' | 'md' | 'lg';
type ConsoleTab = 'story' | 'ai';

interface ChatMessage {
  id: number;
  sender: 'user' | 'assistant';
  text?: string;
  reply?: AssistantReply;
}

const SIZE_CLASS: Record<AstronautSize, string> = {
  sm: 'h-9 w-9',
  md: 'h-16 w-16 sm:h-[76px] sm:w-[76px]',
  lg: 'h-32 w-36 sm:h-40 sm:w-44',
};

/**
 * High-resolution transparent 3D Astronaut companion (`/astronaut/astro-idle.webp`
 * for the floating Mission AI chatbot widget, `/astronaut/astro-fly.webp` for
 * the 3D Hyper-Jump Warp Tunnel pilot).
 */
export function AstronautAvatar({
  size = 'md',
  flying = false,
}: {
  size?: AstronautSize;
  pulsing?: boolean;
  flying?: boolean;
  waving?: boolean;
}) {
  return (
    <img
      src={flying ? '/astronaut/astro-fly.webp' : '/astronaut/astro-idle.webp'}
      alt=""
      aria-hidden="true"
      decoding="async"
      draggable={false}
      className={`shrink-0 select-none object-contain drop-shadow-[0_0_16px_rgba(56,189,248,0.42)] ${
        flying ? 'mc-warp-fly' : 'mc-astronaut-float'
      } ${SIZE_CLASS[size]}`}
    />
  );
}

/**
 * Centered 3D Flying Astronaut surging across the Hyper-Jump Warp Tunnel
 * with a soft cyan-gold propulsion aura.
 */
export function AstronautWarpPilot() {
  return (
    <div className="relative mb-2 flex justify-center">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--color-telemetry)_0%,transparent_70%)] opacity-45 blur-md"
      />
      <AstronautAvatar size="lg" flying />
    </div>
  );
}

/**
 * Unified Astronaut Companion & Mission AI Console (`Ctrl+K` or click).
 * Consolidates both the 6-chapter Flight Storyline and the deterministic
 * Mission AI Assistant into a single floating Astronaut at bottom-right so
 * the rest of the viewport stays 100% clean and unobstructed.
 */
export default function AstronautWidget() {
  const { language, profile, projects, experiences, education, skillCategories } = useLanguage();
  const { mode, entered, stationId, isTraveling, enter, goToStation, jumpToProject } =
    useExpedition();
  const { earn } = usePassport();

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<ConsoleTab>('story');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const feedEndRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  const isExpedition = mode === 'expedition';
  const activeTab: ConsoleTab = isExpedition ? tab : 'ai';
  const isId = language === 'id';
  const chapterKey = entered ? stationId : 'gate';
  const chapter = STORY_CHAPTERS[chapterKey];

  const greeting = isId
    ? `Halo! Saya Mission AI. Pilih topik cepat di bawah atau tanyakan proyek AI, pengalaman kerja, tech stack (mis. FastAPI/Neo4j), maupun kontak ${profile.shortName}.`
    : `Hello! I'm Mission AI. Pick a quick topic below or ask about ${profile.shortName}'s AI missions, work experience, stack (e.g. FastAPI/Neo4j), or contact details.`;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setTab('ai');
        setOpen((prev) => !prev);
      } else if (event.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open && activeTab === 'ai') {
      inputRef.current?.focus();
    }
  }, [open, activeTab]);

  useEffect(() => {
    if (open && activeTab === 'ai' && messages.length > 0) {
      feedEndRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'end' });
    }
  }, [open, activeTab, messages]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    const reply = answerMissionQuery(trimmed, {
      language,
      profile,
      projects,
      experiences,
      education,
      skillCategories,
      certificates,
    });

    const userId = nextId.current++;
    const botId = nextId.current++;
    setMessages((prev) => [
      ...prev,
      { id: userId, sender: 'user', text: trimmed },
      { id: botId, sender: 'assistant', reply },
    ]);
    setInput('');
  };

  const handleAction = async (action: AssistantAction) => {
    if (action.copyText) {
      try {
        await navigator.clipboard.writeText(action.copyText);
        earn('reach');
        setCopiedLabel(action.label);
        setTimeout(() => setCopiedLabel(null), 2000);
      } catch {
        setCopiedLabel(null);
      }
      return;
    }

    if (action.externalUrl) {
      if (action.externalUrl === profile.cvUrl) earn('reach');
      window.open(action.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    if (action.projectId) {
      if (isExpedition) {
        jumpToProject(action.projectId);
      } else {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
      setOpen(false);
      return;
    }

    if (action.stationId) {
      if (isExpedition) {
        goToStation(action.stationId);
      } else {
        document.getElementById(action.stationId)?.scrollIntoView({ behavior: 'smooth' });
      }
      setOpen(false);
    }
  };

  const handleContinueStory = () => {
    if (!entered) {
      enter('home');
      setOpen(false);
      return;
    }
    if (chapter.nextStation) {
      goToStation(chapter.nextStation);
      setOpen(false);
    }
  };

  const latestFollowUps =
    messages.length > 0 ? messages[messages.length - 1]?.reply?.followUps ?? [] : [];
  const bottomOffset = isExpedition && entered ? 'bottom-20' : 'bottom-4';

  if (!open) {
    return (
      <div className={`fixed right-3 z-40 sm:right-6 ${bottomOffset}`}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={
            isId
              ? 'Buka Astronot & Mission AI Assistant'
              : 'Open Astronaut & Mission AI Assistant'
          }
          title={
            isExpedition
              ? `${chapter.code} · ${chapter.title[language]} · Mission AI (Ctrl+K)`
              : 'Mission AI (Ctrl+K)'
          }
          className="group relative flex flex-col items-center rounded-xl p-1 transition-transform hover:scale-105 focus-visible:outline-2 motion-reduce:transform-none"
        >
          <AstronautAvatar size="md" />
          <span className="-mt-1 inline-flex items-center gap-1 rounded-full border border-telemetry/45 bg-void/90 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-telemetry shadow-md">
            <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
            <span>{isExpedition ? `${chapter.code} · AI` : 'MISSION AI'}</span>
          </span>
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Dimmed backdrop scrim on mobile for clean bottom-sheet focus */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className="fixed inset-0 z-40 bg-void/65 backdrop-blur-[2px] sm:hidden"
      />

      <div className="fixed inset-x-0 bottom-0 z-50 sm:inset-x-auto sm:right-6 sm:bottom-20">
        <GlassPanel
          as="aside"
          code="MISSION PILOT"
          title={activeTab === 'story' ? chapter.code : 'AI BRIEFING'}
          active
          corners={false}
          headerRight={
            <div className="flex items-center gap-1.5">
              {activeTab === 'ai' && messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  aria-label={isId ? 'Reset percakapan' : 'Reset conversation'}
                  title={isId ? 'Reset percakapan' : 'Reset conversation'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-edge text-muted transition-colors hover:border-telemetry hover:text-primary"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={isId ? 'Tutup konsol astronot' : 'Close astronaut console'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-edge text-muted transition-colors hover:border-telemetry hover:text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          }
          className="mc-msg-in flex h-[78svh] w-full flex-col rounded-b-none shadow-2xl sm:h-[min(74vh,560px)] sm:w-[410px] sm:rounded-b-xl"
        >
          {/* Unified 2-tab switcher (Expedition mode) */}
          {isExpedition && (
            <div
              role="tablist"
              aria-label={isId ? 'Mode konsol astronot' : 'Astronaut console mode'}
              className="grid grid-cols-2 gap-1.5 border-b border-edge/80 bg-void/50 p-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'story'}
                onClick={() => setTab('story')}
                className={`min-h-9 rounded-lg font-mono text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                  activeTab === 'story'
                    ? 'bg-telemetry text-on-telemetry'
                    : 'text-muted hover:bg-surface/60 hover:text-primary'
                }`}
              >
                {isId ? `Cerita · ${chapter.code}` : `Story · ${chapter.code}`}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'ai'}
                onClick={() => setTab('ai')}
                className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg font-mono text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                  activeTab === 'ai'
                    ? 'bg-telemetry text-on-telemetry'
                    : 'text-muted hover:bg-surface/60 hover:text-primary'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mission AI</span>
              </button>
            </div>
          )}

          {/* TAB 1: Interactive 6-Chapter Storyline */}
          {activeTab === 'story' ? (
            <div className="flex flex-1 flex-col justify-between overflow-y-auto p-4">
              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-xl border border-edge/80 bg-void/75 p-3.5">
                  <AstronautAvatar size="sm" waving />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-telemetry">
                      {chapter.code} · {chapter.title[language]}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-primary/95 sm:text-[13px] md:text-justify md:hyphens-auto">
                      {chapter.briefing[language]}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {isId ? 'Peta 6 Bab Perjalanan' : '6-Chapter Flight Log'}
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {STATION_IDS.map((id, idx) => {
                      const isCurrent = entered && stationId === id;
                      const ch = STORY_CHAPTERS[id];
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            if (!entered) {
                              enter(id);
                            } else {
                              goToStation(id);
                            }
                            setOpen(false);
                          }}
                          aria-current={isCurrent ? 'step' : undefined}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                            isCurrent
                              ? 'border-telemetry bg-elevated font-semibold text-telemetry'
                              : 'border-edge bg-surface/60 text-primary hover:border-telemetry'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <span className="font-mono text-[10px] text-accent">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="truncate">{ch.title[language]}</span>
                          </span>
                          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2 border-t border-edge/80 pt-3">
                {chapter.ctaLabel && (
                  <button
                    type="button"
                    disabled={isTraveling}
                    onClick={handleContinueStory}
                    className="inline-flex min-h-10 w-full items-center justify-center gap-1 rounded-lg bg-accent px-4 font-mono text-xs font-semibold text-on-accent transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    <span>{chapter.ctaLabel[language]}</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setTab('ai')}
                  className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-edge bg-surface/65 font-mono text-[11px] font-medium text-telemetry transition-colors hover:border-telemetry"
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>{isId ? 'Tanya Mission AI langsung →' : 'Ask Mission AI directly →'}</span>
                </button>
              </div>
            </div>
          ) : (
            /* TAB 2: Mission AI Briefing Console */
            <>
              <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4 text-sm">
                <div className="rounded-xl border border-edge/80 bg-void/75 p-3.5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <TelemetryBadge tone="online" pulse>
                      VERIFIED DATA
                    </TelemetryBadge>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      {isId ? 'LOKAL · INSTAN' : 'LOCAL · INSTANT'}
                    </span>
                  </div>
                  <p className="leading-relaxed text-primary/90 md:text-justify md:hyphens-auto">
                    {greeting}
                  </p>

                  {messages.length === 0 && (
                    <div className="mt-3 grid gap-1.5">
                      {QUICK_PROMPTS[language].map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => ask(prompt)}
                          className="flex items-center justify-between gap-2 rounded-lg border border-edge bg-surface/70 px-3 py-2 text-left text-xs font-medium text-primary transition-colors hover:border-telemetry hover:text-telemetry"
                        >
                          <span>{prompt}</span>
                          <span aria-hidden="true" className="font-mono text-[11px] text-telemetry">
                            →
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {messages.map((msg) =>
                  msg.sender === 'user' ? (
                    <div key={msg.id} className="mc-msg-in flex justify-end">
                      <div className="max-w-[85%] rounded-xl rounded-br-sm border border-telemetry/40 bg-elevated px-3.5 py-2.5 text-xs font-medium leading-relaxed text-primary sm:text-sm">
                        {msg.text}
                      </div>
                    </div>
                  ) : (
                    msg.reply && (
                      <div
                        key={msg.id}
                        className="mc-msg-in rounded-xl rounded-bl-sm border border-edge bg-void/85 p-3.5"
                      >
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-telemetry">
                          {msg.reply.badge}
                        </span>
                        <p className="mt-1 text-sm font-semibold text-primary">
                          {msg.reply.headline}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px] md:text-justify md:hyphens-auto">
                          {msg.reply.summary}
                        </p>

                        {msg.reply.bullets && msg.reply.bullets.length > 0 && (
                          <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-primary/90 marker:text-telemetry md:text-justify md:hyphens-auto">
                            {msg.reply.bullets.map((bullet) => (
                              <li key={bullet.slice(0, 40)}>{bullet}</li>
                            ))}
                          </ul>
                        )}

                        {msg.reply.actions.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2 border-t border-edge/70 pt-2.5">
                            {msg.reply.actions.map((action) => {
                              const isCopied = Boolean(
                                action.copyText && copiedLabel === action.label,
                              );
                              return (
                                <button
                                  key={action.label}
                                  type="button"
                                  onClick={() => void handleAction(action)}
                                  className="inline-flex min-h-8 items-center rounded-lg border border-telemetry/50 bg-surface px-2.5 font-mono text-[11px] font-medium text-telemetry transition-colors hover:bg-telemetry hover:text-on-telemetry"
                                >
                                  {isCopied
                                    ? isId
                                      ? 'Tersalin ✓'
                                      : 'Copied ✓'
                                    : `${action.label} ${
                                        action.externalUrl ? '↗' : action.copyText ? '⎘' : '→'
                                      }`}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )
                  ),
                )}

                {latestFollowUps.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {latestFollowUps.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => ask(prompt)}
                        className="rounded-full border border-edge bg-surface/70 px-3 py-1.5 text-[11px] font-medium text-muted transition-colors hover:border-telemetry hover:text-primary"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                )}

                <div ref={feedEndRef} />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(input);
                }}
                className="flex items-center gap-2 border-t border-edge bg-surface/60 px-3 py-2.5"
              >
                <label htmlFor="mission-ai-input" className="sr-only">
                  {isId ? 'Tanya Mission AI' : 'Ask Mission AI'}
                </label>
                <input
                  ref={inputRef}
                  id="mission-ai-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    isId
                      ? 'Tanya proyek, skill (mis. FastAPI), atau kontak...'
                      : 'Ask about missions, skills (e.g. FastAPI), or contact...'
                  }
                  className="min-h-10 flex-1 rounded-lg border border-edge bg-void px-3 text-sm text-primary placeholder:text-muted focus:border-telemetry focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label={isId ? 'Kirim pertanyaan' : 'Send question'}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-on-accent transition-opacity hover:opacity-90 disabled:opacity-40"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </>
          )}
        </GlassPanel>
      </div>
    </>
  );
}
