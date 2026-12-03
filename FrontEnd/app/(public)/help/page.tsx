import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  KeyRound,
  LifeBuoy,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { FAQ } from "@/components/landing/data";
import { PublicPage } from "@/components/landing/public-page";

export const metadata: Metadata = {
  title: "Pusat Bantuan",
  description:
    "Panduan masuk, aktivasi akun, lupa password, dan bantuan penggunaan SiManis LMS SMK Mataram.",
};

const H2 = "flex items-center gap-2 text-lg font-extrabold text-[#0b2b27]";
const P = "mt-2 text-sm leading-relaxed text-[#536360]";

const SSO_STEPS = [
  "Buka halaman login SiManis.",
  "Masukkan email terdaftar atau nomor induk (NIS untuk siswa, NIP untuk guru).",
  "Masukkan password yang diberikan sekolah.",
  "Setelah masuk, sistem otomatis mengarahkan ke dashboard sesuai peran.",
];

const ROLE_GUIDES = [
  { name: "Admin", desc: "Master data, akun, jadwal, dan penempatan." },
  { name: "Guru", desc: "Materi, tugas, presensi, dan nilai." },
  { name: "Siswa", desc: "Jadwal, materi, tugas, presensi, dan transkrip." },
];

export default function HelpPage() {
  return (
    <PublicPage
      title="Panduan penggunaan SiManis"
      description="Langkah masuk, aktivasi akun, lupa password, dan bantuan untuk guru, siswa, serta admin."
    >
      <section id="panduan-sso" className="scroll-mt-24">
        <h2 className={H2}>
          <ShieldCheck className="size-5 text-[#0d9488]" />
          Panduan SSO
        </h2>
        <ol className="mt-4 space-y-3">
          {SSO_STEPS.map((step, index) => (
            <li
              key={step}
              className="flex items-start gap-3 text-sm leading-relaxed text-[#536360]"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ecfdf9] text-[11px] font-bold text-[#0f766e]">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs leading-relaxed text-[#536360]">
          Belum punya password? Akun dibuat oleh admin sekolah; hubungi operator
          atau wali kelas.
        </p>
      </section>

      <section className="mt-10">
        <h2 className={H2}>
          <KeyRound className="size-5 text-[#0d9488]" />
          Aktivasi & lupa password
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#d7ece6] bg-white p-5">
            <p className="text-sm font-bold text-[#0b2b27]">Aktivasi akun</p>
            <p className={P}>
              Buka tautan aktivasi dari email sekolah, lalu buat password baru.
              Token aktivasi berlaku 24 jam.
            </p>
          </div>
          <div className="rounded-2xl border border-[#d7ece6] bg-white p-5">
            <p className="text-sm font-bold text-[#0b2b27]">Lupa password</p>
            <p className={P}>
              Gunakan halaman lupa password untuk menerima tautan reset ke email
              terdaftar.
            </p>
            <Link
              href="/auth/forgot-password"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0f766e] transition hover:text-[#0d9488]"
            >
              Reset password
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className={H2}>
          <UserCheck className="size-5 text-[#0d9488]" />
          Peran pengguna
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {ROLE_GUIDES.map((role) => (
            <div
              key={role.name}
              className="rounded-2xl border border-[#d7ece6] bg-white p-5"
            >
              <p className="text-sm font-bold text-[#0b2b27]">{role.name}</p>
              <p className={P}>{role.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className={H2}>
          <LifeBuoy className="size-5 text-[#0d9488]" />
          Pertanyaan umum
        </h2>
        <div className="mt-4 space-y-3">
          {FAQ.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-[#d7ece6] bg-white p-4 open:border-[#0d9488]/40 open:bg-[#f0fdfa]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0b2b27] [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown className="size-4 shrink-0 text-[#94a3b8]" />
              </summary>
              <p className="mt-3 text-xs leading-relaxed text-[#536360]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="rounded-2xl border border-[#0d9488]/20 bg-[#ecfdf9] p-6">
          <p className="text-sm font-bold text-[#0b2b27]">
            Masih butuh bantuan?
          </p>
          <p className={P}>
            Hubungi operator sekolah melalui email halo@smkmataram.sch.id atau
            telepon (024) 000-0000.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="mailto:halo@smkmataram.sch.id"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0d9488] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0f766e]"
            >
              Email helpdesk
            </a>
            <Link
              href="/#faq"
              className="inline-flex items-center gap-2 rounded-xl border border-[#0d9488]/30 bg-white px-4 py-2.5 text-xs font-bold text-[#0f766e] transition hover:border-[#0d9488] hover:bg-[#ecfdf9]"
            >
              Lihat FAQ di beranda
            </Link>
          </div>
        </div>
      </section>
    </PublicPage>
  );
}
