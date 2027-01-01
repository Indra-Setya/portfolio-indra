export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Open Source' | 'Backend' | 'Full Stack' | 'AI' | 'Mobile';
  desc: string;
  role: string;
  tech: string[];
  image: string | null;
  github: string;
  demo?: string;
  problem: string;
  solution: string;
  impact: string;
  featured?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  type: 'work' | 'education';
  logo?: string;
  logoFallback?: string;
  desc: string;
  highlights: string[];
  skills: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: 'Google Cloud' | 'Dicoding' | 'Bangkit';
  period: string;
  skills: string[];
  verified: boolean;
}

export interface TechStackItem {
  name: string;
  category: 'backend' | 'frontend' | 'cloud_ai';
  color: string;
  level: string;
}

export const PERSONAL_INFO = {
  name: "Indra Setya Ari Irawan",
  shortName: "Indra Setya",
  title: "IT Programmer & Full-Stack Web Developer",
  tagline: "Membangun Aplikasi Web, Backend API & Utilitas Open-Source",
  bio: "Lulusan Sarjana Komputer (S.Kom) Teknik Informatika Universitas Ahmad Dahlan (IPK 3.59) dan alumni Bangkit Academy Cloud Computing Cohort. Saat ini bekerja sebagai IT Programmer di PT Selamat Jaya Persada, fokus pada pengembangan aplikasi web enterprise (HRIS & presensi), backend API dengan Laravel/Node.js/Python, database PostgreSQL/MySQL, serta kontainerisasi Docker di Linux.",
  location: "Yogyakarta, Indonesia",
  email: "indrasetya379@gmail.com",
  phone: "+62 881-7671-468",
  whatsappUrl: "https://wa.me/628817671468",
  githubUrl: "https://github.com/Indra-Setya",
  linkedinUrl: "https://www.linkedin.com/in/indra-setya-ari-irawan-57a700327",
  resumePath: "/Indra Setya Ari Irawan - Resume.pdf",
  profileImg: "/IMG/STR01416 (1).JPG",
  avatarImg: "/IMG/IMG_9198.jpg",
  status: "IT Programmer @ PT Selamat Jaya Persada",
  ipk: "3.59",
  contributions: 1541,
  streak: 366,
  longestStreak: 366,
  publicRepos: 23,
};

