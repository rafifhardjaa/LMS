"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgeCheck,
  BookOpen,
  ClipboardCheck,
  LayoutDashboard,
  MessageCircle,
} from "lucide-react";

const tabs = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/student/dashboard" },
  { label: "Modul", icon: BookOpen, href: "/student/module-course" },
  { label: "Presensi", icon: ClipboardCheck, href: "/student/presensi" },
  { label: "Transkrip", icon: BadgeCheck, href: "/student/transcripts" },
  { label: "Chat", icon: MessageCircle, href: "/student/chat" },
];

export function StudentBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi siswa"
      className="pb-safe fixed inset-x-0 bottom-0 z-50 border-t border-[#cee8e1] bg-white lg:hidden"
    >
      <div className="flex h-[68px] items-stretch px-2">
        {tabs.map(({ label, icon: Icon, href }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`mx-0.5 my-2 flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl transition-colors ${
                active
                  ? "bg-[#d4eee7] font-bold text-[#0d5c52]"
                  : "font-semibold text-[#536360]"
              }`}
            >
              <Icon className="size-5" />
              <span className="text-[10px] leading-none">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
