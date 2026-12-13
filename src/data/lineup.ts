export type RoleBadge =
  | 'KAHIM'
  | 'WAKAHIM'
  | 'SEKRETARIS'
  | 'BENDAHARA'
  | 'KADEPT'
  | 'KABIRO'
  | 'KADIV'
  | 'WAKADIV';

export type SectionCategory = 'executive' | 'sekben' | 'departments' | 'bureaus';

export type FilterCategory = 'all' | 'exec_sekben' | 'departments' | 'bureaus';

export interface Member {
  id: string;
  index: number;
  name: string;
  nim: string;
  roleBadge: RoleBadge;
  roleTitle: string;
  section: SectionCategory;
  unitId?: string;
  unitName?: string;
  divisionName?: string;
}

export interface DivisionGroup {
  id: string;
  name: string;
  jobdesk: string;
  kadiv: Member[];
  wakadiv: Member[];
}

export interface CabinetUnit {
  id: string;
  code: string;
  name: string;
  section: 'departments' | 'bureaus';
  focus: string;
  description: string;
  programKerja: string[];
  head: Member;
  divisions: DivisionGroup[];
}

export const EXECUTIVE_MEMBERS: Member[] = [
  {
    id: '202431157',
    index: 1,
    name: 'Imam Al Asri',
    nim: '202431157',
    roleBadge: 'KAHIM',
    roleTitle: 'Ketua Himpunan',
    section: 'executive',
    unitId: 'pimpinan-umum',
    unitName: 'Executive Board (Pimpinan Umum)',
  },
  {
    id: '202431158',
    index: 2,
    name: 'Muhammad Malik Abdul Aziz',
    nim: '202431158',
    roleBadge: 'WAKAHIM',
    roleTitle: 'Wakil Ketua Himpunan',
    section: 'executive',
    unitId: 'pimpinan-umum',
    unitName: 'Executive Board (Pimpinan Umum)',
  },
];

export const SEKBEN_MEMBERS: Member[] = [
  {
    id: '202431140',
    index: 3,
    name: 'Paris Karina Naswa',
    nim: '202431140',
    roleBadge: 'SEKRETARIS',
    roleTitle: 'Sekretaris Jenderal',
    section: 'sekben',
    unitId: 'sekben',
    unitName: 'Sekretaris & Bendahara',
  },
  {
    id: '202431084',
    index: 4,
    name: 'Selvia Ananda Widjaya',
    nim: '202431084',
    roleBadge: 'SEKRETARIS',
    roleTitle: 'Sekretaris Umum',
    section: 'sekben',
    unitId: 'sekben',
    unitName: 'Sekretaris & Bendahara',
  },
  {
    id: '202431141',
    index: 5,
    name: 'Ahrakial Wirda',
    nim: '202431141',
    roleBadge: 'SEKRETARIS',
    roleTitle: 'Sekretaris I',
    section: 'sekben',
    unitId: 'sekben',
    unitName: 'Sekretaris & Bendahara',
  },
  {
    id: '202431012',
    index: 6,
    name: 'Galuh Candra Kirana',
    nim: '202431012',
    roleBadge: 'SEKRETARIS',
    roleTitle: 'Sekretaris II',
    section: 'sekben',
    unitId: 'sekben',
    unitName: 'Sekretaris & Bendahara',
  },
  {
    id: '202431160',
    index: 7,
    name: 'Claudia Sherly Febriana Dewi',
    nim: '202431160',
    roleBadge: 'BENDAHARA',
    roleTitle: 'Bendahara I',
    section: 'sekben',
    unitId: 'sekben',
    unitName: 'Sekretaris & Bendahara',
  },
  {
    id: '202431013',
    index: 8,
    name: 'Tashfia Wahdah Fuady',
    nim: '202431013',
    roleBadge: 'BENDAHARA',
    roleTitle: 'Bendahara II',
    section: 'sekben',
    unitId: 'sekben',
    unitName: 'Sekretaris & Bendahara',
  },
];