export const TECH_STACK: TechStackItem[] = [
  // Backend & Core
  { name: "PHP (Laravel)", category: "backend", color: "#FF2D20", level: "Harian" },
  { name: "Node.js & Express", category: "backend", color: "#339933", level: "Aktif" },
  { name: "Python (Flask & CLI)", category: "backend", color: "#3776AB", level: "Aktif" },
  { name: "PostgreSQL & MySQL", category: "backend", color: "#4169E1", level: "Harian" },
  { name: "RESTful API", category: "backend", color: "#5B6CFF", level: "Harian" },

  // Frontend & Mobile
  { name: "TypeScript / JS", category: "frontend", color: "#3178C6", level: "Aktif" },
  { name: "Vue.js & Inertia.js", category: "frontend", color: "#4FC08D", level: "Aktif" },
  { name: "React & Next.js", category: "frontend", color: "#61DAFB", level: "Proyek" },
  { name: "Tailwind CSS", category: "frontend", color: "#06B6D4", level: "Harian" },
  { name: "Kotlin (Android)", category: "frontend", color: "#7F52FF", level: "Proyek" },

  // DevOps, Cloud & Applied AI
  { name: "Docker & Compose", category: "cloud_ai", color: "#2496ED", level: "Harian" },
  { name: "Linux & Bash", category: "cloud_ai", color: "#FCC624", level: "Harian" },
  { name: "Git & GitHub Actions", category: "cloud_ai", color: "#F05032", level: "Harian" },
  { name: "Google Cloud (Bangkit)", category: "cloud_ai", color: "#4285F4", level: "Dasar / Proyek" },
  { name: "Redis", category: "cloud_ai", color: "#DC382D", level: "Proyek" },
  { name: "OpenCV & NLP (IndoBERT)", category: "cloud_ai", color: "#5B6CFF", level: "Proyek / Riset" },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "sjp-holding",
    role: "IT Programmer (Backend & Full-Stack)",
    company: "PT Selamat Jaya Persada (SJP Holding)",
    period: "Sep 2026 - Sekarang",
    type: "work",
    logo: "/IMG/sjp_logo.png",
    logoFallback: "SJP",
    desc: "Merancang, mengembangkan, dan memelihara aplikasi internal HRIS serta platform presensi karyawan terintegrasi dengan verifikasi biometrik wajah dan geofencing GPS untuk kebutuhan operasional perusahaan.",
    highlights: [
      "Membangun modul backend HRIS terpusat untuk pengelolaan data kepegawaian, jadwal shift, dan pelaporan kehadiran",
      "Mengintegrasikan layanan pengenalan wajah (OpenCV YuNet & SFace) dan validasi radius lokasi GPS untuk presensi lapangan",
      "Mengembangkan alur autentikasi Single Sign-On (SSO) internal berbasis token HMAC-SHA256 antar aplikasi perusahaan",
      "Menstandardisasi lingkungan pengembangan dan deployment menggunakan Docker Compose, PostgreSQL, dan Git/GitHub",
    ],
    skills: ["Laravel", "PHP 8.3", "PostgreSQL", "Docker", "REST API", "Inertia.js", "Vue 3", "OpenCV"],
  },
  {
    id: "bangkit",
    role: "Cloud Computing Cohort (Backend & QA — Capstone)",
    company: "Bangkit Academy (Google, Tokopedia, Gojek, Traveloka)",
    period: "Sep 2024 - Jan 2025",
    type: "work",
    logo: "/IMG/logo bangkit.png",
    logoFallback: "BA",
    desc: "Mengikuti jalur Cloud Computing dan berperan dalam pengembangan backend RESTful API menggunakan Node.js, pengujian endpoint QA, serta deployment layanan proyek capstone WizzMate ke Google Cloud Platform.",
    highlights: [
      "Membangun RESTful API backend menggunakan Node.js dan Express untuk integrasi dengan aplikasi mobile dan model ML",
      "Mengonfigurasi deployment layanan pada Google Cloud Run, Cloud SQL, dan Cloud Storage",
      "Melakukan pengujian fungsional endpoint (QA) dan dokumentasi API untuk tim capstone",
    ],
    skills: ["Node.js", "Express", "Google Cloud", "Cloud Run", "REST API", "QA Testing"],
  },
  {
    id: "murgung",
    role: "Full-Stack Web Developer (Freelance / Proyek)",
    company: "PT Murgung",
    period: "Mei 2023 - 2025",
    type: "work",
    logoFallback: "PT",
    desc: "Mengembangkan website profil perusahaan, sistem absensi karyawan berbasis lokasi GPS, serta modul rekapitulasi payroll berbasis web.",
    highlights: [
      "Membangun fitur presensi dengan validasi koordinat GPS browser untuk memantau kehadiran staf lapangan",
      "Menyusun modul rekap jam kerja, lembur, dan perhitungan slip gaji bulanan berbasis Laravel & MySQL",
      "Memperbarui tampilan website profil perusahaan agar responsif di perangkat desktop dan mobile",
    ],
    skills: ["Laravel", "PHP", "MySQL", "JavaScript", "Geolocation API", "Tailwind CSS"],
  },
  {
    id: "uad",
    role: "Sarjana Komputer (S.Kom) — Teknik Informatika",
    company: "Universitas Ahmad Dahlan",
    period: "2022 - 2026",
    type: "education",
    logo: "/IMG/logo UAD.png",
    logoFallback: "UAD",
    desc: "Lulus dengan IPK 3.59 / 4.00. Mendalami Rekayasa Perangkat Lunak, Basis Data, Pengembangan Web, serta riset tugas akhir di bidang Natural Language Processing (NLP).",
    highlights: [
      "IPK Kumulatif: 3.59 / 4.00",
      "Menyelesaikan riset tugas akhir sistem rekomendasi video edukatif berbasis IndoBERT dan FastText pada Moodle",
      "Aktif mengerjakan proyek pengembangan aplikasi web, mobile, dan komputasi awan",
    ],
    skills: ["Software Engineering", "Database Design", "Web Development", "NLP / Machine Learning"],
  },
  {
    id: "sma",
    role: "Jurusan MIPA (Matematika & IPA)",
    company: "SMA N 1 Ngawen",
    period: "Lulusan 2022",
    type: "education",
    logo: "/IMG/Logo SMA.png",
    logoFallback: "SMA",
    desc: "Menempuh pendidikan menengah atas dengan fokus Matematika dan IPA sebagai landasan logika analitis dan pemecahan masalah.",
    highlights: [
      "Membangun dasar logika matematika dan pemecahan masalah terstruktur",
      "Awal ketertarikan pada pemrograman komputer dan teknologi web",
    ],
    skills: ["Mathematics", "Logical Thinking", "Problem Solving"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "presensi-sjp",
    title: "Presensi SJP — HRIS & Smart Attendance",
    subtitle: "Internal HRIS, Face Recognition & GPS Geofencing",
    category: "Backend",
    desc: "Platform HRIS dan presensi karyawan internal PT Selamat Jaya Persada dengan verifikasi biometrik wajah, validasi radius lokasi GPS, pengelolaan jadwal shift, dan autentikasi SSO internal.",
    role: "IT Programmer (Backend & Full-Stack)",
    tech: ["Laravel", "PHP 8.3", "PostgreSQL", "Docker", "OpenCV", "Vue 3", "Inertia.js"],
    image: "/IMG/sjp_mining_bg.jpg",
    github: "https://github.com/IT-SJP/presensi-sjp",
    featured: true,
    problem: "Pencatatan kehadiran karyawan lapangan di site operasional memerlukan validasi identitas dan lokasi yang presisi serta data kepegawaian yang terpusat lintas unit.",
    solution: "Membangun aplikasi web berbasis Laravel + Inertia.js yang terintegrasi dengan layanan biometrik wajah (YuNet & SFace), validasi koordinat GPS radius lokasi, skema PostgreSQL terstruktur, dan container Docker.",
    impact: "Menyatukan pencatatan kehadiran dan data karyawan dalam satu sistem terpusat sehingga memudahkan pemantauan dan rekapitulasi HR harian.",
  },
  {
    id: "laravel-indo-validator",
    title: "laravel-indo-validator",
    subtitle: "Open-Source Indonesian Validation & Rupiah Toolkit (PHP/Laravel)",
    category: "Open Source",
    desc: "Library PHP 8 / Laravel zero-dependency untuk validasi & parsing NIK KTP (38 provinsi), NPWP 15 & 16 digit (PMK 112/2022), normalisasi nomor HP + deteksi operator, serta format Rupiah & terbilang.",
    role: "Creator & Maintainer",
    tech: ["PHP 8.3", "Laravel", "Composer", "PSR-4", "GitHub Actions"],
    image: null,
    github: "https://github.com/Indra-Setya/laravel-indo-validator",
    featured: true,
    problem: "Aplikasi enterprise di Indonesia (HRIS, ERP, fintech, e-commerce) berulang kali menulis ulang regex validasi NIK, NPWP 16 digit, nomor WhatsApp, dan fungsi terbilang kwitansi.",
    solution: "Merancang paket PSR-4 modular tanpa dependensi eksternal dengan 32 unit test otomatis, closure rules siap pakai untuk Laravel Request Validation, dan CI matrix PHP 8.1–8.3.",
    impact: "Dapat langsung dipasang di proyek PHP/Laravel untuk mempercepat implementasi validasi data lokal Indonesia dengan cakupan tes penuh.",
  },
  {
    id: "sql-schema-diff",
    title: "sql-schema-diff",
    subtitle: "Zero-Dep SQL DDL Diff & ALTER TABLE Migration Generator",
    category: "Open Source",
    desc: "CLI Python zero-dependency untuk membandingkan dua file skema SQL DDL (PostgreSQL & MySQL), mendeteksi perubahan breaking (DROP/ALTER), dan menghasilkan skrip migrasi serta ringkasan Markdown PR.",
    role: "Creator & Maintainer",
    tech: ["Python 3", "PostgreSQL", "MySQL", "SQL DDL", "CLI", "GitHub Actions"],
    image: null,
    github: "https://github.com/Indra-Setya/sql-schema-diff",
    featured: true,
    problem: "Review perubahan struktur tabel database saat Pull Request sering melewatkan perubahan destruktif (seperti drop kolom atau perubahan tipe data) tanpa tooling berat.",
    solution: "Membangun parser DDL ringan murni Python stdlib dengan normalisasi alias tipe SQL, output migrasi dialek Postgres/MySQL, serta flag --fail-on-breaking untuk gerbang CI.",
    impact: "Membantu developer memverifikasi perubahan skema database secara cepat baik di terminal lokal maupun pipeline CI.",
  },
  {
    id: "docker-compose-doctor",
    title: "docker-compose-doctor",
    subtitle: "Static Security & Production-Readiness Auditor for Docker Compose",
    category: "Open Source",
    desc: "CLI auditor statis untuk memeriksa docker-compose.yml terhadap 10 aturan keamanan & keandalan (hardcoded secret, port DB 0.0.0.0, tag :latest, privileged mode, healthcheck, resource limit).",
    role: "Creator & Maintainer",
    tech: ["Python 3", "Docker Compose", "YAML", "DevSecOps", "CI/CD"],
    image: null,
    github: "https://github.com/Indra-Setya/docker-compose-doctor",
    featured: true,
    problem: "Konfigurasi docker-compose.yml saat menuju produksi sering masih menyisakan kredensial hardcoded, port database terbuka ke publik, atau tidak memiliki restart policy dan batas memori.",
    solution: "Mengimplementasikan 10 aturan audit terstruktur (DC001–DC010) dengan skor kesehatan 0–100, laporan Text/Markdown/JSON, serta opsi --strict dan --min-score untuk CI.",
    impact: "Memudahkan pengecekan keamanan stack Docker secara otomatis sebelum deployment.",
  },
  {
    id: "pg-backup-kit",
    title: "pg-backup-kit",
    subtitle: "PostgreSQL & MySQL Backup, AES-256 Encryption & GFS Retention",
    category: "Open Source",
    desc: "Toolkit backup & restore otomatis PostgreSQL/MySQL dengan verifikasi checksum SHA-256, enkripsi opsional OpenSSL AES-256-CBC, rotasi retensi Grandfather-Father-Son (GFS), dan runner Docker.",
    role: "Creator & Maintainer",
    tech: ["Bash", "Python 3", "PostgreSQL", "MySQL", "Docker", "OpenSSL"],
    image: null,
    github: "https://github.com/Indra-Setya/pg-backup-kit",
    featured: false,
    problem: "Skrip backup database sederhana sering mengabaikan verifikasi integritas file, enkripsi at-rest, dan pembersihan arsip lama yang memenuhi disk server.",
    solution: "Menggabungkan skrip dump/restore (termasuk mode --dry-run) dengan engine pruner retensi GFS berbasis Python dan sidecar SHA-256 terverifikasi unit test.",
    impact: "Menyediakan fondasi backup database yang rapi, teruji, dan mudah dijalankan di server Linux atau container Docker.",
  },
  {
    id: "envguard-cli",
    title: "envguard-cli",
    subtitle: ".env Schema Validator, Secret Leak Scanner & Sync CLI",
    category: "Open Source",
    desc: "Utilitas Node.js zero-dependency untuk memvalidasi file .env terhadap skema tipe data, memindai kebocoran API key/token di kode sumber, dan menyinkronkan .env.example.",
    role: "Creator & Maintainer",
    tech: ["Node.js", "JavaScript ESM", "CLI", "Security", "DevOps"],
    image: null,
    github: "https://github.com/Indra-Setya/envguard-cli",
    featured: false,
    problem: "Kesalahan variabel environment yang hilang saat deploy dan risiko tidak sengaja meng-commit API key sering memicu bug di produksi.",
    solution: "Membangun CLI ringan berbasis Node.js native (tanpa node_modules) dengan subcommand check, scan, dan sync beserta tes otomatis node:test.",
    impact: "Mempercepat validasi konfigurasi proyek secara lokal maupun sebagai langkah pre-flight di CI.",
  },
  {
    id: "api-loadbench",
    title: "api-loadbench",
    subtitle: "HTTP/HTTPS Concurrent Load Benchmarker & Latency Profiler",
    category: "Open Source",
    desc: "CLI Node.js zero-dependency untuk load testing endpoint HTTP/HTTPS secara konkuren, menghitung p50/p90/p95/p99 latency, histogram ASCII, serta SLA gate untuk CI.",
    role: "Creator & Maintainer",
    tech: ["Node.js", "HTTP/HTTPS", "Performance", "CLI", "JSON Report"],
    image: null,
    github: "https://github.com/Indra-Setya/api-loadbench",
    featured: false,
    problem: "Developer sering membutuhkan pengecekan cepat performa dan distribusi latensi endpoint API tanpa harus menyiapkan tool benchmark eksternal yang kompleks.",
    solution: "Memanfaatkan native fetch dan performance.now() dengan worker konkuren, mode jumlah request atau durasi, grafik histogram terminal, serta flag --max-p95.",
    impact: "Memudahkan pengujian regresi latensi API langsung dari terminal atau pipeline GitHub Actions.",
  },
  {
    id: "pencatatan-ipl",
    title: "Pencatatan IPL Perumahan",
    subtitle: "Residential Billing, Kwitansi & Payment Tracking Web App",
    category: "Full Stack",
    desc: "Aplikasi web berbasis Laravel untuk manajemen iuran pemeliharaan lingkungan (IPL) warga perumahan, pencatatan pembayaran bulanan, pelaporan tunggakan, dan cetak kwitansi.",
    role: "Full-Stack Developer (Freelance)",
    tech: ["Laravel", "PHP", "MySQL", "Blade", "Tailwind CSS"],
    image: null,
    github: "https://github.com/Indra-Setya/Pencatatan-IPL-Perumahan",
    featured: false,
    problem: "Pengelola perumahan sebelumnya mencatat iuran bulanan secara manual sehingga menyulitkan pelacakan tunggakan dan pembuatan bukti pembayaran warga.",
    solution: "Mengembangkan dashboard pencatatan tagihan per blok/rumah, riwayat transaksi, ekspor laporan kas, serta pembuatan kwitansi otomatis.",
    impact: "Membuat rekapitulasi pembayaran warga lebih tertib, transparan, dan mudah diaudit oleh pengurus.",
  },
  {
    id: "edu-video",
    title: "Edu Video Recommendation Plugin",
    subtitle: "Moodle Learning Plugin dengan IndoBERT & FastText (Skripsi)",
    category: "AI",
    desc: "Plugin Moodle berbasis riset NLP untuk merekomendasikan video pembelajaran YouTube menggunakan analisis sentimen komentar (IndoBERT) dan kemiripan semantik materi (FastText).",
    role: "AI & Backend Developer (Tugas Akhir)",
    tech: ["Python", "IndoBERT", "FastText", "Flask", "Moodle", "NLP"],
    image: "/IMG/Proyek 1.png",
    github: "https://github.com/Indra-Setya/Plugin-Moodle-AI",
    featured: false,
    problem: "Mahasiswa memerlukan referensi video tambahan di dalam LMS Moodle yang relevan dengan topik mata kuliah serta memiliki tanggapan belajar yang positif.",
    solution: "Mengombinasikan pemeringkatan kemiripan teks FastText terhadap topik silabus dengan klasifikasi sentimen IndoBERT pada ulasan video melalui layanan API Flask.",
    impact: "Menghasilkan prototipe rekomendasi materi video langsung di halaman kursus Moodle sebagai implementasi riset skripsi Informatika.",
  },
  {
    id: "wizzmate",
    title: "WizzMate: Travel Guide API",
    subtitle: "Bangkit Academy 2024 Capstone Backend Service",
    category: "Backend",
    desc: "Layanan backend RESTful API untuk aplikasi rekomendasi wisata (Capstone Project Bangkit Academy 2024) yang dibangun dengan Node.js dan dideploy di Google Cloud Platform.",
    role: "Cloud Computing / Backend Developer",
    tech: ["Node.js", "Express", "Google Cloud", "Cloud Run", "Cloud SQL", "REST API"],
    image: "/IMG/Screenshot 2026-02-04 125425.png",
    github: "https://github.com/Iq11k/Capstone-WizzMate",
    featured: false,
    problem: "Tim mobile dan machine learning membutuhkan endpoint API terstruktur untuk menyajikan rekomendasi destinasi dan rencana perjalanan sesuai preferensi pengguna.",
    solution: "Merancang endpoint REST API berbasis Node.js/Express, menghubungkannya ke layanan ML, serta men-deploy container layanan pada Google Cloud Run.",
    impact: "Berhasil diintegrasikan penuh bersama tim Mobile & ML untuk demo kelulusan Capstone Bangkit Academy 2024.",
  },
  {
    id: "pt-murgung",
    title: "PT Murgung — Web & GPS Attendance",
    subtitle: "Company Profile, GPS Attendance & Payroll Web App",
    category: "Full Stack",
    desc: "Website profil perusahaan sekaligus sistem absensi karyawan berbasis validasi lokasi GPS browser dan rekapitulasi perhitungan payroll bulanan.",
    role: "Full-Stack Web Developer",
    tech: ["PHP", "Laravel", "MySQL", "JavaScript", "Geolocation API", "Tailwind CSS"],
    image: null,
    github: "https://github.com/Indra-Setya/murgung",
    featured: false,
    problem: "Perusahaan membutuhkan verifikasi presensi untuk staf operasional lapangan serta penyederhanaan perhitungan rekap gaji bulanan.",
    solution: "Membangun fitur check-in/out berbasis koordinat GPS dengan batas radius lokasi yang langsung terhubung ke tabel rekap jam kerja dan payroll.",
    impact: "Membantu operasional pencatatan kehadiran dan mempercepat rekapitulasi gaji bulanan secara terstruktur.",
  },
  {
    id: "longomate",
    title: "LongoMate — Language Learning App",
    subtitle: "Native Android Educational App (Kotlin & Firebase)",
    category: "Mobile",
    desc: "Aplikasi Android native berbasis Kotlin untuk latihan belajar bahasa dengan modul kosa kata, latihan pengucapan (Text-to-Speech), dan sistem poin.",
    role: "Android Developer (Proyek Kuliah)",
    tech: ["Kotlin", "Android SDK", "Firebase Auth", "Cloud Firestore", "Text-to-Speech"],
    image: "/IMG/Proyek 3.png",
    github: "https://github.com/Indra-Setya/PMOB-Slebew",
    featured: false,
    problem: "Latihan belajar bahasa mandiri sering terasa pasif tanpa umpan balik audio dan pelacakan progres sederhana.",
    solution: "Mengembangkan aplikasi Android menggunakan Kotlin, autentikasi Firebase, penyimpanan progres di Firestore, serta fitur audio Text-to-Speech.",
    impact: "Menghadirkan prototipe aplikasi pembelajaran bahasa interaktif yang terintegrasi penuh dengan layanan cloud Firebase.",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "bangkit-cert",
    title: "Bangkit Academy 2024 — Cloud Computing",
    issuer: "Google, Tokopedia, Gojek, Traveloka",
    category: "Bangkit",
    period: "09/2024 - 01/2025",
    skills: ["Google Cloud Platform", "Cloud Run", "Node.js", "Team Capstone"],
    verified: true,
  },
  {
    id: "gcp-engineer",
    title: "Menjadi Google Cloud Engineer",
    issuer: "Dicoding Indonesia (Kurikulum Google Cloud)",
    category: "Google Cloud",
    period: "11/2024 - 11/2027",
    skills: ["Compute Engine", "VPC & Networking", "Cloud Run", "IAM"],
    verified: true,
  },
  {
    id: "backend-pemula",
    title: "Belajar Membuat Aplikasi Back-End untuk Pemula",
    issuer: "Dicoding Indonesia",
    category: "Google Cloud",
    period: "11/2024 - 11/2027",
    skills: ["Node.js", "RESTful API", "HTTP Server", "Testing"],
    verified: true,
  },
  {
    id: "dasar-ai",
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    period: "10/2024 - 10/2027",
    skills: ["Machine Learning Basics", "Supervised Learning", "Model Evaluation"],
    verified: true,
  },
  {
    id: "dasar-js",
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    period: "10/2024 - 10/2027",
    skills: ["ES6+", "Asynchronous JS", "OOP", "Functional Programming"],
    verified: true,
  },
  {
    id: "dasar-web",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    period: "09/2024 - 09/2027",
    skills: ["Semantic HTML5", "Responsive CSS3", "Flexbox & Grid"],
    verified: true,
  },
  {
    id: "git-github",
    title: "Belajar Dasar Git dengan GitHub",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    period: "09/2024 - 09/2027",
    skills: ["Git Workflow", "Branching & Merging", "Pull Requests", "Code Review"],
    verified: true,
  },
  {
    id: "logika-prog",
    title: "Pengenalan ke Logika Pemrograman",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    period: "09/2024 - 09/2027",
    skills: ["Algorithmic Thinking", "Flowcharts", "Pseudocode"],
    verified: true,
  },
  {
    id: "memulai-prog",
    title: "Memulai Dasar Pemrograman",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    period: "09/2024 - 09/2027",
    skills: ["Programming Fundamentals", "Data Types", "Control Flow"],
    verified: true,
  },
];
