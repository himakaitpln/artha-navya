export interface PhilosophyItem {
  code: string;
  term: string;
  meaning: string;
  detail: string;
}

export interface LogoAnatomyItem {
  id: string;
  code: string;
  symbol: string;
  title: string;
  description: string;
  swatchHex?: string;
}

export interface LeapItem {
  num: string;
  title: string;
  tagline: string;
  description: string;
}

export interface FlagshipProgram {
  code: string;
  title: string;
  badge: string;
  summary: string;
  pillars: string[];
}

export const ABOUT_HIMAKA = {
  title: 'Tentang HIMAKA IT-PLN',
  subtitle: 'Himpunan Mahasiswa Teknik Informatika Institut Teknologi PLN',
  body: 'Wadah eskalasi kompetensi, inovasi teknologi, dan rumah kolaborasi seluruh mahasiswa Teknik Informatika Institut Teknologi PLN. Berperan sebagai akselerator talenta sekaligus ruang aman bagi mahasiswa untuk bertumbuh secara akademik, profesional, dan sosial.',
};

export const ARTHA_NAVYA_PHILOSOPHY: PhilosophyItem[] = [
  {
    code: '01',
    term: 'ARTHA',
    meaning: 'Nilai Guna & Dampak Nyata',
    detail:
      'Melambangkan penciptaan nilai guna yang berharga—jangkar pengingat bahwa organisasi tidak boleh sekadar menjalankan program kerja, tetapi harus menghadirkan dampak nyata yang dirasakan seluruh mahasiswa.',
  },
  {
    code: '02',
    term: 'NAVYA',
    meaning: 'Pembaruan & Ekosistem Adaptif',
    detail:
      'Melambangkan semangat pembaruan dan inovasi—mendobrak tradisi birokrasi lama menuju ekosistem kerja yang modern, agile, dan adaptif terhadap perkembangan industri teknologi.',
  },
];

export const LOGO_ANATOMY: LogoAnatomyItem[] = [
  {
    id: 'geometry',
    code: 'A-01',
    symbol: '< >',
    title: 'Sudut Geometris (< >)',
    description:
      'Pondasi teknologi, struktur algoritmik, dan ketajaman logika Teknik Informatika sebagai pijakan utama gerakan kabinet.',
  },
  {
    id: 'arrow',
    code: 'A-02',
    symbol: '↗',
    title: 'Panah Melesat',
    description:
      'Akselerasi visi, orientasi growth, dan progresivitas (Navya) untuk melampaui batas standar organisasi mahasiswa.',
  },
  {
    id: 'curve',
    code: 'A-03',
    symbol: '≈',
    title: 'Lengkungan Organik',
    description:
      'Hembusan angin perubahan dan birokrasi yang fleksibel—menjaga organisasi tetap lincah, kolaboratif, dan manusiawi.',
  },
  {
    id: 'gold',
    code: 'A-04',
    symbol: '●',
    title: 'Luminous Gold (#CCA562)',
    description:
      'Simbol energi, optimisme, prestise, dan kehangatan HIMAKA IT-PLN sebagai rumah yang inklusif bagi seluruh angkatan.',
    swatchHex: '#CCA562',
  },
];

export const MAIN_VISION =
  'Mewujudkan HIMAKA IT-PLN sebagai himpunan yang adaptif dan profesional, hadir sebagai ruang eskalasi kompetensi, serta menjadi rumah bagi mahasiswa Teknik Informatika untuk memulai langkah eksplorasi dan berpulang membawa kebermanfaatan.';

export const STRATEGIC_MISSIONS: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'Budaya Kerja Spesialisasi',
    text: 'Membangun budaya kerja organisasi yang profesional melalui sistem manajemen berbasis spesialisasi dan evaluasi kinerja yang terukur.',
  },
  {
    num: '02',
    title: 'Eskalasi Teknologi',
    text: 'Mewadahi ruang eksplorasi teknologi dan pendampingan untuk membantu mahasiswa mengeskalasi kualitas mereka.',
  },
  {
    num: '03',
    title: 'Advokasi & Rumah Kolaborasi',
    text: 'Menghadirkan layanan advokasi yang responsif serta mewadahi ruang kolaborasi minat dan bakat dalam himpunan yang merangkul dan kekeluargaan.',
  },
  {
    num: '04',
    title: 'Kemitraan & Dampak Sosial',
    text: 'Memperluas jaringan kemitraan strategis dengan pihak eksternal untuk membuka peluang pengembangan karier, serta menyelenggarakan kolaborasi sosial yang memberikan dampak nyata bagi masyarakat.',
  },
];

