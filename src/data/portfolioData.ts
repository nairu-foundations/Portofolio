import type { ProfileData, Project, TechItem, ExperienceItem } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Rexza Teguh Permana',
  tagline: 'Full-Stack Developer & Desainer',
  education: 'Sistem Informasi (S1) • Universitas Bina Sarana Informatika (UBSI) • 2023 - Sekarang',
  status: 'Available for Engineering Roles & Projects',
  bio: 'Mahasiswa S1 Sistem Informasi di Universitas Bina Sarana Informatika yang berfokus pada pengembangan aplikasi web full-stack, sistem pendukung keputusan, serta pengujian keamanan aplikasi web menggunakan TypeScript, React, Laravel, dan PostgreSQL.',
  experienceStart: 'Active Developer',
  avatarUrl: '/avatar.jpeg',
  interests: [
    'Full-Stack Web Architecture',
    'Web Application Security',
    'Decision Support Systems',
    'UI/UX & Frontend Animations',
    'Agile Scrum Workflows'
  ],
  contact: {
    email: 'reksateguhpermana@gmail.com',
    github: 'https://github.com/nairu-foundations',
    linkedin: 'https://linkedin.com/in/rexza-teguh-permana',
    location: 'Yogyakarta, Indonesia'
  }
};

export const techStackData: TechItem[] = [
  // client interface layer
  {
    name: 'TypeScript',
    category: 'frontend',
    layer: 'client',
    iconKey: 'typescript',
    color: '#3178C6',
    roleTag: 'Type Contracts',
    usageContext: 'Type-safe contracts across full-stack applications and component props',
    projectLinks: ['spk-smart', 'desa-pilangsari', 'smkn1-ujungbatu']
  },
  {
    name: 'React',
    category: 'frontend',
    layer: 'client',
    iconKey: 'react',
    color: '#0284c7',
    roleTag: 'Component UI',
    usageContext: 'Component-driven UI, state management, custom hooks, and interactive dashboards',
    projectLinks: ['spk-smart', 'desa-pilangsari', 'smkn1-ujungbatu']
  },
  {
    name: 'Vite',
    category: 'frontend',
    layer: 'client',
    iconKey: 'vite',
    color: '#646CFF',
    roleTag: 'Build Tool',
    usageContext: 'Fast development server, HMR, and optimized production bundling',
    projectLinks: ['spk-smart', 'desa-pilangsari', 'smkn1-ujungbatu']
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    layer: 'client',
    iconKey: 'tailwindcss',
    color: '#06b6d4',
    roleTag: 'Design Tokens',
    usageContext: 'Utility-first styling, responsive layouts, and modern dashboard interfaces',
    projectLinks: ['spk-smart', 'smkn1-ujungbatu', 'kedai-siiteng']
  },
  {
    name: 'JavaScript',
    category: 'frontend',
    layer: 'client',
    iconKey: 'javascript',
    color: '#eab308',
    roleTag: 'Scripting Core',
    usageContext: 'Core web scripting, DOM events, localStorage persistence, and async flows',
    projectLinks: ['kedai-siiteng', 'spk-smart']
  },

  // backend engine layer
  {
    name: 'Laravel',
    category: 'backend',
    layer: 'backend',
    iconKey: 'laravel',
    color: '#ef4444',
    roleTag: 'MVC & REST Engine',
    usageContext: 'Backend routing, order state machines, Blade templating, and QR session management',
    projectLinks: ['kedai-siiteng']
  },
  {
    name: 'PHP',
    category: 'backend',
    layer: 'backend',
    iconKey: 'php',
    color: '#777BB4',
    roleTag: 'Server Language',
    usageContext: 'Server-side scripting and local development environment with Laragon',
    projectLinks: ['kedai-siiteng']
  },

  // database and cloud persistence layer
  {
    name: 'PostgreSQL',
    category: 'backend',
    layer: 'database',
    iconKey: 'postgresql',
    color: '#2563eb',
    roleTag: 'Relational Core',
    usageContext: 'Relational data modeling, complex queries, and transactional integrity',
    projectLinks: ['spk-smart']
  },
  {
    name: 'Supabase',
    category: 'backend',
    layer: 'database',
    iconKey: 'supabase',
    color: '#10b981',
    roleTag: 'Cloud Postgres & Auth',
    usageContext: 'Managed Postgres backend, authentication, and GitHub-integrated deployments',
    projectLinks: ['spk-smart']
  },
  {
    name: 'MySQL',
    category: 'backend',
    layer: 'database',
    iconKey: 'mysql',
    color: '#0284c7',
    roleTag: 'Transactional DB',
    usageContext: 'Relational database schemas for Laravel ordering and cashier systems',
    projectLinks: ['kedai-siiteng']
  },

  // infrastructure, security and tools layer
  {
    name: 'Burp Suite',
    category: 'tools',
    layer: 'devops',
    iconKey: 'burpsuite',
    color: '#f97316',
    roleTag: 'Security Testing',
    usageContext: 'Web application penetration testing, request interception, and vulnerability assessment',
    projectLinks: ['spk-smart']
  },
  {
    name: 'Git',
    category: 'tools',
    layer: 'devops',
    iconKey: 'git',
    color: '#f97316',
    roleTag: 'Version Control',
    usageContext: 'Version control, branching workflows, and repository management via nairu-foundations',
    projectLinks: ['spk-smart', 'desa-pilangsari', 'smkn1-ujungbatu', 'kedai-siiteng']
  },
  {
    name: 'Vercel',
    category: 'tools',
    layer: 'devops',
    iconKey: 'vercel',
    color: '#0f172a',
    roleTag: 'Edge Deployment',
    usageContext: 'Continuous deployment and fast global CDN hosting for React/Vite applications',
    projectLinks: ['spk-smart']
  },
  {
    name: 'Trello',
    category: 'tools',
    layer: 'devops',
    iconKey: 'trello',
    color: '#0079BF',
    roleTag: 'Agile Scrum',
    usageContext: 'Sprint backlogs, User Stories tracking, and structured project checklists',
    projectLinks: ['spk-smart']
  }
];

