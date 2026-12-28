export type Language = 'en' | 'id';

export const DICTIONARY = {
  en: {
    // Navigation & Global
    skipToContent: 'Skip to content',
    menu: 'Menu',
    cv: 'CV',
    builtWith: 'Built with React',

    // Hero
    openToWork: 'Open to work',
    notLooking: 'Not looking right now',
    viewProjects: 'View projects',
    downloadCv: 'View / Download CV (EN)',
    alternateCvNotice: 'Also available:',
    alternateCvLabel: 'Indonesian CV (ID)',
    alternateCvUrl: '/cv/daffa-firasyan-cv-id.pdf',

    // About
    publishedResearch: 'Published research',
    venue: 'Venue',
    publishedIn: 'Published in',
    location: 'Location',
    status: 'Status',

    // Experience
    present: 'Present',

    // Projects
    all: 'All',
    noProjectsYet: (cat: string) => `No projects in ${cat} yet.`,
    showAllProjects: 'Show all projects',
    viewCaseStudy: 'View case study',
    problem: 'Problem',
    solution: 'Solution',
    outcome: 'Outcome',
    stack: 'Stack',
    liveSite: 'Live site',
    sourceCode: 'Source code',
    repository: 'Repository',
    liveDemo: 'Live demo',
    close: 'Close',

    // Education & Certificates
    certificatesHeading: 'Certificates',
    verifiedScan: 'Verified certificate scan',
    verifyCredential: 'Verify credential',
    previous: 'Previous',
    next: 'Next',
    previousCertAria: 'Previous certificate',
    nextCertAria: 'Next certificate',
    scanError: (issuer: string) =>
      `The scan of this certificate could not be loaded. It was issued by ${issuer}.`,
    gpaLabel: 'GPA',
    catProfessional: 'Professional certifications',
    catCourse: 'Courses',
    catWorkshop: 'Workshops',
    catCompetition: 'Competitions',
    catBootcamp: 'Bootcamps',

    // Contact
    fastestWay:
      'The fastest way to reach me is email. I read everything and reply to anything specific.',
    directEmailNotice: 'If you would rather not use the form, the address is right here.',
    socialLinks: 'Social links',
    nameLabel: 'Name',
    emailLabel: 'Email',
    messageLabel: 'Message',
    sendButton: 'Send message',
    sendingButton: 'Sending…',
    sentMessage:
      'Thanks — your message is on its way. I reply to anything specific, usually within a couple of days.',
    sendAnother: 'Send another message',
    emailDirectly: 'Email me directly instead',
    copyEmail: 'Copy email',
    emailCopied: 'Copied!',
    chatOnWhatsApp: 'Chat on WhatsApp',
    emailMe: 'Email me',

    // Passport
    passport: 'Passport',
    stamped: 'Stamped',
    notStamped: 'Not yet stamped',
    arrival: 'Arrival',
    stampEarned: (name: string) => `Stamp earned: ${name}`,
    passportHint:
      'Read a section for five seconds and move on, and it is stamped. Nothing here is locked behind a stamp.',
    secretStamp: 'Secret stamp',
    stampComet: 'Comet',
    stampLanguage: 'Two tongues',
    stampReach: 'Reaching out',
    hintComet: 'A shooting star crosses the sky now and then. Click it.',
    hintLanguage: 'Switch the language of the page.',
    hintReach: 'Open the CV or copy the email address.',
    completeTitle: 'You read all of it.',
    completeNote: 'Thank you. If something here fits what you are building, write to me.',
    sound: 'Sound',
    cometLabel: 'Shooting star. Catch it for a secret stamp.',

    // Star map & Guided Observatory Expedition
    viewMap: 'Expedition',
    viewRead: 'Reading mode',
    backToSky: 'Back to the sky',
    mapHint: 'Scroll or use arrows to move between stations.',
    mapStart: 'Begin expedition',
    mapScrollHint: 'Use scroll, arrows, or the Star Map to explore.',
    prevSection: (name: string) => `Previous: ${name}`,
    nextSection: (name: string) => `Next: ${name}`,
    skipToRead: 'Skip to reading mode',
    starAtlas: 'Star map',
    youAreHere: 'You are here',
    backToStart: 'Back to start',
    readFullBio: 'Read full biography',
    openRecord: 'Open record',
    viewDetails: 'View details',
    discussProject: 'Discuss this project',
    pageOf: (from: number, to: number, total: number) => `${from}–${to} of ${total}`,
    stationOf: (current: number, total: number) =>
      `${String(current).padStart(2, '0')} / ${String(total).padStart(2, '0')}`,
    stationProfile: 'Profile & Research',
    stationSkills: 'Skills & Stack',
    stationExperience: 'Experience',
    stationProjects: 'Selected Projects',
    stationEducation: 'Education & Certificates',
    stationContact: 'Contact',
    usedInLabel: 'Used in',
    openProject: 'Open project',
    selectSkillHint: 'Select or hover a skill to see where it was applied.',
  },
  id: {
    // Navigation & Global
    skipToContent: 'Lewati ke konten',
    menu: 'Menu',
    cv: 'CV',
    builtWith: 'Dibuat dengan React',

    // Hero
    openToWork: 'Terbuka untuk peluang baru',
    notLooking: 'Sedang tidak mencari peluang baru',
    viewProjects: 'Lihat proyek',
    downloadCv: 'Lihat / Unduh CV (ID)',
    alternateCvNotice: 'Tersedia juga:',
    alternateCvLabel: 'English Resume (EN)',
    alternateCvUrl: '/cv/daffa-firasyan-cv-en.pdf',

    // About
    publishedResearch: 'Publikasi Ilmiah',
    venue: 'Konferensi',
    publishedIn: 'Diterbitkan oleh',
    location: 'Lokasi',
    status: 'Status',

    // Experience
    present: 'Sekarang',

    // Projects
    all: 'Semua',
    noProjectsYet: (cat: string) => `Belum ada proyek di kategori ${cat} saat ini.`,
    showAllProjects: 'Tampilkan semua proyek',
    viewCaseStudy: 'Lihat detail proyek',
    problem: 'Tantangan',
    solution: 'Solusi',
    outcome: 'Dampak',
    stack: 'Teknologi',
    liveSite: 'Kunjungi situs',
    sourceCode: 'Kode sumber',
    repository: 'Repositori',
    liveDemo: 'Demo langsung',
    close: 'Tutup',

    // Education & Certificates
    certificatesHeading: 'Sertifikat',
    verifiedScan: 'Sertifikat terverifikasi',
    verifyCredential: 'Verifikasi kredensial',
    previous: 'Sebelumnya',
    next: 'Berikutnya',
    previousCertAria: 'Sertifikat sebelumnya',
    nextCertAria: 'Sertifikat berikutnya',
    scanError: (issuer: string) =>
      `Gambar sertifikat tidak dapat dimuat. Diterbitkan oleh ${issuer}.`,
    gpaLabel: 'IPK',
    catProfessional: 'Sertifikasi profesional',
    catCourse: 'Kursus',
    catWorkshop: 'Workshop',
    catCompetition: 'Kompetisi',
    catBootcamp: 'Bootcamp',

    // Contact
    fastestWay:
      'Cara paling cepat menghubungi saya adalah melalui email. Saya rutin membaca pesan masuk dan siap berdiskusi lebih lanjut.',
    directEmailNotice:
      'Jika Anda lebih nyaman tanpa formulir, silakan kirim email langsung ke alamat di bawah ini.',
    socialLinks: 'Media sosial & profil',
    nameLabel: 'Nama',
    emailLabel: 'Email',
    messageLabel: 'Pesan',
    sendButton: 'Kirim pesan',
    sendingButton: 'Mengirim…',
    sentMessage:
      'Terima kasih — pesan Anda sudah terkirim. Saya akan membalasnya sesegera mungkin, biasanya dalam 1–2 hari kerja.',
    sendAnother: 'Kirim pesan lainnya',
    emailDirectly: 'Kirim email langsung',
    copyEmail: 'Salin email',
    emailCopied: 'Tersalin!',
    chatOnWhatsApp: 'Chat via WhatsApp',
    emailMe: 'Kirim email',

    // Passport
    passport: 'Paspor',
    stamped: 'Sudah dicap',
    notStamped: 'Belum dicap',
    arrival: 'Kedatangan',
    stampEarned: (name: string) => `Stempel didapat: ${name}`,
    passportHint:
      'Baca satu bagian selama lima detik lalu lanjutkan, maka bagian itu dicap. Tidak ada isi yang dikunci di balik stempel.',
    secretStamp: 'Stempel rahasia',
    stampComet: 'Komet',
    stampLanguage: 'Dua bahasa',
    stampReach: 'Menghubungi',
    hintComet: 'Sesekali ada bintang jatuh melintas. Klik bintang itu.',
    hintLanguage: 'Ganti bahasa halaman.',
    hintReach: 'Buka CV atau salin alamat email.',
    completeTitle: 'Anda membaca semuanya.',
    completeNote: 'Terima kasih. Jika ada yang cocok dengan yang sedang Anda bangun, tulis ke saya.',
    sound: 'Suara',
    cometLabel: 'Bintang jatuh. Tangkap untuk stempel rahasia.',

    // Peta bintang & Ekspedisi Observatorium Terarah
    viewMap: 'Mode jelajah',
    viewRead: 'Mode baca',
    backToSky: 'Kembali ke langit',
    mapHint: 'Scroll atau gunakan panah untuk berpindah antar stasiun.',
    mapStart: 'Mulai jelajahi',
    mapScrollHint: 'Gunakan scroll, tombol panah, atau Peta Rasi untuk menjelajah.',
    prevSection: (name: string) => `Sebelumnya: ${name}`,
    nextSection: (name: string) => `Berikutnya: ${name}`,
    skipToRead: 'Langsung mode baca',
    starAtlas: 'Peta rasi',
    youAreHere: 'Anda di sini',
    backToStart: 'Kembali ke awal',
    readFullBio: 'Baca biografi lengkap',
    openRecord: 'Buka rincian',
    viewDetails: 'Lihat detail lengkap',
    discussProject: 'Diskusikan proyek ini',
    pageOf: (from: number, to: number, total: number) => `${from}–${to} dari ${total}`,
    stationOf: (current: number, total: number) =>
      `${String(current).padStart(2, '0')} / ${String(total).padStart(2, '0')}`,
    stationProfile: 'Profil & Riset',
    stationSkills: 'Keahlian & Teknologi',
    stationExperience: 'Pengalaman Kerja',
    stationProjects: 'Proyek Pilihan',
    stationEducation: 'Pendidikan & Sertifikat',
    stationContact: 'Kontak',
    usedInLabel: 'Dipakai di',
    openProject: 'Buka proyek',
    selectSkillHint: 'Pilih atau arahkan kursor ke keahlian untuk melihat proyek terkait.',
  },
} as const;

export type Dictionary = {
  [K in keyof typeof DICTIONARY.en]: (typeof DICTIONARY.en)[K] extends (...args: infer P) => string
    ? (...args: P) => string
    : string;
};

export type DictionaryKey = keyof Dictionary;

