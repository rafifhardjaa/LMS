"use client";

import { motion } from "framer-motion";
import { GraduationCap, LogOut, User } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth-store";
import { useLogout } from "@/hooks/use-logout";

export function MuridTopbar() {
  const user = useAuthStore((state) => state.user);
  const firstName = user?.full_name?.split(" ")[0] ?? "Siswa";
  const handleLogout = useLogout();

  return (
    <header className="fixed left-0 top-0 right-0 z-40 h-20 bg-white/90 backdrop-blur-xl border-b border-[#cee8e1]/60 shadow-[0_1px_8px_rgba(7,31,28,0.03)] lg:left-64">
      <div className="h-20 w-full px-4 sm:px-6 flex items-center justify-start gap-3 min-[400px]:justify-between sm:gap-6">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#0d5c52] text-white shadow-[0_4px_14px_rgba(13,92,82,0.3)] lg:hidden">
          <GraduationCap className="size-[18px]" />
        </div>
        <div className="flex min-w-0 max-w-[52%] min-[400px]:max-w-none min-[400px]:flex-1 flex-col lg:max-w-none lg:flex-1">
          <p className="truncate text-[15px] sm:text-[18px] font-semibold text-[#071f1c] leading-tight tracking-tight">
            Selamat datang kembali, {firstName}!
          </p>
          <p className="text-[11px] sm:text-[12px] leading-[18px] text-[#536360] truncate">
            Pantau progres belajar dan jadwal Anda di satu tempat.
          </p>
        </div>

        <motion.div
          title={user?.full_name ?? "Profil siswa"}
          className="flex min-w-0 shrink-0 items-center gap-3"
        >
          <div className="size-9 shrink-0 rounded-full bg-[#0d5c52] flex items-center justify-center shadow-sm">
            <User className="size-[14px] text-white" />
          </div>
          <div className="hidden min-w-0 flex-col sm:flex">
            <span className="max-w-[180px] truncate text-[12px] font-semibold text-[#071f1c]">
              {user?.full_name ?? "Siswa"}
            </span>
            <span className="max-w-[180px] truncate text-[10px] text-[#536360]">
              NISN {user?.nomor_induk ?? "-"}
            </span>
          </div>
</motion.div>
        <button
          type="button"
          onClick={handleLogout}
          title="Keluar"
          aria-label="Keluar"
          className="flex size-9 shrink-0 items-center justify-center rounded-full text-[#536360] transition hover:bg-[#e2f2ee] hover:text-[#ba1a1a]"
        >
          <LogOut className="size-[18px]" />
        </button>
      </div>
    </header>
  );
}
