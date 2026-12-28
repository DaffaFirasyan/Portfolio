import type { ReactNode } from 'react';

export type TelemetryTone = 'neutral' | 'telemetry' | 'accent' | 'online';

export interface TelemetryBadgeProps {
  /** Monospace label text or inline nodes. */
  children: ReactNode;
  /** Visual tone mapped strictly to semantic CSS tokens. Defaults to 'neutral'. */
  tone?: TelemetryTone;
  /** Renders a live status indicator dot before the label. */
  pulse?: boolean;
  className?: string;
}

const TONE_CLASSES: Record<TelemetryTone, string> = {
  neutral: 'border-edge bg-surface/75 text-muted',
  telemetry: 'border-telemetry/40 bg-surface/80 text-telemetry',
  accent: 'border-accent/45 bg-surface/80 text-accent',
  online: 'border-online/45 bg-surface/80 text-online',
};

const DOT_CLASSES: Record<TelemetryTone, string> = {
  neutral: 'bg-muted',
  telemetry: 'bg-telemetry',
  accent: 'bg-accent',
  online: 'bg-online',
};

/**
 * Compact monospace status / telemetry pill used across the Mission Control
 * topbar, mission cards, orbital stations, and dock.
 */
export default function TelemetryBadge({
  children,
  tone = 'neutral',
  pulse = false,
  className = '',
}: TelemetryBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] tabular-nums ${TONE_CLASSES[tone]} ${className}`.trim()}
    >
      {pulse && (
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:animate-none ${DOT_CLASSES[tone]}`}
          />
          <span className={`relative inline-flex h-2 w-2 rounded-full ${DOT_CLASSES[tone]}`} />
        </span>
      )}
      {children}
    </span>
  );
}
