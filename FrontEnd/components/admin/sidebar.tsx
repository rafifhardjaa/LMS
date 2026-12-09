"use client";

import {
  BookOpen,
  CalendarCheck,
  CalendarDays,
  GraduationCap,
  LayoutGrid,
  LogOut,
  School,
  User,
  Users,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useLogout } from "@/hooks/use-logout";
import { useAuthStore } from "@/lib/store/auth-store";

const mainMenu = [
  { label: "Dashboard", icon: LayoutGrid, href: "/admin/dashboard" },
  { label: "Teachers (Guru)", icon: User, href: "/admin/teachers" },
  { label: "Students (Siswa)", icon: Users, href: "/admin/students" },
  { label: "Wali Kelas", icon: GraduationCap, href: "/admin/wali-kelas" },
  { label: "Course (Mapel)", icon: BookOpen, href: "/admin/course" },
  { label: "Jadwal Pelajaran", icon: CalendarDays, href: "/admin/schedule" },
  {
    label: "Periode Akademik",
    icon: CalendarCheck,
    href: "/admin/academic-periods",
  },
];

function roleLabel(role: string | undefined): string {
  switch (role) {
    case "admin":
      return "Administrator";
    case "guru":
    case "teacher":
      return "Guru";
    case "siswa":
    case "student":
      return "Siswa";
    default:
      return "Pengguna";
  }
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Sidebar({ mobileDrawer = false }: { mobileDrawer?: boolean }) {
  const pathname = usePathname();
  const handleLogout = useLogout();
  const user = useAuthStore((state) => state.user);
  const fullName = user?.full_name?.trim() || "Pengguna";
  const avatarUrl = user?.avatar_url ?? null;
  return (
    <aside
      className={`fixed left-0 top-0 z-[70] h-screen flex-col justify-between bg-white shadow-[0_1px_12px_rgba(0,0,0,0.03)] ${
        mobileDrawer ? "flex w-72 lg:hidden" : "hidden w-64 lg:flex"
      }`}
    >
      <div className="flex flex-col flex-1 overflow-y-auto px-4 pt-5 gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {/* Brand */}
        <div className="flex items-center gap-3 px-2 mb-2">
          <div className="w-10 h-10 rounded-xl bg-[#6c5dd3] flex items-center justify-center shadow-[0_6px_14px_-2px_rgba(108,93,211,0.4)]">
            <School className="text-white size-[22px]" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-[19px] text-[#181c20] tracking-tight font-bold">
                SiManis
              </span>
            </div>
            <span className="text-[10px] text-[#787584] font-semibold tracking-wider uppercase">
              Admin Console
            </span>
          </div>
        </div>

        {/* Menu */}
        <div className="flex flex-col gap-1">
          <div className="px-2.5 py-1">
            <span className="text-[11px] text-[#787584] uppercase tracking-wider font-semibold">
              Menu
            </span>
          </div>
          <nav className="space-y-1">
            {mainMenu.map(({ label, icon: Icon, href }) => {
              const active = pathname === href;
              return (
              <a
                key={label}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                  active
                    ? "bg-[#6c5dd3] text-white font-semibold shadow-[0_4px_12px_-2px_rgba(108,93,211,0.35)]"
                    : "text-[#4e566c] hover:bg-[#eceef3] hover:text-[#181c20]"
                }`}
              >
                <Icon className="size-5" />
                <span className="text-sm font-semibold">{label}</span>
              </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* User profile */}
      <div className="p-4 border-t border-[#eceef3] flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={fullName}
              width={36}
              height={36}
              unoptimized
              className="rounded-full object-cover shrink-0"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-[#e5deff] flex items-center justify-center shrink-0 font-bold text-[#180065] text-xs">
              {initials(fullName)}
            </div>
          )}
          <div className="flex flex-col truncate">
            <span className="text-sm text-[#181c20] font-bold truncate">{fullName}</span>
            <span className="text-xs text-[#787584] truncate">{roleLabel(user?.role)}</span>
          </div>
        </div>
        <button
          type="button"
          title="Logout"
          onClick={handleLogout}
          className="p-1 rounded-lg hover:bg-[#f4f2ff] transition-colors"
        >
          <LogOut className="size-[18px] text-[#787584] hover:text-[#93000a]" />
        </button>
      </div>
    </aside>
  );
}
