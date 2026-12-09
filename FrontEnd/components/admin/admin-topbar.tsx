"use client";

import { Menu, School } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth-store";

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

export function AdminTopbar({
  onMenuClick,
}: {
  onMenuClick?: () => void;
}) {
  const user = useAuthStore((state) => state.user);
  const fullName = user?.full_name?.trim() || "Admin";
  const avatarUrl = user?.avatar_url ?? null;
  const role = roleLabel(user?.role);

  return (
    <header className="fixed left-0 right-0 top-0 z-40 h-16 border-b border-[#eef0f5] bg-white/90 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl lg:left-64">
      <div className="flex h-16 items-center justify-start gap-3 px-4 sm:gap-4 sm:px-6 lg:justify-between">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Buka menu navigasi"
            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-[#1e293b] transition hover:bg-[#f4f2ff] lg:hidden"
          >
            <Menu className="size-5" />
          </button>
          <div className="flex min-w-0 items-center gap-2.5 lg:hidden">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#6c5dd3] text-white shadow-[0_4px_14px_rgba(108,93,211,0.35)]">
              <School className="size-[18px]" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-[13px] font-semibold leading-tight text-[#1e293b]">
                SiManis
              </span>
              <span className="truncate text-[8px] font-bold uppercase tracking-[0.08em] text-[#94A3B8]">
                Admin Console
              </span>
            </span>
          </div>
          <p className="hidden min-w-0 truncate text-sm font-semibold text-[#1e293b] lg:block">
            LMS - Admin Workspace
          </p>
        </div>

        <div className="flex min-w-0 items-center gap-3">
          <div className="flex max-w-[120px] min-w-0 flex-col text-right lg:max-w-none">
            <span className="truncate text-xs font-semibold text-[#1e293b]">{fullName}</span>
            <span className="truncate text-[11px] text-[#64748b]">{role}</span>
          </div>

          {avatarUrl ? (
            <span
              role="img"
              aria-label={`Avatar ${fullName}`}
              title={fullName}
              className="size-9 shrink-0 rounded-full bg-cover bg-center ring-2 ring-white"
              style={{ backgroundImage: `url(${avatarUrl})` }}
            />
          ) : (
            <span
              title={fullName}
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#e5deff] text-[11px] font-bold text-[#4331a8] ring-2 ring-white"
            >
              {initials(fullName)}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
