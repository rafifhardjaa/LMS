"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { StaggerChildren, StaggerItem } from "@/components/ui/animations";
import { TextField } from "@/components/auth/auth-field";
import { PasswordField } from "@/components/auth/password-field";
import { api } from "@/lib/api/client";
import { useAuthStore } from "@/lib/store/auth-store";

function homeSegment(role: string) {
  if (role === "admin") return "admin";
  if (role === "teacher" || role === "guru") return "teacher";
  return "student";
}

export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      toast.error("Semua kolom harus diisi");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await api.auth.login({
        identifier: username,
        password,
      });

      if (error) {
        toast.error(error.error || error.message || "Login gagal");
        setLoading(false);
        return;
      }

      if (!data?.data) {
        toast.error("Data pengguna tidak diterima dari server");
        setLoading(false);
        return;
      }

      const user = data.data;
      useAuthStore.getState().setUser(user);

      if (data.must_change_password || user.must_change_password) {
        toast.info("Ganti password awal sebelum melanjutkan.");
        router.push("/auth/change-password");
        return;
      }

      toast.success("Login berhasil — menyambungkan ke portal…");

      const role = user.role;
      let target =
        role === "admin"
          ? "/admin/dashboard"
          : role === "teacher" || role === "guru"
            ? "/teacher/dashboard"
            : "/student/dashboard";

      const redirect = new URLSearchParams(window.location.search).get("redirect");
      if (redirect && redirect.startsWith("/") && redirect.startsWith(`/${homeSegment(role)}`)) {
        target = redirect;
      }

      router.push(target);
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message || "Kesalahan jaringan");
      } else {
        toast.error("Kesalahan jaringan");
      }
      setLoading(false);
    }
  }

  return (
    <StaggerChildren staggerDelay={0.07} delayChildren={0}>
      <StaggerItem>
        <div className="flex items-start justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 sm:text-2xl">
              Single Sign On
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
              Login menggunakan akun yang sudah terdaftar.
            </p>
          </div>
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#99f6e4] bg-[#ecfdf9] text-[#0f766e]">
            <Lock className="size-4" />
          </div>
        </div>
      </StaggerItem>

      <StaggerItem>
        <div className="relative my-6 flex items-center justify-center">
          <div className="w-full border-t border-slate-200" />
        </div>
      </StaggerItem>

      <StaggerItem>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <TextField
            id="username"
            label="Username / NIS / Email"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Masukkan username, NIS, atau email"
            autoComplete="username"
            inputClassName="text-sm"
          />

          <PasswordField
            id="password"
            label="Password"
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
            placeholder="Masukkan kata sandi"
            inputClassName="text-sm"
            action={
              <Link
                href="/auth/forgot-password"
                className="text-xs font-bold text-[#0f766e] transition hover:text-[#0d9488] hover:underline"
              >
                Lupa Password?
              </Link>
            }
          />

          <motion.button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#f5b74e] px-4 py-3 text-sm font-bold text-[#1a1204] shadow-lg shadow-amber-950/20 transition hover:bg-[#ffca64] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d9488] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99]"
            whileHover={{ scale: loading ? 1 : 1.015 }}
            whileTap={{ scale: loading ? 1 : 0.985 }}
          >
            <span>{loading ? "Memverifikasi…" : "MASUK"}</span>
            <ArrowRight className="size-3.5" />
          </motion.button>
        </form>
      </StaggerItem>

      <StaggerItem>
        <div className="mt-5 space-y-4">
          <p className="text-center text-xs text-slate-600">
            Butuh bantuan verifikasi akun?{" "}
            <Link
              href="/help"
              className="font-bold text-[#0f766e] hover:text-[#0d9488] hover:underline"
            >
              Hubungi Admin Dapodik
            </Link>
          </p>
          <div className="flex items-center justify-center gap-4 text-[11px] font-medium text-slate-500">
            <Link href="/help#panduan-sso" className="transition hover:text-slate-700">
              Panduan SSO
            </Link>
            <span className="text-slate-300">•</span>
            <Link href="/privacy" className="transition hover:text-slate-700">
              Kebijakan Privasi
            </Link>
            <span className="text-slate-300">•</span>
            <Link href="/help" className="transition hover:text-slate-700">
              Pusat Bantuan IT
            </Link>
          </div>
        </div>
      </StaggerItem>
    </StaggerChildren>
  );
}
