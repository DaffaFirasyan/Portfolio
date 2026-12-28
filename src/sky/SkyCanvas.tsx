import { useEffect, useRef } from 'react';

import { useLanguage } from '@/context/LanguageContext';
import { STATION_IDS, useExpedition } from '@/expedition/ExpeditionProvider';
import { useSkillHighlight } from '@/highlight/SkillHighlight';
import { scrollProgress } from '@/lib/scroll';
import { cssToken } from '@/lib/token';
import { usePassport } from '@/passport/PassportProvider';
import { TOTAL, initialsOf } from '@/passport/stamps';
import {
  LAYER_SPEED,
  cometPosition,
  makeStars,
  medianOf,
  nextCometDelay,
  nextTier,
  pathFor,
  seeded,
  startTier,
  withAlpha,
  type Star,
  type Tier,
} from './engine';

const STAR_COUNT_2D = 150;
const STAR_COUNT_3D = 280;
const RING_COUNT = 6;
const TRAIL_MS = 550;
const COMET_MS = 4500;
const FIRST_COMET_MS = 14000;
const WORK_LIMIT_MS = 8;
const WINDOW = 60;

interface Star3D {
  /** Normalized world coords around vanishing point (-1.35..1.35). */
  x: number;
  y: number;
  /** Depth in (0.06..1.0): 1 is far, 0.06 is right at the lens. */
  z: number;
  size: number;
  phase: number;
  warm: boolean;
}

function makeStars3D(count: number, seed = 23): Star3D[] {
  const rand = seeded(seed);
  return Array.from({ length: count }, (_, i) => {
    // Keep a small clear eye right at (0,0) so stars radiate outward in a clean 3D tunnel.
    const angle = rand() * Math.PI * 2;
    const radius = 0.09 + Math.pow(rand(), 0.72) * 1.25;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      z: 0.08 + rand() * 0.92,
      size: 0.9 + rand() * 1.6,
      phase: rand() * Math.PI * 2,
      warm: i % 5 === 0,
    };
  });
}

interface Live {
  projectIds: string[];
  lit: string[];
  finale: boolean;
  initials: string;
  expedition: boolean;
  entered: boolean;
  stationIndex: number;
  redraw: () => void;
}

function initialsDots(text: string): Array<[number, number]> {
  const W = 480;
  const H = 220;
  const off = document.createElement('canvas');
  off.width = W;
  off.height = H;
  const octx = off.getContext('2d');
  if (!octx) return [];
  octx.font = `700 ${H * 0.95}px Georgia, serif`;
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';
  octx.fillText(text, W / 2, H / 2);
  const { data } = octx.getImageData(0, 0, W, H);
  const dots: Array<[number, number]> = [];
  for (let y = 0; y < H; y += 8) {
    for (let x = 0; x < W; x += 8) {
      if (data[(y * W + x) * 4 + 3] > 128) dots.push([x / W, y / H]);
    }
  }
  return dots;
}

/**
 * Single Canvas 2D cosmic engine:
 * - In Expedition mode: true 3D perspective starfield + volumetric nebula clouds +
 *   concentric 3D portal rings + dramatic radial star-streak warp tunnel during
 *   every ~1.15s station fly-through, plus gentle mouse vanishing-point parallax.
 * - In Reading mode: calm 3-layer parallax starfield + skill-hover constellations.
 * - Includes catchable shooting star (Comet secret stamp) & 10/10 initials finale.
 */
