"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, GraduationCap, Menu, X } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth-store";
import { NAV_CTA } from "./data";

const NAV_LINKS = [
  { href: "#layanan", label: "Layanan" },
  { href: "#peran", label: "Peran" },
  { href: "#modul", label: "Modul" },
  { href: "#cara-kerja", label: "Cara Kerja" },
  { href: "#faq", label: "FAQ" },
];

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );
}

const scrollSubscribe = (callback: () => void) => {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
};

const getScrolledSnapshot = () => window.scrollY > 16;
const getServerScrolledSnapshot = () => false;

function useScrolled() {
  return useSyncExternalStore(
    scrollSubscribe,
    getScrolledSnapshot,
    getServerScrolledSnapshot
  );
}

function dashboardPath(role: string | undefined) {
  if (role === "admin") return "/admin/dashboard";
  if (role === "guru" || role === "teacher") return "/teacher/dashboard";
  return "/student/dashboard";
}

const TOP_CTA =
  "inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f5b74e] px-3.5 py-2 text-xs font-bold text-[#1a1204] shadow-md shadow-amber-950/30 transition hover:bg-[#ffca64]";

const TOP_AUTH_CTA =
  "inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#5eead4] px-3.5 py-2 text-xs font-bold text-[#062b26] shadow-md shadow-emerald-950/20 transition hover:bg-[#7ff0dd]";

export function LandingNav() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  const scrolled = useScrolled();

  const authed = hydrated && isAuthenticated && Boolean(user);
  const displayName = user?.name || user?.full_name || "";
  const firstName = displayName.split(" ")[0];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-slate-200/70 bg-white/90 text-slate-900 shadow-sm backdrop-blur"
          : "border-transparent bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 lg:px-12">
        <Link href="/" className="flex items-center gap-2.5">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-md transition ${
              scrolled
                ? "bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white shadow-indigo-200"
                : "bg-white/10 text-[#f5b74e] shadow-black/20 ring-1 ring-white/20"
            }`}
          >
            <GraduationCap className="size-5" />
          </span>
          <span
            className={`text-sm font-extrabold tracking-tight ${
              scrolled ? "text-slate-900" : "text-white"
            }`}
          >
            SiManis
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition ${
                scrolled
                  ? "text-slate-600 hover:text-indigo-600"
                  : "text-white/75 hover:text-[#f5b74e]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {authed ? (
            <Link
              href={dashboardPath(user?.role)}
              className={scrolled ? NAV_CTA : TOP_AUTH_CTA}
              title={firstName ? `Halo, ${firstName}` : "Buka dashboard"}
            >
              Buka Dashboard
              <ArrowRight className="size-3.5" />
            </Link>
          ) : (
            <Link
              href="/auth/login"
              className={scrolled ? NAV_CTA : TOP_CTA}
            >
              Masuk
              <ArrowRight className="size-3.5" />
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition md:hidden ${
            scrolled
              ? "border-slate-200 bg-white text-slate-700"
              : "border-white/20 bg-white/10 text-white"
          }`}
          aria-label="Buka menu navigasi"
          aria-expanded={open}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {open ? (
        <div
          className={`border-t px-6 py-4 md:hidden ${
            scrolled
              ? "border-slate-200/70 bg-white"
              : "border-white/10 bg-[#071f1c]"
          }`}
        >
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-sm font-semibold transition ${
                  scrolled
                    ? "text-slate-600 hover:text-indigo-600"
                    : "text-white/80 hover:text-[#f5b74e]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4">
            {authed ? (
              <Link
                href={dashboardPath(user?.role)}
                className={`${scrolled ? NAV_CTA : TOP_AUTH_CTA} w-full`}
                onClick={() => setOpen(false)}
              >
                {firstName ? `Halo, ${firstName}` : "Buka Dashboard"}
              </Link>
            ) : (
              <Link
                href="/auth/login"
                className={`${scrolled ? NAV_CTA : TOP_CTA} w-full`}
                onClick={() => setOpen(false)}
              >
                Masuk
              </Link>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
