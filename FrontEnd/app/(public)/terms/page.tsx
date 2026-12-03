import type { Metadata } from "next";
import { PublicPage } from "@/components/landing/public-page";
import { LegalSection } from "@/components/landing/legal-section";

export const metadata: Metadata = {
  title: "Ketentuan Layanan",
  description:
    "Ketentuan layanan SiManis LMS SMK Mataram: akun, penggunaan yang diizinkan, konten, dan tanggung jawab.",
};

export default function TermsPage() {
  return (
    <PublicPage
      title="Ketentuan Layanan"
      description="Aturan penggunaan SiManis LMS SMK Mataram bagi admin, guru, dan siswa."
    >
      <p className="text-xs font-semibold text-[#0f766e]">
        Terakhir diperbarui: Desember 2026
      </p>

      <div className="mt-6">
        <LegalSection title="1. Penerimaan Ketentuan">
          <p>
            Dengan mengakses atau menggunakan SiManis, Anda menyetujui ketentuan
            ini. Jika tidak setuju, mohon tidak menggunakan layanan.
          </p>
        </LegalSection>

        <LegalSection title="2. Akun & Keamanan">
          <ul className="list-disc space-y-1 pl-5">
            <li>Akun dibuat oleh admin sekolah sesuai data resmi.</li>
            <li>Jaga kerahasiaan password; jangan berbagi akun.</li>
            <li>Laporkan segera jika ada akses yang tidak sah.</li>
          </ul>
        </LegalSection>

        <LegalSection title="3. Penggunaan yang Diizinkan">
          <p>
            Layanan hanya digunakan untuk kegiatan pembelajaran dan administrasi
            sekolah. Dilarang menyalahgunakan layanan, mengakses data tanpa hak,
            atau mengganggu keamanan sistem.
          </p>
        </LegalSection>

        <LegalSection title="4. Konten Pengguna">
          <p>
            Pengguna bertanggung jawab atas materi, tugas, atau pesan yang
            diunggah. Konten tidak boleh melanggar hukum, hak cipta, atau
            mengandung materi yang tidak pantas.
          </p>
        </LegalSection>

        <LegalSection title="5. Hak Kekayaan Intelektual">
          <p>
            Seluruh materi dan identitas SiManis serta SMK Mataram dilindungi
            hak kekayaan intelektual. Penggunaan di luar keperluan sekolah
            memerlukan izin.
          </p>
        </LegalSection>

        <LegalSection title="6. Pembatasan Tanggung Jawab">
          <p>
            Sekolah berupaya menjaga ketersediaan dan keamanan layanan, namun
            tidak menjamin bebas gangguan sepenuhnya. Penggunaan layanan
            sepenuhnya menjadi tanggung jawab pengguna sesuai kebijakan sekolah.
          </p>
        </LegalSection>

        <LegalSection title="7. Perubahan Ketentuan">
          <p>
            Ketentuan dapat diperbarui sewaktu-waktu. Perubahan akan diumumkan
            melalui platform atau kanal resmi sekolah.
          </p>
        </LegalSection>

        <LegalSection title="8. Kontak">
          <p>
            Pertanyaan tentang ketentuan ini dapat disampaikan ke SMK Mataram
            melalui email halo@smkmataram.sch.id atau telepon (024) 000-0000.
          </p>
        </LegalSection>
      </div>
    </PublicPage>
  );
}
