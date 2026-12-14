"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarCheck,
  CalendarDays,
  Ellipsis,
  GraduationCap,
  LayoutGrid,
  LogOut,
  User,
  Users,
} from "lucide-react";
import { useLogout } from "@/hooks/use-logout";

const tabs = [
  { label: "Dashboard", icon: LayoutGrid, href: "/admin/dashboard" },
  { label: "Siswa", icon: Users, href: "/admin/students" },
  { label: "Guru", icon: User, href: "/admin/teachers" },
  { label: "Jadwal", icon: CalendarDays, href: "/admin/schedule" },
];

const moreItems = [
  {
    label: "Wali Kelas",
    icon: GraduationCap,
    href: "/admin/wali-kelas",
  },
  { label: "Course (Mapel)", icon: BookOpen, href: "/admin/course" },
  {
    label: "Periode Akademik",
    icon: CalendarCheck,
    href: "/admin/academic-periods",
  },
];

export function AdminBottomNav() {
  const pathname = usePathname();
  const handleLogout = useLogout();
  const [moreOpen, setMoreOpen] = useState(false);

  const moreActive = moreItems.some((item) => pathname.startsWith(item.href));

  const tabClass = (active: boolean) =>
    `mx-0.5 my-2 flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl transition-colors ${
      active
        ? "bg-[#f4f2ff] font-bold text-[#6c5dd3]"
        : "font-semibold text-[#64748B]"
    }`;

  return (
    <>
      <nav
        aria-label="Navigasi admin"
        className="pb-safe fixed inset-x-0 bottom-0 z-50 border-t border-[#eceef3] bg-white lg:hidden"
      >
        <div className="flex h-[68px] items-stretch px-2">
          {tabs.map(({ label, icon: Icon, href }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={tabClass(active)}
              >
                <Icon className="size-5" />
                <span className="text-[10px] leading-none">{label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-expanded={moreOpen}
            aria-haspopup="dialog"
            className={tabClass(moreActive)}
          >
            <Ellipsis className="size-5" />
            <span className="text-[10px] leading-none">Lainnya</span>
          </button>
        </div>
      </nav>

      {moreOpen ? (
        <div
          role="dialog"
          aria-label="Menu lainnya"
          className="fixed inset-0 z-[60] flex items-end lg:hidden"
        >
          <button
            type="button"
            aria-label="Tutup menu lainnya"
            onClick={() => setMoreOpen(false)}
            className="absolute inset-0 bg-[#0d1c2e]/40"
          />
          <div className="pb-safe relative w-full rounded-t-3xl bg-white px-5 pb-5 pt-3 shadow-[0_-8px_32px_rgba(13,28,46,0.18)]">
            <div className="mx-auto h-1 w-10 rounded-full bg-[#eceef3]" />
            <h2 className="mt-3 text-[15px] font-bold text-[#181c20]">
              Lainnya
            </h2>
            <div className="mt-2 flex flex-col">
              {moreItems.map(({ label, icon: Icon, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMoreOpen(false)}
                  className="flex h-12 items-center gap-3 rounded-xl px-2 text-[14px] font-semibold text-[#181c20] transition-colors hover:bg-[#f8f9fc]"
                >
                  <Icon className="size-5 text-[#6c5dd3]" />
                  {label}
                </Link>
              ))}
              <button
                type="button"
                onClick={handleLogout}
                className="flex h-12 items-center gap-3 rounded-xl border-t border-[#f1f5f9] px-2 text-left text-[14px] font-semibold text-[#EF4444] transition-colors hover:bg-[#FFEBEB]"
              >
                <LogOut className="size-5" />
                Logout
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
