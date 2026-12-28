import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from 'react';

import { usePassport } from '@/passport/PassportProvider';
import type { StampId } from '@/passport/stamps';

export type ViewMode = 'expedition' | 'read';
export type TravelPhase = 'idle' | 'departing' | 'warping' | 'arriving';

export const VIEW_KEY = 'daffa_expedition_view';

export const STATION_IDS = [
  'home',
  'skills',
  'experience',
  'projects',
  'education',
  'contact',
] as const;

export type StationId = (typeof STATION_IDS)[number];

/** Live warp animation telemetry shared with SkyCanvas (read in rAF without re-renders). */
export interface WarpRef {
  /** 0 = calm cosmic drift, 1 = peak deep-space hyper-jump velocity. */
  speed: number;
  /** +1 flying forward into depth, -1 reversing back. */
  direction: 1 | -1;
  /** 0..5 continuous destination station index for smooth nebula atmosphere morphing. */
  targetIndex: number;
}

export const DEPART_MS = 240;
export const WARP_MS = 620;
export const ARRIVE_MS = 320;
const LANDING_COOLDOWN_MS = 280;

interface ExpeditionContextValue {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  /** True once the visitor has passed the opening Observatory Gate (or arrived via deep link). */
  entered: boolean;
  enter: (station?: StationId) => void;
  /** Current visible station index (0..5) in Expedition mode. */
  stationIndex: number;
  stationId: StationId;
  /** Cinematic travel phase for depth transitions & mid-flight Warp HUD. */
  travelPhase: TravelPhase;
  travelDir: 1 | -1;
  travelTargetId: StationId | null;
  travelTargetIndex: number | null;
  isTraveling: boolean;
  /** Shared live warp telemetry ref read by SkyCanvas's single rAF loop. */
  warpRef: MutableRefObject<WarpRef>;
  goToStation: (target: number | StationId) => void;
  nextStation: () => void;
  prevStation: () => void;
  /** Optional focused project id when jumping from Skills to Projects. */
  focusedProjectId: string | null;
  jumpToProject: (projectId: string) => void;
  /** Controls the Star Atlas + Passport jump modal. */
  atlasOpen: boolean;
  setAtlasOpen: (open: boolean) => void;
  /**
   * Registers an optional internal sub-step handler for multi-item pinned stations
   * (Experience, Projects, Certificates). Return `true` to consume the scroll step
   * internally, or `false` once the station's items are exhausted so the 3D warp fires.
   */
  registerStepHandler: (handler: ((dir: 1 | -1) => boolean) | null) => void;
}

const DEFAULT_WARP: WarpRef = { speed: 0, direction: 1, targetIndex: 0 };

const DEFAULT_VALUE: ExpeditionContextValue = {
  mode: 'read',
  setMode: () => {},
  entered: true,
  enter: () => {},
  stationIndex: 0,
  stationId: 'home',
  travelPhase: 'idle',
  travelDir: 1,
  travelTargetId: null,
  travelTargetIndex: null,
  isTraveling: false,
  warpRef: { current: DEFAULT_WARP },
  goToStation: () => {},
  nextStation: () => {},
  prevStation: () => {},
  focusedProjectId: null,
  jumpToProject: () => {},
  atlasOpen: false,
  setAtlasOpen: () => {},
  registerStepHandler: () => {},
};

const ExpeditionContext = createContext<ExpeditionContextValue>(DEFAULT_VALUE);

