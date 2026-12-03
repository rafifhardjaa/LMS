import type { Metadata } from "next";
import { PublicPage } from "@/components/landing/public-page";
import { LegalSection } from "@/components/landing/legal-section";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi SiManis LMS SMK Mataram: data yang dikumpulkan, penggunaannya, dan perlindungannya.",
};

export default function PrivacyPage() {
  return (
    <PublicPage
      title="Kebijakan Privasi"
      description="Bagaimana SiManis mengumpulkan, menggunakan, dan melindungi data pengguna."
    >
      <p className="text-xs font-semibold text-[#0f766e]">
        Terakhir diperbarui: Desember 2026
      </p>

      <div className="mt-6">
        <LegalSection title="1. Pendahuluan">
          <p>
            SiManis adalah platform Learning Management System milik SMK
            Mataram. Kebijakan ini menjelaskan bagaimana data pengguna
            dikumpulkan, digunakan, disimpan, dan dilindungi saat menggunakan
            layanan.
          </p>
        </LegalSection>

        <LegalSection title="2. Data yang Dikumpulkan">
          <ul className="list-disc space-y-1 pl-5">
            <li>Identitas: nama, email, nomor induk (NIS/NIP/NISN), dan kelas.</li>
            <li>Data akademik: kelas, mata pelajaran, tugas, presensi, dan nilai.</li>
            <li>Aktivitas: interaksi dengan materi, tugas, dan fitur chat.</li>
            <li>Teknis: informasi perangkat, browser, dan log akses.</li>
          </ul>
        </LegalSection>

        <LegalSection title="3. Penggunaan Data">
          <p>
            Data digunakan untuk menjalankan layanan pembelajaran, menampilkan
            jadwal dan nilai, memproses presensi dan tugas, serta meningkatkan
            keamanan dan kualitas layanan. Data tidak digunakan untuk iklan.
          </p>
        </LegalSection>

        <LegalSection title="4. Penyimpanan & Keamanan">
          <p>
            Data disimpan pada infrastruktur yang dikelola sekolah dengan
            kontrol akses berbasis peran, sesi HttpOnly, dan koneksi
            terenkripsi (HTTPS). Akses dibatasi kepada pihak yang berwenang.
          </p>
        </LegalSection>

        <LegalSection title="5. Berbagi Data">
          <p>
            Data hanya dibagikan kepada pihak internal sekolah yang membutuhkan
            untuk keperluan akademik, atau jika diwajibkan oleh hukum yang
            berlaku. Kami tidak menjual data pengguna.
          </p>
        </LegalSection>

        <LegalSection title="6. Hak Pengguna">
          <ul className="list-disc space-y-1 pl-5">
            <li>Meminta informasi tentang data yang disimpan.</li>
            <li>Meminta perbaikan data yang tidak akurat.</li>
            <li>Menghubungi sekolah untuk pertanyaan privasi.</li>
          </ul>
        </LegalSection>

        <LegalSection title="7. Perubahan Kebijakan">
          <p>
            Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan penting akan
            diumumkan melalui platform atau kanal resmi sekolah.
          </p>
        </LegalSection>

        <LegalSection title="8. Kontak">
          <p>
            Pertanyaan tentang privasi dapat disampaikan ke SMK Mataram melalui
            email halo@smkmataram.sch.id atau telepon (024) 000-0000.
          </p>
        </LegalSection>
      </div>
    </PublicPage>
  );
}
