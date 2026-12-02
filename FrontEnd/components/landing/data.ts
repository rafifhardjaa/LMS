import {
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FileText,
  GraduationCap,
  LifeBuoy,
  MessageSquare,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export type LandingService = {
  icon: LucideIcon;
  title: string;
  description: string;
  featured?: boolean;
};

export const SERVICES: LandingService[] = [
  {
    icon: CalendarDays,
    title: "Kelas & Jadwal",
    description:
      "Atur rombel, jadwal pelajaran, dan penugasan guru tanpa bentrok.",
    featured: true,
  },
  {
    icon: BookOpen,
    title: "Materi & Tugas",
    description:
      "Bagikan materi, tugas, dan kuis; siswa mengumpulkan langsung dari portal.",
    featured: true,
  },
  {
    icon: ClipboardCheck,
    title: "Presensi & Nilai",
    description:
      "Presensi harian dan rekap nilai per mapel yang rapi dan otomatis.",
  },
  {
    icon: FileText,
    title: "Transkrip & Rapor",
    description:
      "Lihat transkrip dan rekap nilai siswa dalam satu tampilan yang jelas.",
  },
  {
    icon: MessageSquare,
    title: "Chat Realtime",
    description:
      "Komunikasi guru–siswa lewat WebSocket, cepat dan tetap dalam satu platform.",
  },
  {
    icon: Users,
    title: "Multi-role",
    description:
      "Admin, guru, dan siswa punya ruang kerja serta hak akses masing-masing.",
  },
  {
    icon: ShieldCheck,
    title: "Keamanan SSO",
    description:
      "Sesi HttpOnly, kontrol akses berbasis peran, dan validasi data di server.",
  },
  {
    icon: LifeBuoy,
    title: "Bantuan & Panduan",
    description:
      "Panduan penggunaan dan kanal bantuan untuk guru, siswa, dan admin.",
  },
];

export type LandingRole = {
  key: "admin" | "guru" | "siswa";
  accent: "mint" | "amber" | "coral";
  name: string;
  description: string;
  icon: LucideIcon;
  points: string[];
};

export const ROLES: LandingRole[] = [
  {
    key: "admin",
    accent: "mint",
    name: "Admin Sekolah",
    description: "Pusat kendali data akademik dan operasional sekolah.",
    icon: ShieldCheck,
    points: ["Master data & akun", "Jadwal & penempatan", "Pantau seluruh kelas"],
  },
  {
    key: "guru",
    accent: "amber",
    name: "Guru",
    description: "Kelola pembelajaran dan nilai siswa dengan mudah.",
    icon: BookOpen,
    points: ["Materi & tugas", "Presensi kelas", "Rekap nilai siswa"],
  },
  {
    key: "siswa",
    accent: "coral",
    name: "Siswa",
    description: "Akses jadwal, materi, tugas, dan nilai dalam satu tempat.",
    icon: GraduationCap,
    points: ["Jadwal & materi", "Kumpulkan tugas", "Lihat transkrip nilai"],
  },
];

export type LandingModule = {
  title: string;
  category: string;
  image: string;
  featured?: boolean;
};

export const MODULES: LandingModule[] = [
  {
    title: "Algoritma & Big-O",
    category: "Informatika",
    image: "/modules/algo-big-o.jpg",
    featured: true,
  },
  {
    title: "AI & Machine Learning",
    category: "Informatika",
    image: "/modules/ai-ml.jpg",
  },
  {
    title: "Kalkulus & Matriks",
    category: "Matematika",
    image: "/modules/calc-matrix.jpg",
  },
  {
    title: "English Research",
    category: "Bahasa Inggris",
    image: "/modules/english-research.jpg",
  },
  {
    title: "Termodinamika & Gelombang",
    category: "Fisika",
    image: "/modules/thermo-wave.jpg",
  },
  {
    title: "UI/UX untuk DKV",
    category: "Desain",
    image: "/modules/uiux-dkv.jpg",
  },
];

export type LandingStep = {
  number: string;
  title: string;
  description: string;
};

export const STEPS: LandingStep[] = [
  {
    number: "01",
    title: "Masuk dengan akun sekolah",
    description:
      "Gunakan akun SSO yang diberikan admin. Peran pengguna terdeteksi otomatis.",
  },
  {
    number: "02",
    title: "Pilih kelas dan mapel",
    description:
      "Jadwal, materi, dan tugas langsung tersaji sesuai kelas dan mapel Anda.",
  },
  {
    number: "03",
    title: "Belajar & pantau nilai",
    description:
      "Kumpulkan tugas, ikuti presensi, dan lihat rekap nilai kapan saja.",
  },
];

export type LandingHeroSlide = {
  id: string;
  eyebrow: string;
  titleBefore: string;
  titleHighlight: string;
  titleAfter: string;
  description: string;
  icons: { icon: LucideIcon; label: string }[];
};

export const HERO_SLIDES: LandingHeroSlide[] = [
  {
    id: "belajar",
    eyebrow: "Digital Campus",
    titleBefore: "Belajar ",
    titleHighlight: "Tanpa Batas",
    titleAfter: ", Di Mana Saja",
    description:
      "Jadwal, materi, tugas, dan nilai terhubung dalam satu portal yang aman dan mudah digunakan.",
    icons: [
      { icon: BookOpen, label: "Materi" },
      { icon: GraduationCap, label: "Belajar" },
      { icon: MessageSquare, label: "Diskusi" },
    ],
  },
  {
    id: "kelola",
    eyebrow: "Untuk Guru",
    titleBefore: "Kelola ",
    titleHighlight: "Kelas",
    titleAfter: " Lebih Cepat",
    description:
      "Buat pertemuan, unggah materi, catat presensi, dan susun tugas dari satu dasbor yang rapi.",
    icons: [
      { icon: ClipboardCheck, label: "Presensi" },
      { icon: CalendarDays, label: "Jadwal" },
      { icon: Users, label: "Kelas" },
    ],
  },
  {
    id: "nilai",
    eyebrow: "Untuk Siswa",
    titleBefore: "Nilai & ",
    titleHighlight: "Transkrip",
    titleAfter: " Transparan",
    description:
      "Pantau nilai, unduh transkrip, dan lihat perkembangan belajar kapan saja.",
    icons: [
      { icon: FileText, label: "Transkrip" },
      { icon: BarChart3, label: "Nilai" },
      { icon: ShieldCheck, label: "Aman" },
    ],
  },
];

export const MARQUEE_ITEMS = [
  "Jadwal",
  "Materi",
  "Tugas",
  "Presensi",
  "Nilai",
  "Chat",
  "Transkrip",
  "Rapor",
];

export type LandingHighlight = {
  key: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  badgeLabel: string;
  badgeValue: string;
  reverse?: boolean;
};

export const HIGHLIGHTS: LandingHighlight[] = [
  {
    key: "guru",
    eyebrow: "Untuk Guru",
    title: "Kelola kelas tanpa ribet",
    description:
      "Buat pertemuan, unggah materi, susun tugas, dan catat nilai dari satu dasbor yang rapi.",
    bullets: [
      "Materi & tugas terpusat",
      "Presensi kelas cepat",
      "Rekap nilai otomatis",
    ],
    image: "/modules/calc-matrix.jpg",
    imageAlt: "Ilustrasi modul Kalkulus dan Matriks",
    badgeLabel: "Dasbor Guru",
    badgeValue: "Materi · Tugas · Nilai",
  },
  {
    key: "siswa",
    eyebrow: "Untuk Siswa",
    title: "Belajar sesuai ritme",
    description:
      "Lihat jadwal, unduh materi, kumpulkan tugas, dan pantau nilai kapan saja.",
    bullets: [
      "Jadwal & materi jelas",
      "Kumpulkan tugas online",
      "Transkrip & nilai transparan",
    ],
    image: "/modules/algo-big-o.jpg",
    imageAlt: "Ilustrasi modul Algoritma dan Big-O",
    badgeLabel: "Dasbor Siswa",
    badgeValue: "Jadwal · Tugas · Transkrip",
    reverse: true,
  },
];

export type LandingFaq = {
  question: string;
  answer: string;
};

export const FAQ: LandingFaq[] = [
  {
    question: "Apa itu SiManis?",
    answer:
      "SiManis adalah portal Learning Management System SMK Mataram untuk mengakses jadwal, materi, tugas, presensi, nilai, dan komunikasi guru–siswa.",
  },
  {
    question: "Bagaimana cara masuk?",
    answer:
      "Gunakan email terdaftar atau nomor induk (NIS untuk siswa, NIP untuk guru) beserta password dari sekolah. Klik tombol Masuk untuk membuka halaman login.",
  },
  {
    question: "Lupa password?",
    answer:
      "Klik “Lupa Password?” di halaman login. Tautan reset akan dikirim ke email terdaftar. Jika belum menerima, hubungi operator sekolah.",
  },
  {
    question: "Akun belum aktif atau tidak bisa login?",
    answer:
      "Pastikan akun sudah diaktivasi oleh admin. Jika masih bermasalah, hubungi wali kelas atau operator sekolah.",
  },
  {
    question: "Siapa yang bisa saya hubungi?",
    answer:
      "Hubungi helpdesk/operator sekolah melalui email halo@smkmataram.sch.id atau kontak yang tertera di footer.",
  },
];

export const PRIMARY_CTA =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[#f0a92e] px-5 py-3 text-sm font-bold text-[#1a1204] shadow-lg shadow-[#f5b74e]/30 transition hover:bg-[#ffca64] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0a92e] focus-visible:ring-offset-2";

export const SECONDARY_CTA =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[#0d9488]/30 bg-white px-5 py-3 text-sm font-bold text-[#0f766e] transition hover:border-[#0d9488] hover:bg-[#ecfdf9]";

export const NAV_CTA =
  "inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f0a92e] px-3.5 py-2 text-xs font-bold text-[#1a1204] shadow-md shadow-[#f5b74e]/30 transition hover:bg-[#ffca64]";

export const HERO_PRIMARY_CTA =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[#f5b74e] px-5 py-3 text-sm font-bold text-[#1a1204] shadow-lg shadow-amber-950/30 transition hover:bg-[#ffca64] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b74e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071f1c]";

export const HERO_SECONDARY_CTA =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/10";