export const DEPARTMENT_UNITS: CabinetUnit[] = [
  {
    id: 'dept-human-capital',
    code: 'D-01',
    name: 'Dept. Human Capital',
    section: 'departments',
    focus: 'Talent Stewardship & Leadership Pipeline',
    description:
      'Departemen yang berfokus pada pengembangan kapasitas sumber daya manusia, pemetaan kompetensi pengurus, serta pembentukan budaya kerja profesional berbasis spesialisasi dan evaluasi terukur.',
    programKerja: [
      'Open Recruitment & Onboarding Kabinet',
      'Evaluasi Kinerja & KPI Jobdesk Pengurus',
      'Leadership & Technical Upgrading Clinic',
    ],
    head: {
      id: '202431100',
      index: 9,
      name: 'Said Aqiel Syafaraz',
      nim: '202431100',
      roleBadge: 'KADEPT',
      roleTitle: 'Kepala Departemen',
      section: 'departments',
      unitId: 'dept-human-capital',
      unitName: 'Dept. Human Capital',
    },
    divisions: [
      {
        id: 'div-human-management',
        name: 'Divisi Human Management',
        jobdesk:
          'Mengelola database kader, monitoring KPI jobdesk harian pengurus lintas unit, serta audit kesehatan dan kedisiplinan tim organisasi.',
        kadiv: [
          {
            id: '202531103',
            index: 10,
            name: 'Syifa Rahadatul Aisyi',
            nim: '202531103',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'departments',
            unitId: 'dept-human-capital',
            unitName: 'Dept. Human Capital',
            divisionName: 'Divisi Human Management',
          },
        ],
        wakadiv: [
          {
            id: '202531113',
            index: 11,
            name: 'Maria Fransiska Tampubolon',
            nim: '202531113',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-human-capital',
            unitName: 'Dept. Human Capital',
            divisionName: 'Divisi Human Management',
          },
        ],
      },
      {
        id: 'div-human-development',
        name: 'Divisi Human Development',
        jobdesk:
          'Merancang kurikulum peningkatan soft-skill & kepemimpinan, sesi peer-mentoring, serta akselerasi adaptasi kader baru Teknik Informatika.',
        kadiv: [
          {
            id: '202431103',
            index: 12,
            name: 'Mikail Muhammad Jibril',
            nim: '202431103',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'departments',
            unitId: 'dept-human-capital',
            unitName: 'Dept. Human Capital',
            divisionName: 'Divisi Human Development',
          },
        ],
        wakadiv: [
          {
            id: '202431122',
            index: 13,
            name: 'Muhammad Ragil Azra Lubis',
            nim: '202431122',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-human-capital',
            unitName: 'Dept. Human Capital',
            divisionName: 'Divisi Human Development',
          },
          {
            id: '202531055',
            index: 14,
            name: 'Aulia Khairunnisa',
            nim: '202531055',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-human-capital',
            unitName: 'Dept. Human Capital',
            divisionName: 'Divisi Human Development',
          },
        ],
      },
    ],
  },
  {
    id: 'dept-student-affairs',
    code: 'D-02',
    name: 'Dept. Student Affairs',
    section: 'departments',
    focus: 'Student Advocacy, Cohesion & Athletics',
    description:
      'Garda terdepan pelayanan aspirasi mahasiswa Teknik Informatika, menjaga keharmonisan internal lintas angkatan, serta mewadahi minat, bakat, dan sportivitas mahasiswa.',
    programKerja: [
      'Informatics Aspiration & Advocacy Desk',
      'HIMAKA Bonding & Internal Cohesion Night',
      'Informatics Cup & E-Sport Community League',
    ],
    head: {
      id: '202431099',
      index: 15,
      name: 'Ni Kadek Intan Swandewi Suari',
      nim: '202431099',
      roleBadge: 'KADEPT',
      roleTitle: 'Kepala Departemen',
      section: 'departments',
      unitId: 'dept-student-affairs',
      unitName: 'Dept. Student Affairs',
    },
    divisions: [
      {
        id: 'div-student-advocacy',
        name: 'Divisi Student Advocacy',
        jobdesk:
          'Menampung, memverifikasi, dan mengawal aspirasi akademik maupun kesejahteraan mahasiswa ke pihak program studi dan kemahasiswaan.',
        kadiv: [
          {
            id: '202531161',
            index: 16,
            name: 'Jeshika Mayasari',
            nim: '202531161',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'departments',
            unitId: 'dept-student-affairs',
            unitName: 'Dept. Student Affairs',
            divisionName: 'Divisi Student Advocacy',
          },
        ],
        wakadiv: [
          {
            id: '202531053',
            index: 17,
            name: 'Nadjwa Nurul Hasanah',
            nim: '202531053',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-student-affairs',
            unitName: 'Dept. Student Affairs',
            divisionName: 'Divisi Student Advocacy',
          },
        ],
      },
      {
        id: 'div-internal-management',
        name: 'Divisi Internal Management',
        jobdesk:
          'Menjaga ritme kekeluargaan antar-anggota himpunan, mengelola forum silaturahmi lintas angkatan, dan menciptakan iklim kerja kabinet yang inklusif.',
        kadiv: [
          {
            id: '202531182',
            index: 18,
            name: 'Zahra Nur Inayah',
            nim: '202531182',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'departments',
            unitId: 'dept-student-affairs',
            unitName: 'Dept. Student Affairs',
            divisionName: 'Divisi Internal Management',
          },
        ],
        wakadiv: [
          {
            id: '202531072',
            index: 19,
            name: 'Ahmad Farrel Izdihar Hanafi',
            nim: '202531072',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-student-affairs',
            unitName: 'Dept. Student Affairs',
            divisionName: 'Divisi Internal Management',
          },
          {
            id: '202531101',
            index: 20,
            name: 'Mahira Julista Khairah',
            nim: '202531101',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-student-affairs',
            unitName: 'Dept. Student Affairs',
            divisionName: 'Divisi Internal Management',
          },
          {
            id: '202531105',
            index: 21,
            name: 'Muhammad Adly Rizqannuari',
            nim: '202531105',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-student-affairs',
            unitName: 'Dept. Student Affairs',
            divisionName: 'Divisi Internal Management',
          },
        ],
      },
      {
        id: 'div-community-sports',
        name: 'Divisi Community and Sports',
        jobdesk:
          'Mengkoordinasikan komunitas minat bakat, jadwal latihan rutin olahraga & e-sports, serta menyelenggarakan turnamen mahasiswa Teknik Informatika.',
        kadiv: [
          {
            id: '202431110',
            index: 22,
            name: 'Abdillah Gesta Fahrezi',
            nim: '202431110',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'departments',
            unitId: 'dept-student-affairs',
            unitName: 'Dept. Student Affairs',
            divisionName: 'Divisi Community and Sports',
          },
        ],
        wakadiv: [
          {
            id: '202531063',
            index: 23,
            name: 'Varel Aglin Sibulo',
            nim: '202531063',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-student-affairs',
            unitName: 'Dept. Student Affairs',
            divisionName: 'Divisi Community and Sports',
          },
          {
            id: '202531020',
            index: 24,
            name: 'Thariq Fadel Ramadhan',
            nim: '202531020',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-student-affairs',
            unitName: 'Dept. Student Affairs',
            divisionName: 'Divisi Community and Sports',
          },
        ],
      },
    ],
  },
  {
    id: 'dept-research-career',
    code: 'D-03',
    name: 'Dept. Research and Career',
    section: 'departments',
    focus: 'Competitive Informatics & Career Readiness',
    description:
      'Motor penggerak inovasi teknologi, ekosistem prestasi lomba lintas angkatan, dan akselerasi kesiapan karier mahasiswa menuju dunia industri tech.',
    programKerja: [
      'RuangKarya HIMAKA (Bursa Tim & LPPM Sync)',
      'HIMAKA Career Blueprint & Alumni Synergy',
      'Competitive Programming & Tech Study Group',
    ],
    head: {
      id: '202431109',
      index: 25,
      name: 'Gilang Rahmat Pane',
      nim: '202431109',
      roleBadge: 'KADEPT',
      roleTitle: 'Kepala Departemen',
      section: 'departments',
      unitId: 'dept-research-career',
      unitName: 'Dept. Research and Career',
    },
    divisions: [
      {
        id: 'div-research-competition',
        name: 'Divisi Research and Competition',
        jobdesk:
          'Mengkurasi informasi kompetisi teknologi, memfasilitasi matchmaking tim RuangKarya lintas angkatan, dan mendampingi pengajuan riset bersama LPPM.',
        kadiv: [
          {
            id: '202431151',
            index: 26,
            name: 'Rangga Sutresna',
            nim: '202431151',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'departments',
            unitId: 'dept-research-career',
            unitName: 'Dept. Research and Career',
            divisionName: 'Divisi Research and Competition',
          },
        ],
        wakadiv: [
          {
            id: '202431111',
            index: 27,
            name: 'Rendy Pradika Abioga',
            nim: '202431111',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-research-career',
            unitName: 'Dept. Research and Career',
            divisionName: 'Divisi Research and Competition',
          },
          {
            id: '202531040',
            index: 28,
            name: 'Ziqri Fahrezal',
            nim: '202531040',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-research-career',
            unitName: 'Dept. Research and Career',
            divisionName: 'Divisi Research and Competition',
          },
        ],
      },
      {
        id: 'div-career-development',
        name: 'Divisi Career Development',
        jobdesk:
          'Menyelenggarakan klinik CV & portofolio teknis, seminar persiapan magang/kerja, serta menjembatani sesi mentorship langsung bersama alumni.',
        kadiv: [
          {
            id: '202431026',
            index: 29,
            name: 'Purnomo Jeremy Bambang',
            nim: '202431026',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'departments',
            unitId: 'dept-research-career',
            unitName: 'Dept. Research and Career',
            divisionName: 'Divisi Career Development',
          },
        ],
        wakadiv: [
          {
            id: '202531165',
            index: 30,
            name: 'Mart Sena Oneka Pandiangan',
            nim: '202531165',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-research-career',
            unitName: 'Dept. Research and Career',
            divisionName: 'Divisi Career Development',
          },
          {
            id: '202431202',
            index: 31,
            name: 'Panji Malik Ibrahim',
            nim: '202431202',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-research-career',
            unitName: 'Dept. Research and Career',
            divisionName: 'Divisi Career Development',
          },
        ],
      },
    ],
  },
  {
    id: 'dept-external-affairs',
    code: 'D-04',
    name: 'Dept. External Affairs',
    section: 'departments',
    focus: 'Public Diplomacy & Social Impact',
    description:
      'Wajah diplomasi eksternal HIMAKA IT-PLN dalam menjalin relasi strategis dengan himpunan kampus lain, alumni, komunitas teknologi, dan aksi pengabdian masyarakat.',
    programKerja: [
      'HIMAKA Social Impact & Pengabdian Teknologi',
      'Studi Banding & Diplomasi Antar-Himpunan',
      'Relasi Strategis Alumni & Komunitas Eksternal',
    ],
    head: {
      id: '202431164',
      index: 32,
      name: 'Fajar Febriano Admosa',
      nim: '202431164',
      roleBadge: 'KADEPT',
      roleTitle: 'Kepala Departemen',
      section: 'departments',
      unitId: 'dept-external-affairs',
      unitName: 'Dept. External Affairs',
    },
    divisions: [
      {
        id: 'div-social-impact',
        name: 'Divisi Social Impact',
        jobdesk:
          'Merancang program pengabdian masyarakat berbasis literasi digital, bakti sosial, dan kolaborasi aksi nyata bersama komunitas mitra.',
        kadiv: [
          {
            id: '202431004',
            index: 33,
            name: 'Dzaky Rahman Ikhsan',
            nim: '202431004',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'departments',
            unitId: 'dept-external-affairs',
            unitName: 'Dept. External Affairs',
            divisionName: 'Divisi Social Impact',
          },
        ],
        wakadiv: [
          {
            id: '202531029',
            index: 34,
            name: 'Khairunisa Salsabila',
            nim: '202531029',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-external-affairs',
            unitName: 'Dept. External Affairs',
            divisionName: 'Divisi Social Impact',
          },
          {
            id: '202431006',
            index: 35,
            name: 'Abyasa Rafa Asshadiq',
            nim: '202431006',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-external-affairs',
            unitName: 'Dept. External Affairs',
            divisionName: 'Divisi Social Impact',
          },
        ],
      },
      {
        id: 'div-public-relations',
        name: 'Divisi Public Relations',
        jobdesk:
          'Mengelola komunikasi eksternal, koordinasi kunjungan kerja/studi banding, serta menjaga citra dan relasi strategis HIMAKA di level regional maupun nasional.',
        kadiv: [
          {
            id: '202431082',
            index: 36,
            name: 'Ashyfa Zhabna Zhahara',
            nim: '202431082',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'departments',
            unitId: 'dept-external-affairs',
            unitName: 'Dept. External Affairs',
            divisionName: 'Divisi Public Relations',
          },
        ],
        wakadiv: [
          {
            id: '202531054',
            index: 37,
            name: 'Nayla Farah Syifa',
            nim: '202531054',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-external-affairs',
            unitName: 'Dept. External Affairs',
            divisionName: 'Divisi Public Relations',
          },
          {
            id: '202431134',
            index: 38,
            name: 'Zaki Zamani',
            nim: '202431134',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'departments',
            unitId: 'dept-external-affairs',
            unitName: 'Dept. External Affairs',
            divisionName: 'Divisi Public Relations',
          },
        ],
      },
    ],
  },
];

