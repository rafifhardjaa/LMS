"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/ui/animations";
import { GraduationCapIcon, ShieldCheckIcon } from "./auth-icons";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const DEFAULT_FOOTER_LINKS = ["Privacy Policy", "Terms of Service", "IT Helpdesk"];

const FOOTER_HREFS: Record<string, string> = {
  "Privacy Policy": "/privacy",
  "Terms of Service": "/terms",
  "IT Helpdesk": "/help",
};

const STAT_AVATARS = ["GN", "RA", "SL"] as const;
const AVATAR_COLORS = ["bg-[#0d9488]", "bg-[#0f766e]", "bg-[#14b8a6]"] as const;

type AuthStar = {
  top: string;
  left: string;
  size: number;
  mint?: boolean;
};

const AUTH_STARS: AuthStar[] = [
  { top: "8%", left: "12%", size: 2, mint: true },
  { top: "14%", left: "38%", size: 1 },
  { top: "22%", left: "72%", size: 2, mint: true },
  { top: "10%", left: "88%", size: 1 },
  { top: "34%", left: "6%", size: 1 },
  { top: "46%", left: "82%", size: 1.5, mint: true },
  { top: "58%", left: "18%", size: 1 },
  { top: "66%", left: "64%", size: 2, mint: true },
  { top: "82%", left: "86%", size: 1.5 },
  { top: "88%", left: "10%", size: 2, mint: true },
];

export function AuthFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <div
      style={{ fontFamily: plusJakartaSans.style.fontFamily }}
      className="site-scrollbar-hide relative min-h-screen overflow-hidden bg-[#071f1c] text-white antialiased"
    >
      <AuthSpaceBackdrop />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 lg:px-12">
        <header className="flex items-center justify-between py-5">
          <AuthHeader />
        </header>

        <main className="flex flex-1 items-center py-8 lg:py-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
              }
              className="w-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        <AuthFooter />
      </div>
    </div>
  );
}

export function AuthPage({
  hero,
  children,
}: {
  hero: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <section className="order-2 lg:order-none lg:col-span-6">
        <div className="max-w-xl">{hero}</div>
      </section>

      <section className="flex order-1 justify-center lg:order-none lg:col-span-6 lg:justify-end">
        <div className="w-full max-w-md rounded-3xl border border-[#f0e2c4] bg-[#fffaf0] p-5 text-slate-800 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)] sm:p-8">
          {children}
        </div>
      </section>
    </div>
  );
}

function AuthSpaceBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#071f1c]" />
      <div className="auth-space-orbit auth-space-orbit--a" />
      <div className="auth-space-orbit auth-space-orbit--b" />
      {AUTH_STARS.map((star, index) => (
        <span
          key={`auth-star-${index}`}
          className="auth-space-star"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.mint ? "#d1fae5" : "#ffffff",
          }}
        />
      ))}
      <div className="absolute inset-0 landing-space-vignette" />
    </div>
  );
}

function AuthHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href="/" className="group inline-flex items-center gap-3">
        <motion.span
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#0d9488] to-[#0f766e] text-[#f5b74e] shadow-md shadow-[#0d9488]/30"
          whileHover={{ scale: 1.08, rotate: -4 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
        >
          <GraduationCapIcon className="text-lg" />
        </motion.span>
        <span className="text-sm font-extrabold tracking-tight text-white">
          SiManis
        </span>
      </Link>
    </motion.div>
  );
}

function AuthFooter() {
  return (
    <motion.footer
      className="w-full border-t border-white/10 pt-5 text-xs text-white/45 flex flex-col md:flex-row items-center justify-between gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.4 }}
    >
      <div>
        © 2026 SMK Mataram. All Rights Reserved. Education Management Platform.
      </div>
      <div className="flex items-center gap-4 text-xs font-medium">
        {DEFAULT_FOOTER_LINKS.map((link) => (
          <Link
            key={link}
            href={FOOTER_HREFS[link] ?? "/help"}
            className="transition hover:text-white"
          >
            {link}
          </Link>
        ))}
      </div>
    </motion.footer>
  );
}

export interface AuthHeroFeature {
  icon: ReactNode;
  title: string;
  description: string;
  footer?: string;
}

interface AuthHeroProps {
  badge: string;
  title: ReactNode;
  description: string;
  features?: AuthHeroFeature[];
  stat?: {
    title: string;
    subtitle: string;
    chip: string;
    extra: string;
  };
}

export function AuthHero({
  badge,
  title,
  description,
  features = [],
  stat,
}: AuthHeroProps) {
  return (
    <>
      <FadeIn delay={0.05}>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#5eead4]">
          <ShieldCheckIcon className="size-3.5" />
          {badge}
        </span>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="mt-4 space-y-3">
          <h1 className="text-[24px] font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[40px]">
            {title}
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            {description}
          </p>
        </div>
      </FadeIn>

      {features.length > 0 ? (
        <StaggerChildren
          staggerDelay={0.1}
          delayChildren={0.15}
          className="hidden space-y-3.5 pt-6 lg:block"
        >
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <AuthFeatureCard {...feature} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      ) : null}

      {stat ? (
        <div className="hidden pt-5 lg:block">
          <FadeIn delay={0.4}>
            <AuthStatBanner {...stat} />
          </FadeIn>
        </div>
      ) : null}
    </>
  );
}

function AuthFeatureCard({ icon, title, description, footer }: AuthHeroFeature) {
  return (
    <motion.div
      className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:border-[#5eead4]/30 hover:bg-white/[0.07]"
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#5eead4]/20 bg-[#5eead4]/10 text-[#5eead4]">
        {icon}
      </div>
      <div className="min-w-0">
        <h3 className="text-sm font-bold leading-snug text-white">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-white/65">
          {description}
        </p>
        {footer ? (
          <p className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#f5b74e]/80">
            {footer}
          </p>
        ) : null}
      </div>
    </motion.div>
  );
}

interface AuthStatBannerProps {
  title: string;
  subtitle: string;
  chip: string;
  extra: string;
}

function AuthStatBanner({ title, subtitle, chip, extra }: AuthStatBannerProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-3 px-4 backdrop-blur">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex -space-x-2 overflow-hidden shrink-0">
          {STAT_AVATARS.map((initials, i) => (
            <motion.span
              key={initials}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-white ring-2 ring-[#071f1c] ${AVATAR_COLORS[i]}`}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.45 + i * 0.07,
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {initials}
            </motion.span>
          ))}
          <motion.span
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#115e59] text-[10px] font-bold text-white ring-2 ring-[#071f1c]"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.66, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {extra}
          </motion.span>
        </div>
        <div className="min-w-0 text-xs">
          <span className="font-bold text-white">{title}</span>
          <span className="block truncate text-[11px] text-white/55">
            {subtitle}
          </span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/70">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span>{chip}</span>
      </div>
    </div>
  );
}