export default function SkyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cometRef = useRef<HTMLButtonElement>(null);
  const { projects, profile, t } = useLanguage();
  const { isHighlighted } = useSkillHighlight();
  const { earn, stamps } = usePassport();
  const { mode, entered, stationIndex, warpRef } = useExpedition();

  const expedition = mode === 'expedition';
  const lit = projects
    .filter((project) => isHighlighted(project.id))
    .map((project) => project.id)
    .join(',');
  const initials = initialsOf(profile.name);
  const finale = stamps.length === TOTAL;

  const live = useRef<Live>({
    projectIds: [],
    lit: [],
    finale: false,
    initials: '',
    expedition: false,
    entered: false,
    stationIndex: 0,
    redraw: () => {},
  });

  useEffect(() => {
    live.current.projectIds = projects.map((project) => project.id);
    live.current.lit = lit ? lit.split(',') : [];
    live.current.finale = finale;
    live.current.initials = initials;
    live.current.expedition = expedition;
    live.current.entered = entered;
    live.current.stationIndex = stationIndex;
    live.current.redraw();
  }, [projects, lit, finale, initials, expedition, entered, stationIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const cometButton = cometRef.current;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas?.getContext('2d') ?? null;
    } catch {
      ctx = null;
    }
    if (!canvas || !cometButton || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dark = window.matchMedia('(prefers-color-scheme: dark)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let tier: Tier = startTier({
      reducedMotion: reduced.matches,
      saveData: connection?.saveData === true,
    });

    const stars2D: Star[] = makeStars(STAR_COUNT_2D);
    const stars3D: Star3D[] = makeStars3D(STAR_COUNT_3D);
    const ringDepths = Array.from({ length: RING_COUNT }, (_, i) => (i + 0.5) / RING_COUNT);

    const paths = new Map(live.current.projectIds.map((id) => [id, pathFor(id, stars2D)]));
    const reveal = new Map<string, number>();
    const pointer = { x: -9999, y: -9999, nx: 0, ny: 0 };
    const camOffset = { x: 0, y: 0 };
    const trail: Array<{ x: number; y: number; at: number }> = [];
    const bursts: Array<{ x: number; y: number; vx: number; vy: number; born: number }> = [];
    const costs: number[] = [];

    let measuring = true;
    let flight: { x0: number; y0: number; x1: number; y1: number; at: number } | null = null;
    let nextComet = FIRST_COMET_MS;
    let dots: Array<[number, number]> | null = null;
    let colors = readColors();
    let w = 0;
    let h = 0;
    let scrollY = window.scrollY;
    let progress = 0;
    let smoothWarp = 0;
    let smoothStation = live.current.stationIndex;
    let raf = 0;
    let last = 0;
    let frame = 0;
    let queued = false;
    let soon = 0;
    const state = live.current;

    function readColors() {
      return {
        ink: cssToken('--color-primary'),
        accent: cssToken('--color-accent'),
        telemetry: cssToken('--color-telemetry'),
        surface: cssToken('--color-surface'),
        elevated: cssToken('--color-elevated'),
        edge: cssToken('--color-edge'),
        dim: dark.matches ? 1 : 0.6,
        isDark: dark.matches,
      };
    }

    const measure = () => {
      scrollY = window.scrollY;
      progress = scrollProgress(scrollY, document.documentElement.scrollHeight, window.innerHeight);
    };

    const size = () => {
      const dpr = tier === 'full' ? Math.min(window.devicePixelRatio || 1, 1.5) : 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Tiny offscreen buffer for soft nebula clouds (~75x fewer pixels shaded than full-screen fillRect)
    const NEB_W = 240;
    const NEB_H = 140;
    const nebulaCanvas = document.createElement('canvas');
    nebulaCanvas.width = NEB_W;
    nebulaCanvas.height = NEB_H;
    const nebulaCtx =
      typeof ctx.drawImage === 'function' ? nebulaCanvas.getContext('2d') : null;

    const place2D = (s: Star): [number, number] => {
      const speed = LAYER_SPEED[s.layer];
      let x = s.x * w;
      let y = (((s.y * h - scrollY * speed) % h) + h) % h;
      if (tier === 'full' && pointer.x > -9000) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d > 0 && d < 120) {
          const k = ((1 - d / 120) * 14) / d;
          x += dx * k;
          y += dy * k;
        }
      }
      return [x, y];
    };

    const endComet = (now: number) => {
      flight = null;
      cometButton.hidden = true;
      nextComet = now + nextCometDelay(Math.random);
    };

    const step = (now: number, dt: number) => {
      const dtSec = Math.min(0.05, Math.max(0, dt / 1000));

      for (const id of paths.keys()) {
        const target = state.lit.includes(id) ? 1 : 0;
        const current = reveal.get(id) ?? 0;
        reveal.set(
          id,
          tier === 'still' ? target : current + (target - current) * Math.min(1, dt / 220),
        );
      }

      // Smooth warp speed & destination nebula blend
      const targetWarp = warpRef.current.speed;
      const targetStation = warpRef.current.targetIndex;
      if (tier === 'still') {
        smoothWarp = 0;
        smoothStation = state.stationIndex;
      } else {
        const rate = targetWarp > smoothWarp ? 0.14 : 0.085;
        smoothWarp += (targetWarp - smoothWarp) * Math.min(1, rate * (dt / 16));
        if (smoothWarp < 0.002 && targetWarp === 0) smoothWarp = 0;
        smoothStation += (targetStation - smoothStation) * Math.min(1, dt / 360);
      }

      // Smooth 3D vanishing-point camera tilt toward mouse
      const targetCamX = pointer.nx * -46;
      const targetCamY = pointer.ny * -32;
      camOffset.x += (targetCamX - camOffset.x) * Math.min(1, dt / 240);
      camOffset.y += (targetCamY - camOffset.y) * Math.min(1, dt / 240);

      // Advance 3D stars & portal rings along Z in Expedition mode
      if (state.expedition && tier !== 'still' && dtSec > 0) {
        const dir = warpRef.current.direction;
        const zSpeed = (0.032 + smoothWarp * 1.45) * dtSec * dir;
        for (const star of stars3D) {
          star.z -= zSpeed;
          if (star.z <= 0.04) {
            star.z += 0.96;
          } else if (star.z > 1.0) {
            star.z -= 0.96;
          }
        }

        const ringSpeed = (0.025 + smoothWarp * 1.15) * dtSec * dir;
        for (let i = 0; i < ringDepths.length; i++) {
          ringDepths[i] -= ringSpeed;
          if (ringDepths[i] <= 0.05) ringDepths[i] += 0.95;
          else if (ringDepths[i] > 1.0) ringDepths[i] -= 0.95;
        }
      }

      while (trail.length && now - trail[0].at > TRAIL_MS) trail.shift();
      while (bursts.length && now - bursts[0].born > 850) bursts.shift();
      for (const b of bursts) {
        b.x += b.vx * dtSec;
        b.y += b.vy * dtSec;
        b.vx *= 0.96;
        b.vy *= 0.96;
      }

      if (tier !== 'full') return;

      if (!flight && now >= nextComet && smoothWarp < 0.15) {
        const x0 = w * (0.55 + Math.random() * 0.4);
        const y0 = (w < 768 ? Math.max(h * 0.24, 100) : h * 0.14 + 56) + Math.random() * h * 0.12;
        flight = { x0, y0, x1: x0 - w * 0.45, y1: y0 + h * 0.32, at: now };
        cometButton.hidden = false;
      }
      if (flight) {
        const p = (now - flight.at) / COMET_MS;
        if (p >= 1) {
          endComet(now);
        } else {
          const head = cometPosition(flight, p);
          cometButton.style.transform = `translate(${head.x - 24}px, ${head.y - 24}px)`;
        }
      }
    };

    const drawNebula = (cx: number, cy: number, now: number) => {
      const target = nebulaCtx ?? ctx;
      if (typeof target.createRadialGradient !== 'function') return;
      const bw = nebulaCtx ? NEB_W : w;
      const bh = nebulaCtx ? NEB_H : h;
      const sx = bw / Math.max(1, w);
      const sy = bh / Math.max(1, h);
      const bcx = cx * sx;
      const bcy = cy * sy;

      if (nebulaCtx) nebulaCtx.clearRect(0, 0, bw, bh);

      const stationNorm = smoothStation / Math.max(1, STATION_IDS.length - 1);
      const drift = Math.sin(now * 0.0003) * 28 * sx;
      const warpBoost = 1 + smoothWarp * 0.55;

      // Cloud 1: Primary deep cosmic nebula wash that glides across the sky per station
      const n1x = bcx + (0.28 - stationNorm * 0.56) * bw + drift;
      const n1y = bcy + (-0.18 + Math.sin(stationNorm * Math.PI) * 0.25) * bh;
      const r1 = Math.max(bw, bh) * 0.52 * warpBoost;
      const g1 = target.createRadialGradient(n1x, n1y, 0, n1x, n1y, r1);
      if (g1) {
        g1.addColorStop(0, withAlpha(colors.elevated, (colors.isDark ? 0.55 : 0.35) * colors.dim));
        g1.addColorStop(0.55, withAlpha(colors.surface, (colors.isDark ? 0.25 : 0.16) * colors.dim));
        g1.addColorStop(1, withAlpha(colors.surface, 0));
        target.fillStyle = g1;
        target.fillRect(0, 0, bw, bh);
      }

      // Cloud 2: Warm amber celestial nebula / solar horizon that intensifies toward Station 06 & during warp
      const n2x = bcx + (-0.25 + stationNorm * 0.5) * bw - drift * 0.7;
      const n2y = bcy + (0.34 - stationNorm * 0.12) * bh;
      const r2 = Math.max(bw, bh) * (0.4 + stationNorm * 0.18) * warpBoost;
      const amberAlpha = (0.065 + stationNorm * 0.11 + smoothWarp * 0.1) * colors.dim;
      const g2 = target.createRadialGradient(n2x, n2y, 0, n2x, n2y, r2);
      if (g2) {
        g2.addColorStop(0, withAlpha(colors.accent, amberAlpha));
        g2.addColorStop(0.5, withAlpha(colors.accent, amberAlpha * 0.35));
        g2.addColorStop(1, withAlpha(colors.accent, 0));
        target.fillStyle = g2;
        target.fillRect(0, 0, bw, bh);
      }

      // Cloud 3: Central chromatic cyan-gold hyper-jump bloom during peak warp tunnel
      if (smoothWarp > 0.06) {
        const r3 = Math.max(bw, bh) * (0.36 + smoothWarp * 0.22);
        const g3 = target.createRadialGradient(bcx, bcy, 0, bcx, bcy, r3);
        if (g3) {
          g3.addColorStop(0, withAlpha(colors.telemetry, smoothWarp * 0.24 * colors.dim));
          g3.addColorStop(0.38, withAlpha(colors.accent, smoothWarp * 0.14 * colors.dim));
          g3.addColorStop(0.75, withAlpha(colors.ink, smoothWarp * 0.04 * colors.dim));
          g3.addColorStop(1, withAlpha(colors.telemetry, 0));
          target.fillStyle = g3;
          target.fillRect(0, 0, bw, bh);
        }
      }

      if (nebulaCtx) {
        ctx.drawImage(nebulaCanvas, 0, 0, w, h);
      }
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);

      if (state.expedition) {
        const cx = w / 2 + camOffset.x;
        const cy = h / 2 + camOffset.y;
        const fov = Math.min(w, h) * 0.72;

        // 1. Volumetric Nebula Atmosphere
        drawNebula(cx, cy, now);

        // 2. Concentric 3D Perspective Portal Shockwave Rings rushing past during warp
        if (tier === 'full') {
          const ringBaseAlpha = !state.entered ? 0.16 : 0.07 + smoothWarp * 0.36;
          for (let i = 0; i < ringDepths.length; i++) {
            const z = ringDepths[i];
            const radius = (0.34 / z) * fov;
            if (radius < 12 || radius > Math.max(w, h) * 1.45) continue;
            const depthFade = Math.sin(Math.min(1, Math.max(0, 1 - z)) * Math.PI);
            const alpha = ringBaseAlpha * depthFade * colors.dim;
            if (alpha <= 0.004) continue;

            const isGoldRing = i % 3 === 0;
            const isCyanRing = i % 3 === 1;
            ctx.strokeStyle =
              smoothWarp > 0.2
                ? isGoldRing
                  ? colors.accent
                  : isCyanRing
                    ? colors.telemetry
                    : colors.edge
                : colors.edge;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = smoothWarp > 0.2 ? 1.5 + (1 - z) * 1.1 : 1;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.lineWidth = 1;
        }

        // 3. True 3D Perspective Starfield & Chromatic Cyan-Gold Hyper-Jump Star Streaks
        const count = tier === 'lite' ? Math.ceil(stars3D.length * 0.5) : stars3D.length;
        const stretch = smoothWarp * 0.19;

        for (let i = 0; i < count; i++) {
          const s = stars3D[i];
          const invZ = 1 / s.z;
          const sx = cx + s.x * invZ * fov;
          const sy = cy + s.y * invZ * fov;

          if (sx < -60 || sx > w + 60 || sy < -60 || sy > h + 60) continue;

          const closeness = Math.max(0, 1 - s.z);
          const twinkle = tier === 'full' ? 0.72 + 0.28 * Math.sin(now / 950 + s.phase) : 1;
          const isGold = s.warm && (smoothWarp > 0.12 || closeness > 0.45);
          const isCyan = !s.warm && i % 3 === 0 && (smoothWarp > 0.12 || closeness > 0.55);
          const starColor = isGold ? colors.accent : isCyan ? colors.telemetry : colors.ink;
          const alpha = Math.min(0.98, (0.24 + closeness * 0.76) * twinkle) * colors.dim;

          if (stretch > 0.008 && tier !== 'still') {
            const tailZ = Math.min(1.1, s.z + stretch * (0.65 + closeness));
            const invTail = 1 / tailZ;
            const tx = cx + s.x * invTail * fov;
            const ty = cy + s.y * invTail * fov;

            ctx.strokeStyle = starColor;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = Math.max(0.85, s.size * (0.5 + closeness * 1.0));
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(sx, sy);
            ctx.stroke();
          } else {
            ctx.fillStyle = starColor;
            ctx.globalAlpha = alpha;
            const r = Math.max(0.65, s.size * (0.4 + closeness * 1.15));
            ctx.beginPath();
            ctx.arc(sx, sy, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.lineWidth = 1;
      } else {
        // Reading Mode: serene 3-layer scroll-parallax starfield + dawn band
        if (progress > 0 && typeof ctx.createLinearGradient === 'function') {
          const band = ctx.createLinearGradient(0, h * 0.55, 0, h);
          band.addColorStop(0, withAlpha(colors.accent, 0));
          band.addColorStop(1, withAlpha(colors.accent, 0.14 * progress));
          ctx.fillStyle = band;
          ctx.fillRect(0, h * 0.55, w, h * 0.45);
        }

        const spots: Array<[number, number]> = [];
        ctx.fillStyle = colors.ink;
        stars2D.forEach((s, i) => {
          const pos = place2D(s);
          spots[i] = pos;
          if (tier === 'lite' && i % 2) return;
          const twinkle = tier === 'full' ? 0.7 + 0.3 * Math.sin(now / 1100 + s.phase) : 1;
          ctx.globalAlpha = (0.52 - s.layer * 0.12) * twinkle * colors.dim;
          ctx.beginPath();
          ctx.arc(pos[0], pos[1], s.size, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.strokeStyle = colors.accent;
        ctx.fillStyle = colors.accent;
        ctx.lineWidth = 1;
        for (const [id, path] of paths) {
          const amount = reveal.get(id) ?? 0;
          if (amount <= 0.01) continue;
          const points = path.map((i) => spots[i]);
          const reach = amount * (points.length - 1);
          ctx.globalAlpha = 0.7 * Math.min(1, amount * 2);
          ctx.beginPath();
          for (let i = 0; i < points.length - 1; i++) {
            const [x0, y0] = points[i];
            const [x1, y1] = points[i + 1];
            const fraction = Math.min(1, reach - i);
            if (fraction <= 0) break;
            if (Math.hypot(x1 - x0, y1 - y0) > h * 0.6) continue;
            ctx.moveTo(x0, y0);
            ctx.lineTo(x0 + (x1 - x0) * fraction, y0 + (y1 - y0) * fraction);
          }
          ctx.stroke();
          points.forEach(([x, y], i) => {
            if (i > reach) return;
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      }

      // Subtle cursor starlight trail
      if (tier === 'full' && smoothWarp < 0.25) {
        ctx.fillStyle = colors.accent;
        for (const p of trail) {
          const age = now - p.at;
          if (age > TRAIL_MS) continue;
          ctx.globalAlpha = 0.3 * (1 - age / TRAIL_MS);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Catchable shooting star (Comet secret stamp)
      if (flight) {
        const p = (now - flight.at) / COMET_MS;
        const head = cometPosition(flight, p);
        const tail = cometPosition(flight, Math.max(0, p - 0.12));
        ctx.strokeStyle = colors.accent;
        ctx.fillStyle = colors.accent;
        ctx.globalAlpha = 0.88;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(head.x, head.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 1;
      }

      // Comet catch golden starburst
      if (tier === 'full' && bursts.length > 0) {
        ctx.fillStyle = colors.accent;
        for (const b of bursts) {
          const age = (now - b.born) / 850;
          if (age >= 1) continue;
          ctx.globalAlpha = (1 - age) * 0.9;
          ctx.beginPath();
          ctx.arc(b.x, b.y, 2.5 * (1 - age * 0.4), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 10/10 Full Passport reward: owner's initials written in stars
      if (state.finale) {
        dots ??= initialsDots(state.initials);
        const boxW = Math.min(w * 0.8, 560);
        const boxH = boxW * (220 / 480);
        ctx.fillStyle = colors.accent;
        for (const [dx, dy] of dots) {
          ctx.globalAlpha = tier === 'full' ? 0.25 + 0.12 * Math.sin(now / 900 + dx * 9) : 0.3;
          ctx.beginPath();
          ctx.arc(w / 2 - boxW / 2 + dx * boxW, h * 0.38 - boxH / 2 + dy * boxH, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    };

    const paintStill = () => {
      const now = performance.now();
      step(now, 0);
      draw(now);
    };

    const paintStillSoon = () => {
      if (queued) return;
      queued = true;
      soon = requestAnimationFrame(() => {
        queued = false;
        if (tier === 'still') paintStill();
      });
    };

    const setTier = (next: Tier) => {
      tier = next;
      if (next !== 'full' && flight) {
        flight = null;
        cometButton.hidden = true;
      }
      size();
      if (next === 'still') {
        cancelAnimationFrame(raf);
        raf = 0;
        paintStill();
      }
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      frame++;
      // Adaptive frame pacing: run full 60fps during warp, comet, trail, or bursts;
      // gently throttle calm idle starfield to ~30fps to halve GPU/CPU power draw.
      const isHighMotion =
        smoothWarp > 0.01 ||
        warpRef.current.speed > 0 ||
        flight !== null ||
        trail.length > 0 ||
        bursts.length > 0;
      if ((tier === 'lite' || !isHighMotion) && frame % 2) return;
      const steady = last !== 0 && now - last < 200;
      const dt = last ? now - last : 16;
      last = now;
      const start = performance.now();
      step(now, dt);
      draw(now);
      if (!measuring || !steady) return;
      costs.push(performance.now() - start);
      if (costs.length < WINDOW) return;
      const next = nextTier(tier, medianOf(costs), WORK_LIMIT_MS);
      costs.length = 0;
      if (next === tier) measuring = false;
      else setTier(next);
    };

    const onScroll = () => {
      measure();
      if (tier === 'still') paintStillSoon();
    };
    const onResize = () => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      if (coarse && window.innerWidth === w && Math.abs(window.innerHeight - h) < 150) return;
      size();
      measure();
      if (tier === 'still') paintStill();
    };
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.nx = (event.clientX / Math.max(1, w)) * 2 - 1;
      pointer.ny = (event.clientY / Math.max(1, h)) * 2 - 1;
      if (event.pointerType === 'mouse' && tier === 'full') {
        trail.push({ x: event.clientX, y: event.clientY, at: performance.now() });
        if (trail.length > 20) trail.shift();
      }
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.nx = 0;
      pointer.ny = 0;
    };
    const onTheme = () => {
      colors = readColors();
      if (tier === 'still') paintStill();
    };
    const onReduced = () => {
      if (reduced.matches && tier !== 'still') setTier('still');
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (tier !== 'still' && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const onCatch = () => {
      const now = performance.now();
      if (flight) {
        const head = cometPosition(flight, Math.min(1, (now - flight.at) / COMET_MS));
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2;
          const spd = 45 + Math.random() * 140;
          bursts.push({ x: head.x, y: head.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, born: now });
        }
      }
      earn('comet');
      endComet(now);
    };

    state.redraw = () => {
      if (tier === 'still') paintStill();
    };

    // Still tier paints one static frame immediately; animated tier defers rAF slightly
    // so React's initial LCP frame commits without main-thread contention.
    let startTimer = 0;
    if (tier === 'still') {
      size();
      measure();
      paintStill();
    } else {
      startTimer = window.setTimeout(() => {
        size();
        measure();
        raf = requestAnimationFrame(tick);
      }, 60);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onLeave);
    window.addEventListener('pointercancel', onLeave);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    dark.addEventListener('change', onTheme);
    reduced.addEventListener('change', onReduced);
    cometButton.addEventListener('click', onCatch);

    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(soon);
      state.redraw = () => {};
      cometButton.hidden = true;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onLeave);
      window.removeEventListener('pointercancel', onLeave);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      dark.removeEventListener('change', onTheme);
      reduced.removeEventListener('change', onReduced);
      cometButton.removeEventListener('click', onCatch);
    };
  }, [earn, warpRef]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      />
      <button
        ref={cometRef}
        type="button"
        hidden
        aria-label={t.cometLabel}
        className="fixed top-0 left-0 z-30 h-12 w-12 rounded-full"
      />
    </>
  );
}