export const THREE_LEAPS: LeapItem[] = [
  {
    num: '01',
    title: 'Modernisasi Struktur',
    tagline: 'Tech-Startup Specialization Model',
    description:
      'Merombak struktur tradisional menjadi berbasis spesialisasi peran ala tech-startup agar pengurus lulus dengan portofolio CV yang tajam dan relevan dengan industri.',
  },
  {
    num: '02',
    title: 'Transformasi Orientasi Jobdesk-Sentris',
    tagline: 'Consistent Hard-Skill Cadence',
    description:
      'Menggeser rutinitas dari "Proker-Sentris" menjadi "Jobdesk-Sentris" berdasarkan spesialisasi fungsi harian agar pengurus mengasah hard-skill secara konsisten sepanjang periode.',
  },
  {
    num: '03',
    title: 'Inisiasi Komunitas Kolaborasi Prestasi',
    tagline: 'Organic Cross-Batch Mentoring',
    description:
      'Wadah khusus penggiat kompetisi yang mempertemukan achievers dengan talenta baru untuk mentoring organik dan pembentukan tim lintas angkatan.',
  },
];

export const FLAGSHIP_PROGRAMS: FlagshipProgram[] = [
  {
    code: 'FP-01',
    title: 'RuangKarya HIMAKA',
    badge: 'TERINTEGRASI LPPM IT-PLN',
    summary:
      'Komunitas interaktif dan bursa pembentukan tim lintas angkatan untuk kompetisi teknologi, karya tulis, dan inovasi (terintegrasi dengan LPPM IT-PLN).',
    pillars: [
      'Matchmaking tim lomba lintas angkatan',
      'Mentoring PKM, Gemastik & Hackathon',
      'Sinkronisasi pendanaan & kurasi LPPM IT-PLN',
    ],
  },
  {
    code: 'FP-02',
    title: 'HIMAKA Career Blueprint',
    badge: 'INDUSTRY & ALUMNI SYNERGY',
    summary:
      'Seminar dan akselerasi karier mahasiswa melalui penyusunan CV strategis, networking, dan sinergi langsung bersama alumni HIMAKA.',
    pillars: [
      'Bedah CV & portofolio teknis berstandar industri',
      'Mock interview & career roadmap sharing',
      'Direct networking bersama alumni IT-PLN',
    ],
  },
];

export const EXECUTIVE_AND_SEKBEN_META = {
  'pimpinan-umum': {
    description:
      'Pucuk pimpinan eksekutif Kabinet Artha Navya yang mengawal arah kebijakan strategis, representasi eksternal himpunan, serta integrasi seluruh pilar departemen dan biro.',
    programKerja: [
      'Rapat Kerja & Sinkronisasi Roadmap Kabinet',
      'Evaluasi Kinerja & KPI Jobdesk Triwulanan',
      'Representasi Strategis Forum Kemahasiswaan & Dekanat',
    ],
    jobdesk:
      'Menetapkan visi operasional, mengambil keputusan strategis lintas bidang, serta memastikan implementasi Tiga Lompatan Besar berjalan terukur sepanjang periode 2026/2027.',
  },
  sekben: {
    description:
      'Garda terdepan tata kelola kesekretariatan modern, arsip digital terstruktur, dan transparansi manajemen keuangan himpunan berbasis akuntabilitas.',
    programKerja: [
      'Digitalisasi Arsip Persuratan & Proposal Kabinet',
      'Audit & Pelaporan Kas Berkala Berbasis Transparansi',
      'Standardisasi SOP Administrasi Lintas Unit',
    ],
    jobdesk:
      'Mengelola alur administrasi surat-menyurat, notulensi rapat strategis, penjadwalan kalender kabinet, serta perencanaan anggaran, pencatatan arus kas, dan laporan pertanggungjawaban keuangan.',
  },
} as const;
