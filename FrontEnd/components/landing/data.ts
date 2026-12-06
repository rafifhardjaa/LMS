import {
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  MessageSquare,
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
    title: "Kelas Lebih Teratur",
    description:
      "Jadwal, kelas, dan penugasan guru tersusun rapi dalam satu tempat.",
    featured: true,
  },
  {
    icon: BookOpen,
    title: "Belajar Lebih Terarah",
    description:
      "Materi, tugas, dan kuis tersaji jelas; siswa tahu langkah berikutnya.",
    featured: true,
  },
  {
    icon: ClipboardCheck,
    title: "Pantau Tanpa Repot",
    description:
      "Presensi dan nilai tercatat rapi, mudah dilihat kapan saja.",
  },
  {
    icon: BarChart3,
    title: "Perkembangan Jelas",
    description:
      "Lihat hasil belajar dan perkembangan siswa dalam satu tampilan.",
  },
  {
    icon: MessageSquare,
    title: "Komunikasi Lancar",
    description:
      "Tetap terhubung dengan guru dan teman kelas tanpa pindah aplikasi.",
  },
  {
    icon: Users,
    title: "Satu Akun, Aman",
    description:
      "Cukup masuk sekali. Semua kebutuhan belajar dan mengajar sudah siap di satu tempat.",
  },
];

export type LandingReason = {
  accent: "mint" | "amber" | "coral";
  title: string;
  description: string;
  icon: LucideIcon;
};

export const REASONS: LandingReason[] = [
  {
    accent: "mint",
    title: "Informasi lebih rapi",
    description:
      "Jadwal, materi, tugas, dan nilai tersusun dalam satu tempat.",
    icon: ClipboardCheck,
  },
  {
    accent: "amber",
    title: "Mudah diikuti",
    description:
      "Alur belajar jelas, sehingga siapa pun cepat memahami cara memakainya.",
    icon: BookOpen,
  },
  {
    accent: "coral",
    title: "Tetap terhubung",
    description:
      "Komunikasi sekolah tetap dekat, tanpa berpindah aplikasi.",
    icon: MessageSquare,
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
      "Gunakan akun yang diberikan sekolah, tanpa pendaftaran baru.",
  },
  {
    number: "02",
    title: "Mulai dari materi",
    description:
      "Materi dan tugas untuk kelas Anda sudah tersedia—tanpa perlu memilih kelas atau mapel.",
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
};

export const HERO_SLIDES: LandingHeroSlide[] = [
  {
    id: "belajar",
    eyebrow: "Sekolah Digital",
    titleBefore: "Belajar ",
    titleHighlight: "Tanpa Batas",
    titleAfter: ", Di Mana Saja",
    description:
      "Jadwal, materi, tugas, dan nilai terhubung dalam satu tempat yang aman dan mudah digunakan.",
  },
  {
    id: "kelola",
    eyebrow: "Kelola Kelas",
    titleBefore: "Kelola ",
    titleHighlight: "Kelas",
    titleAfter: " Lebih Cepat",
    description:
      "Buat pertemuan, unggah materi, catat presensi, dan susun tugas dari satu tempat yang rapi.",
  },
  {
    id: "nilai",
    eyebrow: "Pantau Nilai",
    titleBefore: "Nilai & ",
    titleHighlight: "Transkrip",
    titleAfter: " Transparan",
    description:
      "Pantau nilai, unduh transkrip, dan lihat perkembangan belajar kapan saja.",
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

export type LandingFaq = {
  question: string;
  answer: string;
};

export const FAQ: LandingFaq[] = [
  {
    question: "Apa itu SiManis?",
    answer:
      "SiManis adalah ruang belajar digital SMK Mataram untuk mendukung kegiatan belajar mengajar sehari-hari.",
  },
  {
    question: "Siapa yang bisa menggunakan SiManis?",
    answer:
      "SiManis digunakan oleh warga sekolah. Akun diberikan oleh sekolah; jika belum memiliki akun, hubungi operator sekolah.",
  },
  {
    question: "Apa saja yang bisa diakses?",
    answer:
      "Jadwal, materi, tugas, presensi, nilai, transkrip, dan komunikasi sekolah dalam satu tempat.",
  },
  {
    question: "Bagaimana jika butuh bantuan?",
    answer:
      "Buka Pusat Bantuan atau hubungi operator sekolah. Tim helpdesk siap membantu kendala akun dan penggunaan.",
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