export const BUREAU_UNITS: CabinetUnit[] = [
  {
    id: 'biro-media-creative',
    code: 'B-01',
    name: 'Biro Media Creative',
    section: 'bureaus',
    focus: 'Visual Identity, Design & Documentation',
    description:
      'Studio kreatif resmi Kabinet Artha Navya yang menerjemahkan karakter modern, presisi, dan mewah ke dalam seluruh aset visual, publikasi digital, serta dokumentasi event.',
    programKerja: [
      'Artha Navya Visual Identity & Brand Book',
      'Social Media Editorial & Creative Campaign',
      'Cinematic Documentation & Annual Aftermovie',
    ],
    head: {
      id: '202431034',
      index: 39,
      name: 'Muhammad Akmal Ramadhan',
      nim: '202431034',
      roleBadge: 'KABIRO',
      roleTitle: 'Kepala Biro',
      section: 'bureaus',
      unitId: 'biro-media-creative',
      unitName: 'Biro Media Creative',
    },
    divisions: [
      {
        id: 'div-graphic-designer',
        name: 'Divisi Graphic Designer',
        jobdesk:
          'Merancang desain grafis feeds, poster publikasi, UI visual kampanye, serta menjaga konsistensi standar tipografi & warna kabinet.',
        kadiv: [
          {
            id: '202431054',
            index: 40,
            name: 'Sony Abdullah',
            nim: '202431054',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-media-creative',
            unitName: 'Biro Media Creative',
            divisionName: 'Divisi Graphic Designer',
          },
        ],
        wakadiv: [],
      },
      {
        id: 'div-media-documentations',
        name: 'Divisi Media Documentations',
        jobdesk:
          'Memproduksi dokumentasi foto & video di setiap agenda himpunan, menyunting reels/aftermovie, serta mengarsipkan aset multimedia secara terpusat.',
        kadiv: [
          {
            id: '202431112',
            index: 41,
            name: 'Farhan Salim Idrus',
            nim: '202431112',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-media-creative',
            unitName: 'Biro Media Creative',
            divisionName: 'Divisi Media Documentations',
          },
        ],
        wakadiv: [
          {
            id: '202431071',
            index: 42,
            name: 'Dean Hukama Wirasena',
            nim: '202431071',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-media-creative',
            unitName: 'Biro Media Creative',
            divisionName: 'Divisi Media Documentations',
          },
          {
            id: '202431095',
            index: 43,
            name: 'Fawaaz Naufal Prasyadi',
            nim: '202431095',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-media-creative',
            unitName: 'Biro Media Creative',
            divisionName: 'Divisi Media Documentations',
          },
        ],
      },
    ],
  },
  {
    id: 'biro-asset-management',
    code: 'B-02',
    name: 'Biro Asset and Management',
    section: 'bureaus',
    focus: 'Inventory Stewardship & Logistical Control',
    description:
      'Biro pengelola tata kelola aset fisik, inventarisasi perlengkapan himpunan, serta kesiapan dukungan logistik operasional di setiap agenda kabinet.',
    programKerja: [
      'Digitalisasi Katalog & Audit Inventaris Aset',
      'Standardisasi Sistem Peminjaman Perlengkapan',
      'Logistical Support & Pengelolaan Kesekretariatan',
    ],
    head: {
      id: '202431075',
      index: 44,
      name: 'Nuruliah Rifky',
      nim: '202431075',
      roleBadge: 'KABIRO',
      roleTitle: 'Kepala Biro',
      section: 'bureaus',
      unitId: 'biro-asset-management',
      unitName: 'Biro Asset and Management',
    },
    divisions: [
      {
        id: 'div-inventory-management',
        name: 'Divisi Inventory Management',
        jobdesk:
          'Melakukan pendataan berkala, perawatan berkala barang inventaris, serta pencatatan kondisi seluruh aset kesekretariatan HIMAKA.',
        kadiv: [
          {
            id: '202431018',
            index: 45,
            name: 'Ahmad Ilham Al Ghifari',
            nim: '202431018',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-asset-management',
            unitName: 'Biro Asset and Management',
            divisionName: 'Divisi Inventory Management',
          },
        ],
        wakadiv: [
          {
            id: '202531187',
            index: 46,
            name: 'Ruslie Sam Arya Pattipeilohy',
            nim: '202531187',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-asset-management',
            unitName: 'Biro Asset and Management',
            divisionName: 'Divisi Inventory Management',
          },
          {
            id: '202431019',
            index: 47,
            name: 'Rafael Ramadhan Indrawan',
            nim: '202431019',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-asset-management',
            unitName: 'Biro Asset and Management',
            divisionName: 'Divisi Inventory Management',
          },
        ],
      },
      {
        id: 'div-logistical-control',
        name: 'Divisi Logistical Control',
        jobdesk:
          'Mengkoordinasikan distribusi perlengkapan, peminjaman fasilitas teknis acara, dan kesiapan logistik operasional seluruh departemen.',
        kadiv: [
          {
            id: '202431079',
            index: 48,
            name: 'Salwa Azzahra Rambe',
            nim: '202431079',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-asset-management',
            unitName: 'Biro Asset and Management',
            divisionName: 'Divisi Logistical Control',
          },
        ],
        wakadiv: [
          {
            id: '202431106',
            index: 49,
            name: 'Muhammad Dhaffa Farras',
            nim: '202431106',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-asset-management',
            unitName: 'Biro Asset and Management',
            divisionName: 'Divisi Logistical Control',
          },
          {
            id: '202531010',
            index: 50,
            name: 'M. Mifta Fausan',
            nim: '202531010',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-asset-management',
            unitName: 'Biro Asset and Management',
            divisionName: 'Divisi Logistical Control',
          },
        ],
      },
    ],
  },
  {
    id: 'biro-business-partnership',
    code: 'B-03',
    name: 'Biro Business and Partnership',
    section: 'bureaus',
    focus: 'Commercial Ventures & Brand Alliances',
    description:
      'Unit penggerak kemandirian finansial dan kemitraan merek yang menginisiasi lini merchandise resmi serta kolaborasi sponsorship bersama mitra industri.',
    programKerja: [
      'Official HIMAKA Merchandise & Apparel Drop',
      'Strategic Tech Sponsorship & Brand Partnership',
      'Creative Danus & Entrepreneurial Showcase',
    ],
    head: {
      id: '202431074',
      index: 51,
      name: 'Jauzaa Yamanda Iftinan',
      nim: '202431074',
      roleBadge: 'KABIRO',
      roleTitle: 'Kepala Biro',
      section: 'bureaus',
      unitId: 'biro-business-partnership',
      unitName: 'Biro Business and Partnership',
    },
    divisions: [
      {
        id: 'div-merchandise-commercial',
        name: 'Divisi Merchandise and Commercial',
        jobdesk:
          'Merancang produksi merchandise eksklusif HIMAKA, mengelola manajemen stok dan penjualan, serta mengembangkan lini usaha kreatif kabinet.',
        kadiv: [
          {
            id: '202431008',
            index: 52,
            name: 'Panji Mahendra Lazuardi',
            nim: '202431008',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-business-partnership',
            unitName: 'Biro Business and Partnership',
            divisionName: 'Divisi Merchandise and Commercial',
          },
        ],
        wakadiv: [
          {
            id: '202431028',
            index: 53,
            name: 'Muhammad Ikram Hilmi',
            nim: '202431028',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-business-partnership',
            unitName: 'Biro Business and Partnership',
            divisionName: 'Divisi Merchandise and Commercial',
          },
        ],
      },
      {
        id: 'div-brand-partnership',
        name: 'Divisi Brand Partnership',
        jobdesk:
          'Menyusun proposal kemitraan strategis, melakukan negosiasi sponsorship, serta membangun aliansi jangka panjang dengan brand & media partner.',
        kadiv: [
          {
            id: '202531155',
            index: 54,
            name: 'Dzihni Chairani Dimyati Putri',
            nim: '202531155',
            roleBadge: 'KADIV',
            roleTitle: 'Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-business-partnership',
            unitName: 'Biro Business and Partnership',
            divisionName: 'Divisi Brand Partnership',
          },
        ],
        wakadiv: [
          {
            id: '202531026',
            index: 55,
            name: 'Diva Arika Candyana',
            nim: '202531026',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-business-partnership',
            unitName: 'Biro Business and Partnership',
            divisionName: 'Divisi Brand Partnership',
          },
          {
            id: '202531022',
            index: 56,
            name: 'Tamara Nurul Dafyah',
            nim: '202531022',
            roleBadge: 'WAKADIV',
            roleTitle: 'Wakil Kepala Divisi',
            section: 'bureaus',
            unitId: 'biro-business-partnership',
            unitName: 'Biro Business and Partnership',
            divisionName: 'Divisi Brand Partnership',
          },
        ],
      },
    ],
  },
];

export function flattenUnitMembers(units: CabinetUnit[]): Member[] {
  const members: Member[] = [];
  for (const unit of units) {
    members.push(unit.head);
    for (const div of unit.divisions) {
      members.push(...div.kadiv, ...div.wakadiv);
    }
  }
  return members;
}

export const ALL_MEMBERS: Member[] = [
  ...EXECUTIVE_MEMBERS,
  ...SEKBEN_MEMBERS,
  ...flattenUnitMembers(DEPARTMENT_UNITS),
  ...flattenUnitMembers(BUREAU_UNITS),
];
