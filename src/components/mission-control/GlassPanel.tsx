import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';

export interface GlassPanelProps {
  /** Optional monospace sector/module code displayed in the top-left telemetry strip. */
  code?: string;
  /** Optional panel title displayed alongside the code. */
  title?: string;
  /** Optional right-aligned slot in the telemetry header (e.g. a TelemetryBadge). */
  headerRight?: ReactNode;
  /** Highlights the border and ambient rim with telemetry cyan. */
  active?: boolean;
  /** Adds subtle 8px corner registration ticks. Defaults to true. */
  corners?: boolean;
  /** Enables lightweight zero-rerender 3D perspective hover tilt on fine-pointer desktops. */
  tilt?: boolean;
  /** HTML element tag for semantic landmarks. Defaults to 'div'. */
  as?: 'div' | 'section' | 'article' | 'aside';
  className?: string;
  children: ReactNode;
}

const DECODE_GLYPHS = '0123456789ABCDEFX';

function canPointerFX(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Primary sculpted 3D surface primitive for the Mission Control design system.
 * Features:
 * - Cursor-tracking specular glass sheen (`--mx`, `--my`, `--sheen-o`, zero React re-renders)
 * - Optional GPU-only 3D hover tilt
 * - Subtle diagonal glass shimmer sweep on active panels
 * - Brief aerospace telemetry code decode animation when `code` changes after mount
 */
export default function GlassPanel({
  code,
  title,
  headerRight,
  active = false,
  corners = true,
  tilt = false,
  as: Tag = 'div',
  className = '',
  children,
}: GlassPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLSpanElement>(null);
  const prevCodeRef = useRef<string | undefined>(code);
  const hasHeader = Boolean(code || title || headerRight);

  // Brief aerospace telemetry decode when `code` changes after initial mount (zero LCP cost).
  useEffect(() => {
    const prev = prevCodeRef.current;
    prevCodeRef.current = code;
    const el = codeRef.current;
    if (!code || !el || prev === code || prefersReducedMotion()) return;

    let frame = 0;
    const totalFrames = 7;
    const timer = window.setInterval(() => {
      frame += 1;
      if (frame >= totalFrames) {
        el.textContent = code;
        window.clearInterval(timer);
        return;
      }
      const revealCount = Math.floor((frame / totalFrames) * code.length);
      let out = '';
      for (let i = 0; i < code.length; i += 1) {
        const ch = code[i];
        if (i < revealCount || ch === ' ' || ch === '-' || ch === '·') {
          out += ch;
        } else {
          out += DECODE_GLYPHS[(i * 7 + frame * 3) % DECODE_GLYPHS.length];
        }
      }
      el.textContent = out;
    }, 36);

    return () => {
      window.clearInterval(timer);
      el.textContent = code;
    };
  }, [code]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || !canPointerFX()) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mx', `${x.toFixed(1)}px`);
    el.style.setProperty('--my', `${y.toFixed(1)}px`);
    el.style.setProperty('--sheen-o', '1');

    if (tilt) {
      const nx = x / rect.width - 0.5;
      const ny = y / rect.height - 0.5;
      const rx = (-ny * 6).toFixed(2);
      const ry = (nx * 6).toFixed(2);
      el.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    }
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--sheen-o', '0');
    if (tilt) el.style.transform = '';
  };

  return (
    <Tag
      ref={ref as never}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`mc-glass rounded-xl transition-colors duration-200 motion-reduce:transition-none ${
        active ? 'mc-glass-active' : ''
      } ${corners ? 'mc-corners' : ''} ${tilt ? 'mc-tilt-ready' : ''} ${className}`.trim()}
    >
      {active && (
        <span aria-hidden="true" className="mc-shimmer-track">
          <span className="mc-shimmer-line" />
        </span>
      )}
      {hasHeader && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge/80 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            {code && (
              <span
                ref={codeRef}
                className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums text-telemetry"
              >
                {code}
              </span>
            )}
            {code && title && (
              <span aria-hidden="true" className="text-edge">
                /
              </span>
            )}
            {title && (
              <span className="truncate font-mono text-xs uppercase tracking-[0.1em] text-muted">
                {title}
              </span>
            )}
          </div>
          {headerRight && <div className="flex shrink-0 items-center gap-2">{headerRight}</div>}
        </div>
      )}
      {children}
    </Tag>
  );
}
