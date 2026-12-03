import { AuthHero, AuthPage } from "@/components/auth/auth-shell";
import { ChangePasswordForm } from "./change-password-form";

export default function ChangePasswordPage() {
  return (
    <AuthPage
      hero={
        <AuthHero
          badge="KEAMANAN AKUN"
          title={
            <>
              Amankan Akun
              <span className="block text-[#f5b74e]">SiManis</span>
            </>
          }
          description="Ganti kata sandi awal Anda sebelum melanjutkan. Sesi lama akan diakhiri setelah kata sandi baru tersimpan."
        />
      }
    >
      <ChangePasswordForm />
    </AuthPage>
  );
}