export function stationFromHash(hash: string): StationId | null {
  const id = hash.replace(/^#/, '');
  if (id === 'about') return 'home';
  return (STATION_IDS as readonly string[]).includes(id) ? (id as StationId) : null;
}

function loadInitialMode(): ViewMode {
  if (typeof window === 'undefined') return 'read';
  try {
    const saved = localStorage.getItem(VIEW_KEY);
    if (saved === 'read') return 'read';
    if (saved === 'expedition') return 'expedition';
  } catch {
    // Ignore storage access errors.
  }
  try {
    return document.createElement('canvas').getContext('2d') !== null ? 'expedition' : 'read';
  } catch {
    return 'read';
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Sensitive 1-notch wheel accumulator: triggers immediately on a single wheel
 * notch (30px). Uses a crisp 260ms cooldown for in-station horizontal sub-steps
 * and the full warp cooldown only when firing a 3D Hyper-Jump between sections.
 */
export function createStepThrottle(
  onStep: (dir: 1 | -1) => 'substep' | 'warp',
  isBusy: () => boolean,
  threshold = 30,
) {
  let sum = 0;
  let last = -Infinity;
  let cooldownUntil = -Infinity;

  return {
    push(delta: number, now: number) {
      if (isBusy() || now < cooldownUntil) {
        sum = 0;
        last = now;
        return;
      }
      if (now - last > 240) sum = 0;
      last = now;
      sum += delta;
      if (Math.abs(sum) >= threshold) {
        const dir: 1 | -1 = sum > 0 ? 1 : -1;
        sum = 0;
        const kind = onStep(dir);
        cooldownUntil =
          kind === 'substep'
            ? now + 260
            : now + DEPART_MS + WARP_MS + ARRIVE_MS + LANDING_COOLDOWN_MS;
      }
    },
    reset() {
      sum = 0;
    },
  };
}

export function ExpeditionProvider({ children }: { children: ReactNode }) {
  const { earn } = usePassport();
  const initialHash =
    typeof window !== 'undefined' ? stationFromHash(window.location.hash) : null;
  const rawHash = typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '';
  const hasDeepLink = initialHash !== null && rawHash !== '' && rawHash !== 'home';

  const [mode, setModeState] = useState<ViewMode>(loadInitialMode);
  const [entered, setEntered] = useState<boolean>(hasDeepLink);
  const [stationIndex, setStationIndex] = useState<number>(() =>
    hasDeepLink && initialHash ? STATION_IDS.indexOf(initialHash) : 0,
  );
  const [travelPhase, setTravelPhase] = useState<TravelPhase>('idle');
  const [travelDir, setTravelDir] = useState<1 | -1>(1);
  const [travelTargetIndex, setTravelTargetIndex] = useState<number | null>(null);
  const [focusedProjectId, setFocusedProjectId] = useState<string | null>(null);
  const [atlasOpen, setAtlasOpen] = useState(false);

  const warpRef = useRef<WarpRef>({
    speed: 0,
    direction: 1,
    targetIndex: hasDeepLink && initialHash ? STATION_IDS.indexOf(initialHash) : 0,
  });
  const busyRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const scrollTargetRef = useRef<string | null>(null);
  const stepHandlerRef = useRef<((dir: 1 | -1) => boolean) | null>(null);
  const subStepCooldownRef = useRef(0);

  const registerStepHandler = useCallback(
    (handler: ((dir: 1 | -1) => boolean) | null) => {
      stepHandlerRef.current = handler;
    },
    [],
  );

  const stationId = STATION_IDS[stationIndex] ?? 'home';
  const travelTargetId = travelTargetIndex !== null ? (STATION_IDS[travelTargetIndex] ?? null) : null;
  const isTraveling = travelPhase !== 'idle';

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const stampStation = useCallback(
    (id: StationId) => {
      earn(id as StampId);
      if (id === 'home') earn('about');
    },
    [earn],
  );

  const runFlight = useCallback(
    (targetIdx: number, dir: 1 | -1, fromGate = false) => {
      const nextId = STATION_IDS[targetIdx];
      clearTimers();

      // Reduced motion or test environment without real animations: swap cleanly immediately.
      const isJsdom = typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent);
      if (prefersReducedMotion() || isJsdom) {
        busyRef.current = false;
        warpRef.current = { speed: 0, direction: dir, targetIndex: targetIdx };
        setEntered(true);
        setStationIndex(targetIdx);
        setTravelPhase('idle');
        setTravelTargetIndex(null);
        stampStation(nextId);
        if (typeof window !== 'undefined') {
          window.scrollTo?.(0, 0);
          if (window.location.hash !== `#${nextId}`) {
            window.history.replaceState(null, '', `#${nextId}`);
          }
        }
        return;
      }

      busyRef.current = true;
      setTravelDir(dir);
      setTravelTargetIndex(targetIdx);
      setTravelPhase('departing');
      warpRef.current = { speed: 0.45, direction: dir, targetIndex: targetIdx };

      // Phase 2: Full deep-space warp tunnel (~620ms of open cosmic fly-through!)
      const t1 = window.setTimeout(() => {
        setEntered(true);
        setTravelPhase('warping');
        warpRef.current = { speed: 1, direction: dir, targetIndex: targetIdx };
      }, fromGate ? 180 : DEPART_MS);

      // Phase 3: Decelerate & emerge at the destination station
      const t2 = window.setTimeout(() => {
        setStationIndex(targetIdx);
        setTravelPhase('arriving');
        warpRef.current = { speed: 0.18, direction: dir, targetIndex: targetIdx };
        stampStation(nextId);
        if (typeof window !== 'undefined') {
          window.scrollTo?.(0, 0);
          if (window.location.hash !== `#${nextId}`) {
            window.history.replaceState(null, '', `#${nextId}`);
          }
        }
      }, (fromGate ? 180 : DEPART_MS) + WARP_MS);

      // Settle cleanly back to calm drift
      const t3 = window.setTimeout(() => {
        setTravelPhase('idle');
        setTravelTargetIndex(null);
        warpRef.current = { speed: 0, direction: dir, targetIndex: targetIdx };
        busyRef.current = false;
      }, (fromGate ? 180 : DEPART_MS) + WARP_MS + ARRIVE_MS);

      timersRef.current = [t1, t2, t3];
    },
    [clearTimers, stampStation],
  );

  const goToStation = useCallback(
    (target: number | StationId) => {
      if (busyRef.current) return;
      const idx =
        typeof target === 'number'
          ? Math.max(0, Math.min(STATION_IDS.length - 1, target))
          : Math.max(0, STATION_IDS.indexOf(target));
      if (entered && idx === stationIndex) return;
      const dir: 1 | -1 = !entered ? 1 : idx >= stationIndex ? 1 : -1;
      runFlight(idx, dir, !entered);
    },
    [entered, stationIndex, runFlight],
  );

  const enter = useCallback(
    (station?: StationId) => {
      const targetIdx = station ? STATION_IDS.indexOf(station) : stationIndex;
      runFlight(Math.max(0, targetIdx), 1, true);
    },
    [runFlight, stationIndex],
  );

  const nextStation = useCallback(() => {
    if (busyRef.current) return;
    const nextIdx = stationIndex >= STATION_IDS.length - 1 ? 0 : stationIndex + 1;
    runFlight(nextIdx, 1, false);
  }, [stationIndex, runFlight]);

  const prevStation = useCallback(() => {
    if (busyRef.current || stationIndex <= 0) return;
    runFlight(stationIndex - 1, -1, false);
  }, [stationIndex, runFlight]);

  const jumpToProject = useCallback(
    (projectId: string) => {
      setFocusedProjectId(projectId);
      if (mode === 'expedition') {
        goToStation('projects');
      } else {
        document.getElementById(`project-${projectId}`)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [mode, goToStation],
  );

  const setMode = useCallback(
    (next: ViewMode) => {
      clearTimers();
      busyRef.current = false;
      setTravelPhase('idle');
      setTravelTargetIndex(null);
      warpRef.current.speed = 0;
      try {
        localStorage.setItem(VIEW_KEY, next);
      } catch {
        // Ignore storage errors.
      }
      if (next === 'read') {
        scrollTargetRef.current = stationId;
      } else {
        setEntered(true);
      }
      setModeState(next);
    },
    [clearTimers, stationId],
  );

  useEffect(() => {
    document.documentElement.dataset.view = mode;
    return () => {
      delete document.documentElement.dataset.view;
    };
  }, [mode]);

  useEffect(() => {
    if (mode === 'expedition' && entered && travelPhase === 'idle') {
      stampStation(stationId);
    }
  }, [mode, entered, travelPhase, stationId, stampStation]);

  // Lock page vertical scroll on desktop (>= 1024px) for a true 100svh one-page
  // Mission Control cockpit; keep natural touch scrolling on mobile/tablet (< 1024px).
  useEffect(() => {
    if (mode !== 'expedition') return;
    const prev = document.body.style.overflow;
    if (window.innerWidth >= 1024) {
      document.body.style.overflow = 'hidden';
    }
    const onResize = () => {
      document.body.style.overflow = window.innerWidth >= 1024 ? 'hidden' : prev;
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      document.body.style.overflow = prev;
    };
  }, [mode]);

  useEffect(() => {
    if (mode === 'read' && scrollTargetRef.current) {
      document.getElementById(scrollTargetRef.current)?.scrollIntoView();
      scrollTargetRef.current = null;
    }
  }, [mode]);

  // Deliberate wheel & arrow-key navigation in Expedition mode
  useEffect(() => {
    if (mode !== 'expedition' || !entered || atlasOpen) return;

    const stepOrWarp = (dir: 1 | -1): 'substep' | 'warp' => {
      const now = performance.now();
      if (now < subStepCooldownRef.current) return 'substep';
      if (stepHandlerRef.current?.(dir)) {
        subStepCooldownRef.current = now + 240;
        return 'substep';
      }
      if (dir > 0) nextStation();
      else prevStation();
      return 'warp';
    };

    const throttle = createStepThrottle(
      stepOrWarp,
      () => busyRef.current || performance.now() < subStepCooldownRef.current,
      30,
    );

    const onWheel = (event: WheelEvent) => {
      if (window.innerWidth < 1024) return;
      if (document.querySelector('dialog[open]')) return;

      // Never hijack scrolling inside nested scrollable panels (e.g. Astronaut AI chat feed)
      const targetEl = event.target instanceof HTMLElement ? event.target : null;
      if (targetEl?.closest('aside')) return;

      event.preventDefault();
      const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1;
      throttle.push(event.deltaY * scale, event.timeStamp);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (busyRef.current || document.querySelector('dialog[open]')) return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('input, textarea, select, [contenteditable]')
      ) {
        return;
      }
      if (event.key === 'PageDown') {
        event.preventDefault();
        stepOrWarp(1);
      } else if (event.key === 'PageUp') {
        event.preventDefault();
        stepOrWarp(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextStation();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevStation();
      } else if (event.key === 'm' || event.key === 'M') {
        event.preventDefault();
        setAtlasOpen(true);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mode, entered, atlasOpen, nextStation, prevStation]);

  const value = useMemo<ExpeditionContextValue>(
    () => ({
      mode,
      setMode,
      entered,
      enter,
      stationIndex,
      stationId,
      travelPhase,
      travelDir,
      travelTargetId,
      travelTargetIndex,
      isTraveling,
      warpRef,
      goToStation,
      nextStation,
      prevStation,
      focusedProjectId,
      jumpToProject,
      atlasOpen,
      setAtlasOpen,
      registerStepHandler,
    }),
    [
      mode,
      setMode,
      entered,
      enter,
      stationIndex,
      stationId,
      travelPhase,
      travelDir,
      travelTargetId,
      travelTargetIndex,
      isTraveling,
      goToStation,
      nextStation,
      prevStation,
      focusedProjectId,
      jumpToProject,
      atlasOpen,
      registerStepHandler,
    ],
  );

  return <ExpeditionContext.Provider value={value}>{children}</ExpeditionContext.Provider>;
}

export function useExpedition(): ExpeditionContextValue {
  return useContext(ExpeditionContext);
}
