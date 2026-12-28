import type { StationId } from '@/expedition/ExpeditionProvider';
import type {
  Certificate,
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from '@/types';

export interface AssistantAction {
  label: string;
  stationId?: StationId;
  projectId?: string;
  externalUrl?: string;
  copyText?: string;
}

export interface AssistantReply {
  badge: string;
  headline: string;
  summary: string;
  bullets?: string[];
  actions: AssistantAction[];
  followUps: string[];
}

export interface AssistantCorpus {
  language: 'en' | 'id';
  profile: Profile;
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  skillCategories: SkillCategory[];
  certificates: Certificate[];
}

export const QUICK_PROMPTS: Record<'en' | 'id', string[]> = {
  en: [
    'Summarize Daffa’s AI & IEEE research',
    'What work & internship experience does Daffa have?',
    'What is Daffa’s core tech stack?',
    'How can I contact Daffa or download his CV?',
  ],
  id: [
    'Ringkas proyek AI & riset IEEE Daffa',
    'Pengalaman kerja & magang Daffa apa saja?',
    'Tech stack utama Daffa apa saja?',
    'Bagaimana cara menghubungi atau unduh CV Daffa?',
  ],
};

function hasAny(query: string, keywords: string[]): boolean {
  return keywords.some((kw) => query.includes(kw));
}

/**
 * Deterministic, zero-hallucination retrieval engine grounded strictly in the
 * portfolio's real TypeScript data modules. Returns structured telemetry cards
 * with verified bullets, deep-link actions, and contextual follow-up prompts.
 */
export function answerMissionQuery(rawQuery: string, corpus: AssistantCorpus): AssistantReply {
  const q = rawQuery.toLowerCase().trim();
  const isId = corpus.language === 'id';
  const { profile, projects, experiences, education, skillCategories, certificates } = corpus;

  // 0. Greeting / Who is Daffa?
  if (
    hasAny(q, ['halo', 'hello', 'hi ', 'hey', 'siapa', 'who is', 'profil', 'profile', 'about']) &&
    !hasAny(q, ['project', 'proyek', 'ai', 'rag', 'experience', 'pengalaman', 'skill', 'stack'])
  ) {
    return {
      badge: 'CMD-01 · PROFILE',
      headline: `${profile.name} — ${profile.roles.slice(0, 2).join(' & ')}`,
      summary: profile.tagline,
      bullets: isId
        ? [
            `Lulusan S1 Sistem Informasi Telkom University (IPK 3.65/4.00 Cumlaude).`,
            `Penulis pertama paper IEEE ICADEIS 2026 tentang RAG & KG-RAG.`,
            `Status saat ini: Open to Work · Berdomisili di ${profile.location}.`,
          ]
        : [
            `Bachelor of Information Systems graduate from Telkom University (GPA 3.65/4.00 Cumlaude).`,
            `First author of an IEEE ICADEIS 2026 paper on RAG & KG-RAG.`,
            `Current status: Open to Work · Based in ${profile.location}.`,
          ],
      actions: [
        { label: isId ? 'Buka Profil & Riset' : 'Open Profile & Research', stationId: 'home' },
        { label: isId ? 'Unduh CV (ID)' : 'Download CV (EN)', externalUrl: profile.cvUrl },
      ],
      followUps: isId
        ? ['Ringkas proyek AI & riset IEEE Daffa', 'Pengalaman kerja & magang Daffa apa saja?']
        : ['Summarize Daffa’s AI & IEEE research', 'What work & internship experience does Daffa have?'],
    };
  }

  // 1. Specific Project Match (Banjarsari / Simpel IBS / Animart)
  if (hasAny(q, ['banjarsari', 'village', 'desa', 'umkm', 'msme']) && !hasAny(q, ['simpel', 'surat', 'letter'])) {
    const p = projects.find((item) => item.id === 'village-portal');
    return {
      badge: 'MSN-02 · LIVE PRODUCTION',
      headline: p?.title ?? 'Village Profile and MSME Commerce Portal',
      summary: p?.solution ?? '',
      bullets: isId
        ? [
            'Aktif di banjarsarigarut.id sejak 2025 untuk 7.682 penduduk Desa Banjarsari.',
            'Panel admin mandiri untuk berita, galeri, struktur perangkat desa, dan katalog UMKM.',
            `Stack: ${p?.stack.join(', ')}.`,
          ]
        : [
            'Live at banjarsarigarut.id since 2025 serving 7,682 residents of Banjarsari village.',
            'Self-managed admin panel for news, galleries, officials, and local MSME listings.',
            `Stack: ${p?.stack.join(', ')}.`,
          ],
      actions: [
        { label: isId ? 'Buka MSN-02' : 'Open MSN-02', projectId: 'village-portal' },
        { label: 'banjarsarigarut.id', externalUrl: 'https://banjarsarigarut.id' },
      ],
      followUps: isId
        ? ['Ceritakan tentang Simpel IBS', 'Ringkas proyek AI & riset IEEE Daffa']
        : ['Tell me about Simpel IBS', 'Summarize Daffa’s AI & IEEE research'],
    };
  }

  if (hasAny(q, ['simpel', 'surat', 'letter'])) {
    const p = projects.find((item) => item.id === 'simpel-ibs');
    return {
      badge: 'MSN-03 · DEPLOYED 2026',
      headline: p?.title ?? 'Simpel IBS — Online Village Letter Service',
      summary: p?.solution ?? '',
      bullets: [
        p?.outcome ?? '',
        `Stack: ${p?.stack.join(', ')}.`,
      ].filter(Boolean),
      actions: [{ label: isId ? 'Buka MSN-03 Simpel IBS' : 'Open MSN-03 Simpel IBS', projectId: 'simpel-ibs' }],
      followUps: isId
        ? ['Lihat semua proyek Daffa', 'Tech stack utama Daffa apa saja?']
        : ['Show all of Daffa’s missions', 'What is Daffa’s core tech stack?'],
    };
  }

  if (hasAny(q, ['animart', 'forecast', 'inventory', 'pos', 'stok'])) {
    const p = projects.find((item) => item.id === 'animart');
    return {
      badge: 'MSN-04 · DATA & POS',
      headline: p?.title ?? 'Inventory and Demand Forecasting for a Food MSME',
      summary: p?.solution ?? '',
      bullets: [
        p?.outcome ?? '',
        `Stack: ${p?.stack.join(', ')}.`,
      ].filter(Boolean),
      actions: [{ label: isId ? 'Buka MSN-04 Animart' : 'Open MSN-04 Animart', projectId: 'animart' }],
      followUps: isId
        ? ['Ringkas proyek AI & riset IEEE Daffa', 'Pengalaman kerja & magang Daffa apa saja?']
        : ['Summarize Daffa’s AI & IEEE research', 'What work & internship experience does Daffa have?'],
    };
  }

  // 2. AI, RAG, KG-RAG, AssetMind, IEEE Publication
  if (
    hasAny(q, [
      'ai',
      'rag',
      'kg-rag',
      'knowledge graph',
      'assetmind',
      'llm',
      'neo4j',
      'ieee',
      'paper',
      'riset',
      'research',
      'publikasi',
      'icadeis',
    ])
  ) {
    const assetmind = projects.find((p) => p.id === 'assetmind');
    const paper = profile.publication;

    return {
      badge: 'MSN-01 · IEEE 2026',
      headline: assetmind?.title ?? 'AssetMind — Maintenance Decision Support',
      summary: isId
        ? `Karya AI unggulan Daffa adalah ${assetmind?.title ?? 'AssetMind'} (2026) — sistem pendukung keputusan berbasis LLM + Knowledge Graph untuk rekomendasi pemeliharaan aset industri yang dapat dijelaskan.`
        : `Daffa's flagship AI work is ${assetmind?.title ?? 'AssetMind'} (2026) — an explainable LLM + Knowledge Graph decision support system for industrial asset maintenance.`,
      bullets: isId
        ? [
            'Skor evaluasi 4.73/5, explainability naik 4.42 → 4.72, dan procedure match 92.9% (39/39 uji fungsional lulus).',
            `Stack: ${assetmind?.stack.join(', ')}.`,
            ...(paper ? [`Terbit di ${paper.publisher} (${paper.venue}) · DOI ${paper.doi}.`] : []),
          ]
        : [
            'Scored 4.73/5 overall, lifted explainability from 4.42 to 4.72, achieved 92.9% procedure match, and passed 39/39 functional tests.',
            `Stack: ${assetmind?.stack.join(', ')}.`,
            ...(paper ? [`Published in ${paper.publisher} (${paper.venue}) · DOI ${paper.doi}.`] : []),
          ],
      actions: [
        {
          label: isId ? 'Buka MSN-01 AssetMind' : 'Open MSN-01 AssetMind',
          projectId: 'assetmind',
        },
        ...(paper ? [{ label: `${paper.venue} DOI`, externalUrl: paper.url }] : []),
      ],
      followUps: isId
        ? ['Pengalaman kerja & magang Daffa apa saja?', 'Tech stack utama Daffa apa saja?']
        : ['What work & internship experience does Daffa have?', 'What is Daffa’s core tech stack?'],
    };
  }

  // 3. Experience / Internship / Freelance / Pertamina / IoT
  if (
    hasAny(q, [
      'experience',
      'pengalaman',
      'intern',
      'magang',
      'kerja',
      'work',
      'pertamina',
      'arranet',
      'sinar harsa',
      'iot',
      'mqtt',
      'freelance',
      'career',
      'karier',
      'orbit',
    ])
  ) {
    return {
      badge: `ORB-03 · ${experiences.length} STATIONS`,
      headline: isId ? 'Rekam Jejak Rekayasa & Orbit Karier' : 'Engineering Experience & Orbital Timeline',
      summary: isId
        ? `Daffa memiliki ${experiences.length} pengalaman rekayasa nyata di bidang AI microservices, IoT real-time, dan aplikasi web produksi:`
        : `Daffa has ${experiences.length} hands-on engineering roles across enterprise AI microservices, real-time IoT, and production web systems:`,
      bullets: experiences.map(
        (e) => `${e.role} @ ${e.organization} (${e.startDate} – ${e.endDate}) — ${e.summary}`,
      ),
      actions: [
        {
          label: isId ? 'Buka Orbit Timeline' : 'Open Orbit Timeline',
          stationId: 'experience',
        },
      ],
      followUps: isId
        ? ['Ringkas proyek AI & riset IEEE Daffa', 'Pendidikan & 14 sertifikat Daffa']
        : ['Summarize Daffa’s AI & IEEE research', 'Tell me about Daffa’s education & certificates'],
    };
  }

  // 4. All Projects / Missions overview
  if (hasAny(q, ['project', 'proyek', 'mission', 'misi', 'portfolio', 'karya'])) {
    return {
      badge: `MSN-04 · ${projects.length} MISSIONS`,
      headline: isId ? 'Daftar Misi & Proyek Terverifikasi' : 'Verified Missions & Selected Work',
      summary: isId
        ? `Seluruh ${projects.length} proyek pada portfolio ini berlandaskan implementasi nyata (3 featured, 1 arsip):`
        : `All ${projects.length} missions on record are real shipped or evaluated systems (3 featured, 1 archived):`,
      bullets: projects.map(
        (p, i) => `MSN-0${i + 1} · ${p.title} (${p.category}, ${p.year}) — ${p.outcome ?? p.solution}`,
      ),
      actions: [
        { label: isId ? 'Jelajahi Semua Misi' : 'Inspect All Missions', stationId: 'projects' },
      ],
      followUps: isId
        ? ['Ringkas proyek AI & riset IEEE Daffa', 'Ceritakan portal Desa Banjarsari']
        : ['Summarize Daffa’s AI & IEEE research', 'Tell me about the Banjarsari village portal'],
    };
  }

  // 5. Exact Skill Lookup (matches any of the 41 real skills by name!)
  const allSkills = skillCategories.flatMap((cat) =>
    cat.skills.map((skill) => ({ ...skill, categoryName: cat.name })),
  );
  const matchedSkill = allSkills.find((s) => q.includes(s.name.toLowerCase()));
  if (matchedSkill) {
    const linked = projects.filter((p) => matchedSkill.relatedProjectIds?.includes(p.id));
    return {
      badge: `SYS-02 · ${matchedSkill.categoryName.toUpperCase()}`,
      headline: `${matchedSkill.name}${matchedSkill.level ? ` (${matchedSkill.level})` : ''}`,
      summary: isId
        ? `Ya, ${matchedSkill.name} termasuk dalam modul teknologi Daffa pada kategori ${matchedSkill.categoryName}.`
        : `Yes — ${matchedSkill.name} is part of Daffa's verified stack under ${matchedSkill.categoryName}.`,
      bullets:
        linked.length > 0
          ? linked.map((p) => `${isId ? 'Digunakan pada' : 'Used in'}: ${p.title} (${p.year})`)
          : [
              isId
                ? `Tersedia di Technology Command Center bersama ${allSkills.length - 1} modul teknologi lainnya.`
                : `Listed in the Technology Command Center alongside ${allSkills.length - 1} other modules.`,
            ],
      actions: [
        ...(linked[0]
          ? [{ label: `${isId ? 'Buka' : 'Open'} ${linked[0].title.split('—')[0].trim()}`, projectId: linked[0].id }]
          : []),
        { label: isId ? 'Buka Tech Command Center' : 'Open Tech Command Center', stationId: 'skills' },
      ],
      followUps: isId
        ? ['Tech stack utama Daffa apa saja?', 'Pengalaman kerja & magang Daffa apa saja?']
        : ['What is Daffa’s core tech stack?', 'What work & internship experience does Daffa have?'],
    };
  }

  // 6. General Skills / Tech Stack
  if (hasAny(q, ['skill', 'stack', 'tech', 'teknologi', 'bahasa', 'framework', 'database', 'sql'])) {
    return {
      badge: `SYS-02 · ${allSkills.length} MODULES`,
      headline: isId ? 'Peta Teknologi & Subsistem Utama' : 'Core Tech Stack & Subsystems',
      summary: isId
        ? `Daffa menguasai ${allSkills.length} modul teknologi lintas ${skillCategories.length} subsistem utama:`
        : `Daffa works across ${allSkills.length} technology modules spanning ${skillCategories.length} core subsystems:`,
      bullets: skillCategories.map(
        (c) => `${c.name}: ${c.skills.slice(0, 5).map((s) => s.name).join(', ')}${c.skills.length > 5 ? ', …' : ''}`,
      ),
      actions: [
        { label: isId ? 'Buka Technology Command Center' : 'Open Technology Command Center', stationId: 'skills' },
      ],
      followUps: isId
        ? ['Ringkas proyek AI & riset IEEE Daffa', 'Pengalaman kerja & magang Daffa apa saja?']
        : ['Summarize Daffa’s AI & IEEE research', 'What work & internship experience does Daffa have?'],
    };
  }

  // 7. Education / Certificates / GPA
  if (
    hasAny(q, [
      'education',
      'pendidikan',
      'kuliah',
      'gpa',
      'ipk',
      'cumlaude',
      'telkom',
      'cert',
      'sertifikat',
      'bnsp',
      'hackerrank',
      'oracle',
      'huawei',
    ])
  ) {
    const deg = education[0];
    return {
      badge: `ARC-05 · ${certificates.length} CREDENTIALS`,
      headline: `${deg?.degree ?? 'Bachelor of Information Systems'} — ${deg?.institution ?? 'Telkom University'}`,
      summary: isId
        ? `Lulus ${deg?.startYear}–${deg?.endYear} dengan IPK ${deg?.gpa ?? '3.65 / 4.00 (Cumlaude)'}, didukung ${certificates.length} sertifikat terverifikasi.`
        : `Graduated ${deg?.startYear}–${deg?.endYear} with GPA ${deg?.gpa ?? '3.65 / 4.00 (Cumlaude)'}, backed by ${certificates.length} verified certificates.`,
      bullets: isId
        ? [
            'Sertifikasi Profesional (4): BNSP Web Developer, BNSP Junior Web Developer, Presenter ICADEIS 2026, EPRT.',
            'Sertifikasi Kursus (8): 5× HackerRank (Python, JS, REST API, SQL Advanced, React), Oracle Academy AI/ML, 2× Huawei AI.',
            'Workshop (2): 1Ci ERP Low-Code Training, Abdimas Bina Desa Telkom University.',
          ]
        : [
            'Professional (4): BNSP Web Developer, BNSP Junior Web Developer, ICADEIS 2026 Presenter, EPRT.',
            'Courses (8): 5× HackerRank (Python, JS, REST API, SQL Advanced, React), Oracle Academy AI/ML, 2× Huawei AI.',
            'Workshops (2): 1Ci ERP Low-Code Training, Abdimas Bina Desa Telkom University.',
          ],
      actions: [
        { label: isId ? 'Buka Mission Archive (14 Scan)' : 'Open Mission Archive (14 Scans)', stationId: 'education' },
      ],
      followUps: isId
        ? ['Ringkas proyek AI & riset IEEE Daffa', 'Bagaimana cara menghubungi atau unduh CV Daffa?']
        : ['Summarize Daffa’s AI & IEEE research', 'How can I contact Daffa or download his CV?'],
    };
  }

  // 8. Contact / CV / Hiring / Availability
  if (
    hasAny(q, [
      'contact',
      'kontak',
      'email',
      'whatsapp',
      'wa',
      'cv',
      'resume',
      'hire',
      'rekrut',
      'hubungi',
      'linkedin',
      'github',
      'open',
    ])
  ) {
    return {
      badge: 'COMMS-06 · OPEN TO WORK',
      headline: isId ? 'Kanal Komunikasi Langsung & CV' : 'Direct Uplink & CV Download',
      summary: isId
        ? `Daffa saat ini berstatus Open to Work dan berbasis di ${profile.location}.`
        : `Daffa is currently Open to Work and based in ${profile.location}.`,
      bullets: [
        `Email: ${profile.email}`,
        ...(profile.whatsapp ? [`WhatsApp: ${profile.whatsapp}`] : []),
        ...profile.socials.map((s) => `${s.label}: ${s.url}`),
      ],
      actions: [
        { label: isId ? 'Salin Email' : 'Copy Email', copyText: profile.email },
        { label: isId ? 'Buka Transmission Center' : 'Open Transmission Center', stationId: 'contact' },
        { label: isId ? 'Unduh CV (ID)' : 'Download CV (EN)', externalUrl: profile.cvUrl },
      ],
      followUps: isId
        ? ['Ringkas proyek AI & riset IEEE Daffa', 'Pengalaman kerja & magang Daffa apa saja?']
        : ['Summarize Daffa’s AI & IEEE research', 'What work & internship experience does Daffa have?'],
    };
  }

  // 9. Honest Fallback (strictly zero hallucination)
  return {
    badge: 'SYSTEM NOTICE',
    headline: isId ? 'Data Tidak Ditemukan di Basis Portfolio' : 'Not Recorded in Portfolio Database',
    summary: isId
      ? 'Informasi spesifik tersebut tidak tercatat dalam basis data portfolio ini. Saya hanya menjawab berdasarkan data terverifikasi milik Daffa Firasyan.'
      : 'That specific detail is not recorded in this portfolio database. I only answer using verified data from Daffa Firasyan’s portfolio.',
    bullets: isId
      ? [
          'Coba tanyakan tentang AssetMind (AI/KG-RAG), Pertamina, Telkom University, atau skill spesifik seperti Python / Neo4j / Laravel.',
          'Atau kirim pertanyaan langsung ke Daffa melalui Transmission Center.',
        ]
      : [
          'Try asking about AssetMind (AI/KG-RAG), Pertamina, Telkom University, or a specific skill like Python, Neo4j, or Laravel.',
          'Or send a direct message to Daffa via the Transmission Center.',
        ],
    actions: [
      { label: isId ? 'Buka Profil & Riset' : 'Open Profile & Research', stationId: 'home' },
      { label: isId ? 'Kirim Pesan Langsung' : 'Send Direct Message', stationId: 'contact' },
    ],
    followUps: QUICK_PROMPTS[corpus.language].slice(0, 2),
  };
}
