"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Download,
  FileText,
  GraduationCap,
  LifeBuoy,
  ShieldCheck,
} from "lucide-react";
import {
  FadeIn,
  StaggerChildren,
  StaggerItem,
} from "@/components/ui/animations";
import {
  FAQ,
  HERO_PRIMARY_CTA,
  HERO_SECONDARY_CTA,
  HERO_SLIDES,
  MARQUEE_ITEMS,
  REASONS,
  SECONDARY_CTA,
  SERVICES,
  STEPS,
} from "./data";
import { HeroBackdrop } from "./hero-backdrop";
import { HeroConstellations } from "./hero-constellations";
import { HeroParticles } from "./hero-particles";

const EYEBROW =
  "inline-flex items-center gap-2 rounded-full border border-[#0d9488]/20 bg-[#ecfdf9] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0f766e]";

const REASON_ACCENTS: Record<
  "mint" | "amber" | "coral",
  { bar: string; icon: string; glow: string }
> = {
  mint: {
    bar: "bg-[#0d9488]",
    icon: "bg-[#ecfdf9] text-[#0d9488]",
    glow: "from-[#0d9488]/10",
  },
  amber: {
    bar: "bg-[#d97706]",
    icon: "bg-[#fef3c7] text-[#b45309]",
    glow: "from-[#f5b74e]/15",
  },
  coral: {
    bar: "bg-[#e2555f]",
    icon: "bg-[#fee2e2] text-[#b91c1c]",
    glow: "from-[#e2555f]/10",
  },
};

function SectionHeading({
  badge,
  title,
  description,
  align = "center",
  highlight,
}: {
  badge: string;
  title: string;
  description: string;
  align?: "center" | "left";
  highlight?: string;
}) {
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <div
      className={
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"
      }
    >
      <FadeIn>
        <span className={EYEBROW}>{badge}</span>
      </FadeIn>
      <FadeIn delay={0.05}>
        <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0b2b27] sm:text-3xl">
          {parts.map((part, index) => (
            <Fragment key={index}>
              {part}
              {highlight && index < parts.length - 1 ? (
                <span className="text-[#b45309]">{highlight}</span>
              ) : null}
            </Fragment>
          ))}
        </h2>
      </FadeIn>
      <FadeIn delay={0.1}>
        <p
          className={`mt-3 text-sm leading-relaxed text-[#536360] sm:text-base ${
            align === "center" ? "mx-auto max-w-xl" : "max-w-xl"
          }`}
        >
          {description}
        </p>
      </FadeIn>
    </div>
  );
}


function MarqueeGroup({
  items,
  hidden,
}: {
  items: string[];
  hidden?: boolean;
}) {
  return (
    <div
      className="landing-marquee-group"
      aria-hidden={hidden ? true : undefined}
    >
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-white/50"
        >
          {item}
          <span className="h-1 w-1 rounded-full bg-[#f5b74e]" />
        </span>
      ))}
    </div>
  );
}

function HeroMarquee() {
  const items = Array.from({ length: 4 }, () => MARQUEE_ITEMS).flat();

  return (
    <div className="relative overflow-hidden border-t border-white/10 bg-white/[0.03] py-4">
      <div className="landing-marquee flex w-max">
        <MarqueeGroup items={items} />
        <MarqueeGroup items={items} hidden />
      </div>
    </div>
  );
}

