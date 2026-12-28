import { profile } from './profile';

export type MissionTone = 'online' | 'telemetry' | 'accent' | 'neutral';

export interface MissionMeta {
  code: string;
  domainCode: string;
  status: { en: string; id: string };
  tone: MissionTone;
  /** Verified external link already evidenced in the repository (DOI or live domain). */
  externalLink?: {
    url: string;
    label: { en: string; id: string };
  };
}

/**
 * Mission Control telemetry metadata layered over `src/data/projects.ts`.
 * Every status, domain tag, and link is strictly grounded in verified repository data.
 */
export const MISSION_META: Record<string, MissionMeta> = {
  assetmind: {
    code: 'MSN-01',
    domainCode: 'AI · KG-RAG',
    status: { en: 'IEEE 2026 PUBLISHED', id: 'TERBIT IEEE 2026' },
    tone: 'accent',
    externalLink: profile.publication
      ? {
          url: profile.publication.url,
          label: { en: 'IEEE Xplore DOI', id: 'DOI IEEE Xplore' },
        }
      : undefined,
  },
  'village-portal': {
    code: 'MSN-02',
    domainCode: 'WEB · PORTAL',
    status: { en: 'LIVE PRODUCTION', id: 'AKTIF PRODUKSI' },
    tone: 'online',
    externalLink: {
      url: 'https://banjarsarigarut.id',
      label: { en: 'banjarsarigarut.id', id: 'banjarsarigarut.id' },
    },
  },
  'simpel-ibs': {
    code: 'MSN-03',
    domainCode: 'WEB · SERVICE',
    status: { en: 'DEPLOYED 2026', id: 'RILIS 2026' },
    tone: 'telemetry',
  },
  animart: {
    code: 'MSN-04',
    domainCode: 'DATA · FORECAST',
    status: { en: 'USER-ACCEPTED 2025', id: 'DITERIMA 2025' },
    tone: 'neutral',
  },
};

export function missionMetaOf(projectId: string, index: number): MissionMeta {
  return (
    MISSION_META[projectId] ?? {
      code: `MSN-${String(index + 1).padStart(2, '0')}`,
      domainCode: 'SYSTEM',
      status: { en: 'ARCHIVED', id: 'ARSIP' },
      tone: 'neutral',
    }
  );
}