export const projectsData: Project[] = [
  {
    id: 'spk-smart',
    title: 'SPK Penilaian Mahasiswa PKL (Metode SMART)',
    subtitle: 'Sistem Pendukung Keputusan untuk PT Seven Inc.',
    category: 'fullstack',
    summary: 'Aplikasi web full-stack untuk penilaian mahasiswa PKL di PT Seven Inc. menggunakan metode Simple Multi-Attribute Rating Technique (SMART), lengkap dengan evaluasi keamanan menggunakan Burp Suite.',
    description: 'Dikembangkan menggunakan alur Agile Scrum (Trello) dengan React, TypeScript, Vite, PostgreSQL, dan Supabase. Proyek ini juga menjadi objek pengujian penetrasi (penetration testing) dan laporan proyek akhir keamanan web.',
    architecture: [
      'Frontend modern berbasis React, TypeScript, Vite, dan Tailwind CSS',
      'Database relasional PostgreSQL yang dikelola melalui Supabase',
      'Perhitungan bobot dan perankingan otomatis menggunakan metode SMART',
      'Pengujian keamanan aplikasi web menggunakan Burp Suite',
      'Deployment produksi terintegrasi GitHub di Vercel'
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'PostgreSQL',
      'Supabase',
      'Vercel',
      'Burp Suite',
      'Trello'
    ],
    highlights: [
      'Diimplementasikan untuk studi kasus penilaian mahasiswa PKL PT Seven Inc.',
      'Manajemen proyek terstruktur dengan Sprint Backlog & User Stories (US-01 – US-14)',
      'Dilengkapi laporan evaluasi keamanan web berbasis penetration testing'
    ],
    challenges: 'Memastikan akurasi perhitungan bobot metode SMART sekaligus menutup celah keamanan dasar pada alur autentikasi dan input data.',
    role: 'Full-Stack Developer & Security Tester',
    demoUrl: 'https://spk-penilaian-mahasiswa-pkl-metode.vercel.app/',
    githubUrl: 'https://github.com/nairu-foundations',
    imageUrl: '/projects/spk-smart.png',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Method', value: 'SMART DSS' },
      { label: 'Database', value: 'PostgreSQL / Supabase' },
      { label: 'Hosting', value: 'Vercel' }
    ]
  },
  {
    id: 'kedai-siiteng',
    title: 'Kedai Siiteng Coffee & Kitchen',
    subtitle: 'Sistem Pemesanan QR Meja & Manajemen Kasir Berbasis Laravel',
    category: 'fullstack',
    summary: 'Aplikasi web pemesanan restoran dan manajemen kasir berbasis Laravel dengan alur antrean pesanan, pemindahan meja, serta pemindaian QR code meja yang menjaga kompatibilitas stiker lama.',
    description: 'Memudahkan operasional kasir dalam memantau status pesanan dari paid, processing, ready, hingga completed, dilengkapi fitur filter status, pencarian transaksi, dan checklist item yang tersimpan di localStorage.',
    architecture: [
      'Backend MVC Laravel dengan Blade templating untuk dashboard kasir',
      'Alur transisi status pesanan berurutan (paid → processing → ready → completed)',
      'Manajemen token QR meja dengan grace period agar stiker QR lama tetap valid saat regenerasi',
      'Fitur Pindah Meja dan checklist pesanan persisten di browser menggunakan localStorage'
    ],
    stack: [
      'Laravel',
      'PHP',
      'MySQL',
      'Blade',
      'Tailwind CSS',
      'JavaScript'
    ],
    highlights: [
      'Filter tab status antrean kasir real-time (Semua, Perlu Disiapkan, Sedang Diproses, Siap Disajikan)',
      'Grace period token QR code untuk backward compatibility stiker meja',
      'Checklist item tersaji yang persisten di sisi kasir'
    ],
    challenges: 'Menjaga konsistensi alur transisi status pesanan dan memastikan regenerasi kode QR meja tidak langsung memutus sesi pelanggan yang sudah memindai stiker lama.',
    role: 'Full-Stack Developer',
    demoUrl: 'https://barcodeapp.site.je',
    isPrivateRepo: true,
    privateRepoReason: 'Repository privat untuk operasional aplikasi',
    imageUrl: '/projects/kedai-siiteng.png',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Framework', value: 'Laravel PHP' },
      { label: 'Order Flow', value: '4-Stage Queue' },
      { label: 'QR System', value: 'Token Grace Period' }
    ]
  },
  {
    id: 'desa-pilangsari',
    title: 'Website Pemerintah Desa Pilangsari',
    subtitle: 'Portal Informasi Resmi Desa Pilangsari - Gesi, Sragen',
    category: 'frontend',
    summary: 'Website profil dan layanan informasi publik untuk Pemerintah Desa Pilangsari, Kecamatan Gesi, Kabupaten Sragen yang dibangun dengan React, TypeScript, dan Vite.',
    description: 'Dirancang untuk menghadirkan informasi pemerintahan desa, profil wilayah, serta layanan warga secara cepat, responsif, dan mudah diakses melalui perangkat mobile maupun desktop.',
    architecture: [
      'Single Page Application (SPA) dengan React, TypeScript, dan Vite',
      'Desain responsif yang dioptimalkan untuk akses perangkat mobile warga',
      'Manajemen kode sumber dan kolaborasi terbuka melalui GitHub nairu-foundations'
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS'
    ],
    highlights: [
      'Menyajikan informasi resmi Pemerintah Desa Pilangsari - Gesi, Sragen',
      'Performa build cepat dan antarmuka ringan',
      'Kode sumber terpublikasi di organisasi GitHub nairu-foundations'
    ],
    challenges: 'Menyusun hierarki informasi pemerintahan desa agar tetap ringkas, jelas, dan mudah dinavigasi oleh masyarakat umum.',
    role: 'Frontend Developer',
    githubUrl: 'https://github.com/nairu-foundations/pemerintah-desa-pilangsari-gesi-sragen.git',
    imageUrl: '/projects/desa-pilangsari.png',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Platform', value: 'React & Vite' },
      { label: 'Type Safety', value: 'TypeScript' },
      { label: 'Scope', value: 'Public Gov Portal' }
    ]
  },
 {
    id: 'smkn1-ujungbatu',
    title: 'Website & Admin Dashboard SMKN 1 Ujung Batu',
    subtitle: 'Portal Multi-Halaman Sekolah, PPDB & Manajemen Konten',
    category: 'fullstack',
    summary: 'Website resmi multi-halaman untuk SMKN 1 Ujung Batu (Rokan Hulu, Riau) lengkap dengan informasi Jurusan, Kemitraan Industri (45+ Mitra), Bursa Kerja Khusus (BKK), PPDB, serta Portal Admin.',
    description: 'Mencakup pengembangan halaman profil sekolah, informasi akademik & Teaching Factory Terpadu, jadwal, galeri, serta dashboard admin (AdminLogin, PhotoManagerTab) untuk mengelola konten sekolah secara mandiri.',
    architecture: [
      'Antarmuka interaktif dengan React, TypeScript, Vite, dan Tailwind CSS',
      'Animasi transisi halaman dan komponen menggunakan Framer Motion',
      'Modul dashboard admin terpisah untuk autentikasi dan manajemen galeri foto',
      'Deployment produksi terintegrasi GitHub di Vercel'
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Vercel'
    ],
    highlights: [
      'Menampilkan informasi 45+ mitra perusahaan, BKK, dan Teaching Factory Terpadu',
      'Dilengkapi modul portal PPDB dan manajemen foto (PhotoManagerTab)',
      'Transisi antarmuka halus dengan Framer Motion'
    ],
    challenges: 'Merancang struktur navigasi sekolah yang lengkap (Profil, Jurusan, Kemitraan, Kesiswaan, PPDB, Admin) agar tetap rapi, responsif, dan mudah dikelola oleh staf sekolah.',
    role: 'Full-Stack Developer & UI Designer',
    githubUrl: 'https://github.com/nairu-foundations/smk-negeri-1-ujung-batu',
    demoUrl: 'https://smk-negeri-1-ujung-batu-ph9k-8qj6cep8r-nairuxza-2650s-projects.vercel.app/',
    imageUrl: '/projects/smkn1-ujungbatu.png',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Framework', value: 'React & TS' },
      { label: 'Animation', value: 'Framer Motion' },
      { label: 'Hosting', value: 'Vercel' }
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'edu-ubsi',
    period: '2023 - Sekarang',
    role: 'S1 Sistem Informasi',
    organization: 'Universitas Bina Sarana Informatika (UBSI)',
    badge: 'Pendidikan Formal',
    category: 'education',
    description:
      'Menempuh studi sarjana Sistem Informasi (NIM: 19231954) dengan fokus pada rekayasa perangkat lunak, perancangan sistem informasi berbasis web, keamanan aplikasi web, serta penyusunan laporan proyek akhir dan publikasi ilmiah.',
    highlights: [
      'Pengembangan Proyek Akhir SPK Penilaian Mahasiswa PKL Metode SMART',
      'Praktikum Keamanan Web menggunakan DVWA & Burp Suite',
      'Pengajuan naskah jurnal ilmiah melalui Open Journal Systems (OJS)'
    ],
    tech: ['System Design', 'Web Security', 'SQL', 'Algorithms', 'Software Engineering', 'Academic Research']
  },
  {
    id: 'exp-dts-komdigi',
    period: 'Mei 2025 - Jun 2025',
    role: 'Peserta Pelatihan Digital Entrepreneurship Academy (DEA)',
    organization: 'Digital Talent Scholarship (DTS) – BPSDM Komdigi',
    badge: 'Pelatihan Nasional',
    category: 'bootcamp',
    description:
      'Menyelesaikan pelatihan Pemasaran Digital dengan Kecerdasan Buatan (AI) untuk Wirausaha yang diselenggarakan oleh BLSDM Komdigi Yogyakarta sebagai bagian dari program Digital Talent Scholarship 2025.',
    highlights: [
      'Pemanfaatan AI untuk riset pasar dan persona pelanggan',
      'Pembuatan konten digital (teks, gambar, video) berbasis AI',
      'Optimasi kampanye dan analisis data pemasaran digital'
    ],
    tech: ['Digital Marketing', 'Generative AI', 'Data Analysis', 'Content Strategy']
  },
  {
    id: 'exp-freelance-web',
    period: '2025 - Sekarang',
    role: 'Full-Stack Web Developer',
    organization: 'Proyek Independen & nairu-foundations',
    badge: 'Web Development',
    category: 'project',
    description:
      'Mengembangkan berbagai aplikasi web untuk instansi pemerintahan desa, institusi pendidikan, dan bisnis kuliner mulai dari perancangan antarmuka, pengembangan backend/database, hingga deployment.',
    highlights: [
      'Membangun Website Pemerintah Desa Pilangsari - Gesi, Sragen',
      'Mengembangkan Portal & Dashboard Admin SMKN 1 Ujung Batu',
      'Membangun sistem pemesanan QR & kasir Laravel untuk Kedai Siiteng Coffee & Kitchen'
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Laravel', 'PHP', 'PostgreSQL', 'Supabase', 'MySQL', 'Tailwind CSS']
  },
  {
    id: 'exp-web-security',
    period: 'Okt 2026 - Des 2026',
    role: 'Web Security Practicum & Pentesting',
    organization: 'Praktikum Keamanan Web & Evaluasi Proyek Akhir',
    badge: 'Cybersecurity',
    category: 'security',
    description:
      'Melaksanakan modul praktikum keamanan aplikasi web menggunakan Damn Vulnerable Web Application (DVWA) dan pengujian penetrasi (penetration testing) menggunakan Burp Suite pada sistem SPK Penilaian Mahasiswa PKL.',
    highlights: [
      'Analisis kerentanan web menggunakan Burp Suite',
      'Penyelesaian modul praktikum DVWA',
      'Penyusunan Laporan Proyek Akhir evaluasi keamanan sistem'
    ],
    tech: ['Burp Suite', 'DVWA', 'Web App Pentesting', 'Security Reporting']
  }
];