function HeroSlidePreview({ slideId }: { slideId: string }) {
  const content =
    slideId === "kelola" ? (
      <div>
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-white/45">
          <ClipboardCheck className="size-4 text-[#5eead4]" />
          Tugas
        </div>
        <h3 className="mt-3 text-lg font-extrabold text-white">Matematika</h3>
        <p className="mt-1 text-[11px] text-white/55">Tugas bab 4 · 10 soal</p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-[68%] rounded-full bg-[#f5b74e]" />
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px] font-semibold">
          <span className="text-[#5eead4]">68% selesai</span>
          <span className="text-white/45">Tenggat 2 hari</span>
        </div>
      </div>
    ) : slideId === "nilai" ? (
      <div>
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-white/45">
          <FileText className="size-4 text-[#5eead4]" />
          Transkrip Nilai
        </div>
        <div className="mt-4 space-y-2">
          {[
            { subject: "Matematika", score: 92 },
            { subject: "Basis Data", score: 88 },
            { subject: "Bahasa Inggris", score: 85 },
          ].map((item) => (
            <div
              key={item.subject}
              className="flex items-center justify-between rounded-xl bg-white/[0.06] px-3 py-2.5 text-[11px]"
            >
              <span className="text-white/75">{item.subject}</span>
              <span className="font-bold text-[#5eead4]">{item.score}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
          <span className="text-[10px] font-semibold text-white/45">
            Nilai terbaru
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#f5b74e] px-2.5 py-1.5 text-[10px] font-bold text-[#1a1204]">
            <Download className="size-3" />
            Unduh PDF
          </span>
        </div>
      </div>
    ) : (
      <div>
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-white/45">
          <CalendarDays className="size-4 text-[#f5b74e]" />
          Jadwal hari ini
        </div>
        <div className="mt-4 space-y-2">
          {[
            { time: "07.00", subject: "Matematika", className: "XI RPL 1" },
            { time: "09.30", subject: "Basis Data", className: "XI RPL 1" },
            { time: "11.00", subject: "Bahasa Inggris", className: "XI RPL 2" },
          ].map((item) => (
            <div
              key={`${item.time}-${item.subject}`}
              className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-3 py-2.5 text-[11px]"
            >
              <span className="font-semibold text-white/75">
                <span className="text-[#f5b74e]">{item.time}</span>{" "}
                {item.subject}
              </span>
              <span className="shrink-0 font-bold text-[#5eead4]">
                {item.className}
              </span>
            </div>
          ))}
        </div>
      </div>
    );

  return (
    <div aria-hidden="true" className="relative flex justify-center">
      <div className="pointer-events-none absolute -inset-8 rounded-full bg-[#0d9488]/10 blur-3xl" />
      <div className="hero-preview-card relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/30 ring-1 ring-white/5 backdrop-blur-md">
        <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        {content}
      </div>
    </div>
  );
}
export function Hero() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const slide = HERO_SLIDES[index];

  const goTo = (next: number) =>
    setIndex((next + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#071f1c] text-white"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") goTo(index + 1);
        if (event.key === "ArrowLeft") goTo(index - 1);
      }}
      aria-roledescription="carousel"
      aria-label="Sorotan SiManis"
    >
      <HeroBackdrop />
      <HeroConstellations />
      <HeroParticles />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pb-6 pt-28 lg:px-12 lg:pb-8 lg:pt-32">
        <div className="flex flex-1 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
              }
              className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5eead4]">
                  {slide.eyebrow}
                </span>
                <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px]">
                  {slide.titleBefore}
                  <span className="text-[#f5b74e]">{slide.titleHighlight}</span>
                  {slide.titleAfter}
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                  {slide.description}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link href="/auth/login" className={HERO_PRIMARY_CTA}>
                    Masuk ke LMS
                    <ArrowRight className="size-4" />
                  </Link>
                  <a href="#layanan" className={HERO_SECONDARY_CTA}>
                    Lihat Layanan
                  </a>
                </div>
              </div>
              <div className="hidden lg:col-span-5 lg:block lg:self-start lg:pt-12">
                <HeroSlidePreview slideId={slide.id} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((item, slideIndex) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(slideIndex)}
                aria-label={`Tampilkan slide ${slideIndex + 1}`}
                aria-current={slideIndex === index}
                className={`h-1.5 rounded-full transition-all ${
                  slideIndex === index
                    ? "w-8 bg-[#f5b74e]"
                    : "w-4 bg-white/25 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
          <div className="h-4 w-px bg-white/15" />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Slide sebelumnya"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white/40 hover:text-white"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Slide berikutnya"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white/40 hover:text-white"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <HeroMarquee />
    </section>
  );
}

export function Services() {
  const [kelas, belajar, pantau, perkembangan, komunikasi, akun] = SERVICES;
  const schedule = [
    { time: "07.00", subject: "Matematika", className: "XI RPL 1" },
    { time: "09.30", subject: "Basis Data", className: "XI RPL 1" },
    { time: "11.00", subject: "Bahasa Inggris", className: "XI RPL 2" },
  ];

  return (
    <section id="layanan" className="scroll-mt-24 bg-[#f5faf8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            badge="Yang Anda dapatkan"
            title="Semua yang Anda butuhkan dalam satu tempat"
            highlight="satu tempat"
            description="Dirancang agar belajar dan mengajar terasa lebih ringan, tanpa berpindah aplikasi."
          />
          <div className="hidden shrink-0 md:block">
            <Link href="/auth/login" className={SECONDARY_CTA}>
              Mulai sekarang
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <StaggerChildren className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <StaggerItem className="flex flex-col gap-4">
            <div className="relative flex min-h-[360px] flex-1 flex-col overflow-hidden rounded-[28px] bg-[#0b2b24] p-6 text-white shadow-xl shadow-[#0d5c52]/10 sm:p-7">
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#f5b74e]/10 blur-2xl" />
              <div className="relative flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5b74e]/15 text-[#f5b74e]">
                  <kelas.icon className="size-6" />
                </span>
                <span className="text-5xl font-extrabold tracking-tight text-white/10">
                  01
                </span>
              </div>
              <div className="relative mt-6">
                <h3 className="text-2xl font-extrabold tracking-tight">
                  {kelas.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-white/65">
                  {kelas.description}
                </p>
              </div>
              <div className="relative mt-auto space-y-2 pt-6">
                {schedule.map((item) => (
                  <div
                    key={`${item.time}-${item.subject}`}
                    className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.06] px-4 py-3 text-xs"
                  >
                    <span className="font-semibold text-white/80">
                      <span className="text-[#f5b74e]">{item.time}</span>{" "}
                      {item.subject}
                    </span>
                    <span className="shrink-0 font-bold text-[#f5b74e]">
                      {item.className}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[28px] bg-[#0b2b24] p-5 text-white shadow-xl shadow-[#0d5c52]/10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5eead4]/10 text-[#5eead4]">
                  <komunikasi.icon className="size-5" />
                </span>
                <h3 className="text-base font-extrabold">{komunikasi.title}</h3>
              </div>
              <div className="mt-4 space-y-2">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/[0.08] px-4 py-2.5 text-xs text-white/75">
                  Pak, tugasnya sudah masuk?
                </div>
                <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-[#0d9488] px-4 py-2.5 text-xs font-semibold text-white">
                  Sudah, silakan dicek.
                </div>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem className="flex flex-col gap-4">
            <div className="relative flex items-start gap-4 overflow-hidden rounded-[28px] bg-[#0b2b24] p-5 text-white shadow-xl shadow-[#0d5c52]/10 sm:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5eead4]/10 text-[#5eead4]">
                <belajar.icon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-extrabold">{belajar.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                  {belajar.description}
                </p>
              </div>
              <ArrowRight className="mt-1 size-5 shrink-0 text-[#5eead4]" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex h-full min-h-[190px] flex-col rounded-[28px] bg-[#0b2b24] p-5 text-white shadow-xl shadow-[#0d5c52]/10">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5eead4]/10 text-[#5eead4]">
                  <pantau.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-extrabold">{pantau.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                  {pantau.description}
                </p>
                <p className="mt-auto pt-5 text-3xl font-extrabold tracking-tight text-[#5eead4]">
                  96%{" "}
                  <span className="text-xs font-semibold text-white/50">
                    hadir
                  </span>
                </p>
              </div>

              <div className="flex h-full min-h-[190px] flex-col rounded-[28px] bg-[#fbf1dd] p-5 text-[#4a3418] shadow-lg shadow-[#d4b483]/10">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5b74e]/20 text-[#b45309]">
                  <perkembangan.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-extrabold">
                  {perkembangan.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#7a5a31]">
                  {perkembangan.description}
                </p>
                <div className="mt-auto flex items-end gap-2 pt-6">
                  {[24, 32, 28, 40].map((height, index) => (
                    <span
                      key={height}
                      className={`w-6 rounded-t-md ${
                        index === 3 ? "bg-[#b45309]" : "bg-[#e5a62d]"
                      }`}
                      style={{ height }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="relative flex flex-1 items-center overflow-hidden rounded-[28px] bg-[#eaf4ff] p-5 text-[#0f2a43] shadow-lg shadow-[#0ea5e9]/10 sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#0ea5e9]/10 blur-2xl"
              />
              <div className="relative flex w-full flex-col gap-5 sm:flex-row sm:items-center">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0369a1]/10 text-[#0369a1]">
                  <akun.icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-extrabold">{akun.title}</h3>
                  <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#4b6478]">
                    {akun.description}
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="relative hidden h-24 w-24 shrink-0 items-center justify-center sm:flex"
                >
                  <span className="absolute inset-0 rounded-full border border-[#0ea5e9]/20" />
                  <span className="absolute inset-3 rounded-full border border-[#0ea5e9]/15" />
                  <span className="absolute inset-6 rounded-full bg-[#0ea5e9]/10" />
                  <ShieldCheck className="relative size-9 text-[#0369a1]" />
                </div>
              </div>
            </div>
          </StaggerItem>
        </StaggerChildren>
      </div>
    </section>
  );
}

export function WhySiManis() {
  return (
    <section id="mengapa" className="scroll-mt-24 bg-[#ecfdf9]/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          badge="Mengapa SiManis"
          title="Belajar lebih rapi, tanpa ribet"
          highlight="tanpa ribet"
          description="Satu tempat untuk jadwal, materi, tugas, presensi, dan nilai agar kegiatan belajar lebih mudah diikuti."
        />
        <StaggerChildren className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {REASONS.map((reason) => {
            const accent = REASON_ACCENTS[reason.accent];
            return (
              <StaggerItem key={reason.title}>
                <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#d7ece6] bg-white p-6 shadow-sm">
                  <div className={`absolute inset-x-0 top-0 h-1 ${accent.bar}`} />
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${accent.glow} to-transparent blur-2xl`}
                  />
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-xl ${accent.icon}`}
                  >
                    <reason.icon className="size-5" />
                  </span>
                  <h3 className="relative mt-4 text-base font-extrabold text-[#0b2b27]">
                    {reason.title}
                  </h3>
                  <p className="relative mt-2 text-xs leading-relaxed text-[#536360]">
                    {reason.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section id="cara-kerja" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          badge="Cara Kerja"
          title="Mulai belajar dalam tiga langkah"
          highlight="tiga langkah"
          description="Tiga langkah sederhana untuk mulai belajar tanpa ribet."
        />
        <div className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-[#0d9488]/10 via-[#f0a92e]/50 to-[#0d9488]/10 md:block" />
          {STEPS.map((step) => (
            <FadeIn key={step.number} className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#f0a92e] text-sm font-extrabold text-[#1a1204] shadow-lg shadow-[#f5b74e]/30">
                {step.number}
              </div>
              <h3 className="mt-4 text-sm font-bold text-[#0b2b27]">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#536360]">
                {step.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 bg-[#f5faf8] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            badge="FAQ"
            title="Pertanyaan yang sering diajukan"
            highlight="sering diajukan"
            description="Belum menemukan jawaban? Pusat Bantuan siap membantu kendala akun dan penggunaan."
          />
          <FadeIn delay={0.1}>
            <div className="mt-6 rounded-2xl border border-[#0d9488]/20 bg-[#ecfdf9] p-5">
              <p className="text-sm font-bold text-[#0b2b27]">
                Masih butuh bantuan?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#536360]">
                Hubungi operator sekolah untuk bantuan akun dan penggunaan.
              </p>
              <Link
                href="/help"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0f766e] transition hover:text-[#0d9488]"
              >
                <LifeBuoy className="size-3.5" />
                Buka Pusat Bantuan
              </Link>
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-7 lg:pt-11">
          <FadeIn delay={0.05}>
            <div className="space-y-3">
              {FAQ.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={item.question}
                    className={`overflow-hidden rounded-2xl border transition ${
                      isOpen
                        ? "border-[#0d9488]/40 bg-[#f0fdfa]"
                        : "border-[#d7ece6] bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                    >
                      <span className="text-sm font-bold text-[#0b2b27]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`size-4 shrink-0 transition ${
                          isOpen ? "rotate-180 text-[#0d9488]" : "text-[#94a3b8]"
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`faq-panel-${index}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-xs leading-relaxed text-[#536360]">
                            {item.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#071f1c] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#f5b74e]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#5eead4]/10 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-12">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f5b74e] text-[#1a1204]">
              <GraduationCap className="size-4" />
            </span>
            <span className="text-sm font-extrabold tracking-tight text-white">
              SiManis
            </span>
          </div>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/60">
            Ruang belajar digital SMK Mataram untuk jadwal, materi, tugas,
            presensi, nilai, dan komunikasi sekolah dalam satu tempat.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#5eead4]">
            Jelajahi
          </h3>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-white/70">
            <li>
              <Link href="/#layanan" className="transition hover:text-[#f5b74e]">
                Layanan
              </Link>
            </li>
            <li>
              <Link href="/#mengapa" className="transition hover:text-[#f5b74e]">
                Mengapa
              </Link>
            </li>
            <li>
              <Link href="/#cara-kerja" className="transition hover:text-[#f5b74e]">
                Cara Kerja
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="transition hover:text-[#f5b74e]">
                FAQ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#5eead4]">
            Bantuan
          </h3>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-white/70">
            <li>
              <Link href="/help" className="transition hover:text-[#f5b74e]">
                Pusat Bantuan
              </Link>
            </li>
            <li>
              <Link href="/help#panduan-sso" className="transition hover:text-[#f5b74e]">
                Panduan Masuk
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="transition hover:text-[#f5b74e]">
                Kebijakan Privasi
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition hover:text-[#f5b74e]">
                Ketentuan Layanan
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#5eead4]">
            Kontak
          </h3>
          <ul className="mt-3 space-y-2 text-xs text-white/60">
            <li className="font-semibold text-white">SMK Mataram</li>
            <li>Jl. Pendidikan No. 1, Kota</li>
            <li>
              <a
                href="tel:+6224000000"
                className="transition hover:text-[#f5b74e]"
              >
                (024) 000-0000
              </a>
            </li>
            <li>
              <a
                href="mailto:halo@smkmataram.sch.id"
                className="transition hover:text-[#f5b74e]"
              >
                halo@smkmataram.sch.id
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-[11px] text-white/40 sm:flex-row lg:px-12">
          <p>© 2026 SMK Mataram · SiManis</p>
          <div className="flex items-center gap-4 font-semibold">
            <Link href="/privacy" className="transition hover:text-white/80">
              Kebijakan Privasi
            </Link>
            <Link href="/terms" className="transition hover:text-white/80">
              Ketentuan Layanan
            </Link>
            <a href="#top" className="transition hover:text-[#f5b74e]">
              Kembali ke atas
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

