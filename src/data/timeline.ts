export interface OrbitStationMeta {
  code: string;
  /** Concentric ring index around the Telkom University academic origin (1 = inner, 3 = outer). */
  ring: 1 | 2 | 3;
  /** Placement angle in degrees on the SVG orbital chart. */
  angleDeg: number;
  sectorTag: { en: string; id: string };
}

/**
 * Orbital Career Timeline coordinates mapped strictly to `src/data/experiences.ts`.
 * Chronological progression radiates outward from the Academic Origin (Telkom University):
 * - Ring 1 (Inner, 2024–2025): PT Sinar Harsa Grasia (IoT & Django)
 * - Ring 2 (Middle, 2025): Pertamina Hulu Indonesia (Enterprise AI & RAG)
 * - Ring 3 (Outer, 2025–2026): Telkom University (Production Civic Web)
 */
export const ORBIT_STATION_META: Record<string, OrbitStationMeta> = {
  'arranet-fullstack': {
    code: 'ORB-01',
    ring: 1,
    angleDeg: 215,
    sectorTag: { en: 'IOT TELEMETRY', id: 'TELEMETRI IOT' },
  },
  'pertamina-ai': {
    code: 'ORB-02',
    ring: 2,
    angleDeg: 325,
    sectorTag: { en: 'ENTERPRISE AI', id: 'AI ENTERPRISE' },
  },
  'telkom-fullstack': {
    code: 'ORB-03',
    ring: 3,
    angleDeg: 40,
    sectorTag: { en: 'CIVIC PLATFORM', id: 'PLATFORM PUBLIK' },
  },
};

export function orbitMetaOf(experienceId: string, index: number): OrbitStationMeta {
  return (
    ORBIT_STATION_META[experienceId] ?? {
      code: `ORB-${String(index + 1).padStart(2, '0')}`,
      ring: ((index % 3) + 1) as 1 | 2 | 3,
      angleDeg: 45 + index * 110,
      sectorTag: { en: 'ENGINEERING', id: 'REKAYASA' },
    }
  );
}
