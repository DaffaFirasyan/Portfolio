import type { StationId } from '@/expedition/ExpeditionProvider';

export interface StoryChapter {
  id: 'gate' | StationId;
  code: string;
  title: { en: string; id: string };
  warpLine: { en: string; id: string };
  briefing: { en: string; id: string };
  ctaLabel?: { en: string; id: string };
  nextStation?: StationId;
}

/**
 * 6-Chapter Interactive Mission Flight Log grounded 100% in Daffa Firasyan's
 * verified repository data. Powers the Astronaut Guide and 3D Warp HUD.
 */
export const STORY_CHAPTERS: Record<'gate' | StationId, StoryChapter> = {
  gate: {
    id: 'gate',
    code: 'PRE-FLIGHT',
    title: { en: 'Mission Briefing', id: 'Briefing Misi' },
    warpLine: {
      en: 'Initiating 6-stage flight log from scattered data to real systems.',
      id: 'Memulai log 6 tahap dari data tersebar menjadi sistem nyata.',
    },
    briefing: {
      en: 'Welcome aboard! I will guide you through 6 chapters of Daffa’s engineering journey — from IEEE AI research to live production web systems.',
      id: 'Selamat datang! Saya akan memandu Anda melewati 6 bab perjalanan rekayasa Daffa — dari riset AI IEEE hingga sistem web produksi.',
    },
    ctaLabel: { en: 'Launch Chapter 01', id: 'Mulai Bab 01' },
    nextStation: 'home',
  },
  home: {
    id: 'home',
    code: 'CH 01',
    title: { en: 'The Premise', id: 'Identitas & Premis' },
    warpLine: {
      en: 'Entering Commander Dossier & IEEE 2026 Research Log.',
      id: 'Memasuki Dossier Commander & Log Riset IEEE 2026.',
    },
    briefing: {
      en: 'Every system here starts with messy operational data. Meet Daffa — Cumlaude IS graduate and first author of a peer-reviewed IEEE 2026 paper on KG-RAG.',
      id: 'Setiap sistem di sini berawal dari data operasional yang kompleks. Kenali Daffa — lulusan Cumlaude & penulis pertama paper IEEE 2026 tentang KG-RAG.',
    },
    ctaLabel: { en: 'Continue to 41 Tech Modules', id: 'Lanjut: 41 Modul Teknologi' },
    nextStation: 'skills',
  },
  skills: {
    id: 'skills',
    code: 'CH 02',
    title: { en: 'The Toolkit', id: 'Merakit Subsistem' },
    warpLine: {
      en: 'Calibrating 41 connected engineering & AI subsystems.',
      id: 'Mengkalibrasi 41 subsistem rekayasa & AI yang terhubung.',
    },
    briefing: {
      en: 'Click any subsystem node or skill tile — like Neo4j or FastAPI — to trace which real mission it powers.',
      id: 'Klik node subsistem atau skill mana saja — seperti Neo4j atau FastAPI — untuk melacak misi nyata yang digerakkannya.',
    },
    ctaLabel: { en: 'Continue to Field Deployments', id: 'Lanjut: Orbit Pengalaman' },
    nextStation: 'experience',
  },
  experience: {
    id: 'experience',
    code: 'CH 03',
    title: { en: 'Field Deployments', id: 'Lintasan Orbit Lapangan' },
    warpLine: {
      en: 'Charting orbital deployments from IoT farms to 350+ enterprise portals.',
      id: 'Memetakan orbit dari sensor IoT peternakan hingga 350+ portal Pertamina.',
    },
    briefing: {
      en: 'Select each orbital station to inspect Daffa’s real deployments: live IoT farms, Pertamina’s 350+ portal AI assistant, and Banjarsari’s civic web.',
      id: 'Pilih tiap stasiun orbit untuk melihat tugas lapangan Daffa: IoT peternakan, AI chatbot 350+ portal Pertamina, hingga platform Desa Banjarsari.',
    },
    ctaLabel: { en: 'Continue to Verified Missions', id: 'Lanjut: 4 Misi Proyek' },
    nextStation: 'projects',
  },
  projects: {
    id: 'projects',
    code: 'CH 04',
    title: { en: 'Proof in Production', id: 'Bukti di Produksi' },
    warpLine: {
      en: 'Loading 4 verified missions — from 92.9% KG-RAG accuracy to 7,682 live users.',
      id: 'Memuat 4 misi terverifikasi — dari akurasi KG-RAG 92,9% hingga 7.682 warga.',
    },
    briefing: {
      en: 'Here is the proof: AssetMind (explainability 4.72, 39/39 tests) alongside live platforms serving 7,682 residents. Open any mission for full details.',
      id: 'Ini buktinya: AssetMind (explainability 4.72, lulus 39/39 uji) bersama platform aktif bagi 7.682 warga. Buka detail untuk studi kasus lengkap.',
    },
    ctaLabel: { en: 'Continue to 14 Credentials', id: 'Lanjut: 14 Sertifikat' },
    nextStation: 'education',
  },
  education: {
    id: 'education',
    code: 'CH 05',
    title: { en: 'Verified Credentials', id: 'Fondasi & Sertifikasi' },
    warpLine: {
      en: 'Opening Telkom University Cumlaude record & 14 verified scans.',
      id: 'Membuka rekam Cumlaude Telkom University & 14 scan sertifikat.',
    },
    briefing: {
      en: 'Backed by a 3.65 Cumlaude degree and 14 verified scans (BNSP, ICADEIS 2026, HackerRank, Oracle, Huawei). Tap any scan to inspect at full resolution.',
      id: 'Didukung gelar S1 Cumlaude (3.65) dan 14 scan terverifikasi (BNSP, ICADEIS 2026, HackerRank, Oracle, Huawei). Klik scan untuk melihat ukuran penuh.',
    },
    ctaLabel: { en: 'Final Chapter: Uplink', id: 'Bab Akhir: Hubungi Daffa' },
    nextStation: 'contact',
  },
  contact: {
    id: 'contact',
    code: 'CH 06',
    title: { en: 'Next Mission Uplink', id: 'Misi Berikutnya' },
    warpLine: {
      en: 'Flight log complete — opening direct uplink channel.',
      id: 'Log perjalanan tuntas — membuka kanal komunikasi langsung.',
    },
    briefing: {
      en: 'Flight log complete! Daffa is Open to Work and ready for his next complex AI or Full-Stack mission. Send a direct transmission or grab his CV.',
      id: 'Log perjalanan selesai! Daffa berstatus Open to Work dan siap untuk misi AI atau Full-Stack berikutnya. Kirim pesan langsung atau unduh CV-nya.',
    },
    ctaLabel: { en: 'Replay from Chapter 01', id: 'Ulangi dari Bab 01' },
    nextStation: 'home',
  },
};
