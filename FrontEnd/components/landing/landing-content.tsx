"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  LifeBuoy,
  Sparkles,
} from "lucide-react";
import {
  FadeIn,
  ScaleIn,
  StaggerChildren,
  StaggerItem,
} from "@/components/ui/animations";
import {
  FAQ,
  HERO_PRIMARY_CTA,
  HERO_SECONDARY_CTA,
  HERO_SLIDES,
  HIGHLIGHTS,
  MARQUEE_ITEMS,
  MODULES,
  PRIMARY_CTA,
  ROLES,
  SERVICES,
  STATS,
  STEPS,
  TRUST_ITEMS,
  type LandingHeroSlide,
} from "./data";

function SectionHeading({
  badge,
  title,
  description,
}: {
  badge: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <FadeIn>
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
          {badge}
        </span>
      </FadeIn>
      <FadeIn delay={0.05}>
        <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h2>
      </FadeIn>
      <FadeIn delay={0.1}>
        <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
          {description}
        </p>
      </FadeIn>
    </div>
  );
}

const TILE_POSITIONS = [
  "-left-2 top-16",
  "right-0 top-24",
  "bottom-10 left-10",
];

function HeroVisual({ slide }: { slide: LandingHeroSlide }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex h-[320px] w-full max-w-md items-center justify-center sm:h-[400px]">
      <div className="absolute h-72 w-72 rounded-full border border-white/10" />
      <div className="absolute h-56 w-56 rounded-full border border-dashed border-[#5eead4]/30" />
      <div className="absolute h-40 w-40 rounded-full bg-gradient-to-br from-[#5eead4]/25 via-transparent to-[#f5b74e]/20 blur-2xl" />
      <div className="absolute left-4 top-6 h-3 w-3 rounded-full bg-[#f5b74e]" />
      <div className="absolute bottom-8 right-8 h-2.5 w-2.5 rounded-full bg-[#5eead4]" />

      <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-[2rem] border border-white/15 bg-white/5 shadow-2xl backdrop-blur">
        <div className="absolute inset-3 rounded-[1.5rem] bg-gradient-to-br from-[#0d5c52] via-[#0b2b27] to-[#071f1c]" />
        <GraduationCap className="relative size-10 text-[#f5b74e]" />
      </div>

      {slide.icons.map((item, index) => (
        <motion.div
          key={`${slide.id}-${item.label}`}
          className={`absolute z-20 flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 shadow-xl backdrop-blur ${
            TILE_POSITIONS[index] ?? ""
          }`}
          animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 4 + index * 0.7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f5b74e]/15 text-[#f5b74e]">
            <item.icon className="size-4" />
          </span>
          <span className="text-[11px] font-bold text-white">
            {item.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function HeroMarquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative overflow-hidden border-t border-white/10 bg-white/[0.03] py-4">
      <div className="landing-marquee flex w-max items-center gap-8">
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
    </div>
  );
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const slide = HERO_SLIDES[index];

  const goTo = (next: number) =>
    setIndex((next + HERO_SLIDES.length) % HERO_SLIDES.length);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  return (
    <section
      className="relative overflow-hidden bg-[#071f1c] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setPaused(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") goTo(index + 1);
        if (event.key === "ArrowLeft") goTo(index - 1);
      }}
      aria-roledescription="carousel"
      aria-label="Sorotan SiManis"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#14b8a6]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#f5b74e]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-28 lg:px-12 lg:pb-14 lg:pt-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5eead4]">
                <Sparkles className="size-3.5" />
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
            <div className="lg:col-span-6">
              <HeroVisual slide={slide} />
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between">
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

export function TrustStrip() {
  return (
    <section className="border-y border-slate-200/70 bg-white/60">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-4 lg:px-12">
        {TRUST_ITEMS.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2 text-xs font-semibold text-slate-500"
          >
            <item.icon className="size-4 text-indigo-500" />
            {item.label}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="border-b border-slate-200/70 bg-white/70">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-10 sm:grid-cols-4 lg:px-12">
        {STATS.map((stat) => (
          <FadeIn key={stat.label} className="text-center">
            <p className="text-3xl font-extrabold text-indigo-600 sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-500">
              {stat.label}
            </p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="layanan" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          badge="Layanan Terintegrasi"
          title="Semua layanan dalam satu portal"
          description="Dirancang untuk memudahkan pekerjaan admin, guru, dan siswa tanpa berpindah-pindah aplikasi."
        />
        <StaggerChildren className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <StaggerItem key={service.title}>
              <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600">
                  <service.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-sm font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {service.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

export function Highlights() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-16 px-6 lg:px-12">
        {HIGHLIGHTS.map((item) => (
          <div
            key={item.key}
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
          >
            <div className={`lg:col-span-6 ${item.reverse ? "lg:order-2" : ""}`}>
              <FadeIn>
                <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                  {item.eyebrow}
                </span>
              </FadeIn>
              <FadeIn delay={0.05}>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {item.title}
                </h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
                  {item.description}
                </p>
              </FadeIn>
              <FadeIn delay={0.15}>
                <ul className="mt-5 space-y-2.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-sm font-medium text-slate-600"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn delay={0.2}>
                <Link href="/auth/login" className={`${PRIMARY_CTA} mt-6`}>
                  Masuk ke SiManis
                  <ArrowRight className="size-4" />
                </Link>
              </FadeIn>
            </div>
            <div className={`lg:col-span-6 ${item.reverse ? "lg:order-1" : ""}`}>
              <ScaleIn>
                <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/60">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-3 py-2 shadow">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                        {item.badgeLabel}
                      </p>
                      <p className="text-xs font-bold text-slate-800">
                        {item.badgeValue}
                      </p>
                    </div>
                  </div>
                </div>
              </ScaleIn>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Roles() {
  return (
    <section
      id="peran"
      className="scroll-mt-24 bg-[#eef2ff]/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          badge="Peran Pengguna"
          title="Ruang kerja sesuai peran Anda"
          description="Setiap peran mendapat tampilan dan kewenangan yang relevan, sehingga pekerjaan lebih cepat dan aman."
        />
        <StaggerChildren className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ROLES.map((role) => (
            <StaggerItem key={role.key}>
              <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
                  <role.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-slate-900">
                  {role.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {role.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {role.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs font-medium text-slate-600"
                    >
                      <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth/login"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 transition hover:text-indigo-500"
                >
                  Masuk sebagai {role.name}
                  <ChevronRight className="size-3.5" />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

export function ModulesShowcase() {
  return (
    <section id="modul" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          badge="Showcase Modul"
          title="Materi yang tertata rapi per mapel"
          description="Setiap mapel punya ruangnya sendiri: pertemuan, materi, tugas, dan nilai tersusun jelas."
        />
        <StaggerChildren className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((module) => (
            <StaggerItem key={module.title}>
              <div className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={module.image}
                    alt={module.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-indigo-600">
                    {module.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    {module.title}
                  </h3>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section
      id="cara-kerja"
      className="scroll-mt-24 border-y border-slate-200/70 bg-white/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          badge="Cara Kerja"
          title="Mulai belajar dalam tiga langkah"
          description="Tanpa instalasi tambahan. Cukup masuk dengan akun sekolah dan mulai dari halaman yang Anda butuhkan."
        />
        <StaggerChildren className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((step) => (
            <StaggerItem key={step.number}>
              <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6">
                <span className="text-3xl font-extrabold text-indigo-200">
                  {step.number}
                </span>
                <h3 className="mt-2 text-sm font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <FadeIn>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
              FAQ
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Pertanyaan yang sering diajukan
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
              Belum menemukan jawaban? Tim helpdesk sekolah siap membantu
              kendala akun dan akses Anda.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-900">
                Masih butuh bantuan?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Hubungi operator sekolah untuk bantuan aktivasi akun dan akses.
              </p>
              <a
                href="mailto:halo@smkmataram.sch.id"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 transition hover:text-indigo-500"
              >
                <LifeBuoy className="size-3.5" />
                Hubungi helpdesk
              </a>
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-7">
          <FadeIn delay={0.05}>
            <div className="space-y-3">
              {FAQ.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                    >
                      <span className="text-sm font-bold text-slate-800">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`size-4 shrink-0 text-slate-400 transition ${
                          isOpen ? "rotate-180" : ""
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
                          <p className="px-5 pb-4 text-xs leading-relaxed text-slate-500">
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

export function ClosingCta() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-12">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-indigo-500 px-6 py-10 text-center shadow-xl shadow-indigo-200/60 sm:px-12 sm:py-14">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Siap masuk ke kelas?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-indigo-100">
              Gunakan akun sekolah Anda untuk mengakses jadwal, materi, tugas,
              dan nilai dalam satu portal.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/auth/login"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-lg transition hover:bg-indigo-50"
              >
                Masuk ke LMS
                <ArrowRight className="size-4" />
              </Link>
              <a
                href="#layanan"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Lihat Layanan
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/70">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-12">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <GraduationCap className="size-4" />
            </span>
            <span className="text-sm font-extrabold tracking-tight text-slate-900">
              SiManis
            </span>
          </div>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-500">
            Portal LMS SMK Mataram untuk jadwal, materi, tugas, presensi, nilai,
            dan komunikasi guru–siswa dalam satu tempat.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Jelajahi
          </h3>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-slate-600">
            <li>
              <a href="#layanan" className="transition hover:text-indigo-600">
                Layanan
              </a>
            </li>
            <li>
              <a href="#peran" className="transition hover:text-indigo-600">
                Peran
              </a>
            </li>
            <li>
              <a href="#modul" className="transition hover:text-indigo-600">
                Modul
              </a>
            </li>
            <li>
              <a href="#cara-kerja" className="transition hover:text-indigo-600">
                Cara Kerja
              </a>
            </li>
            <li>
              <a href="#faq" className="transition hover:text-indigo-600">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Bantuan
          </h3>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-slate-600">
            <li>
              <a href="#faq" className="transition hover:text-indigo-600">
                Pusat Bantuan
              </a>
            </li>
            <li>
              <a href="#" className="transition hover:text-indigo-600">
                Panduan SSO
              </a>
            </li>
            <li>
              <a href="#" className="transition hover:text-indigo-600">
                Kebijakan Privasi
              </a>
            </li>
            <li>
              <a href="#" className="transition hover:text-indigo-600">
                Ketentuan Layanan
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Kontak
          </h3>
          <ul className="mt-3 space-y-2 text-xs text-slate-600">
            <li className="font-semibold text-slate-700">SMK Mataram</li>
            <li>Jl. Pendidikan No. 1, Kota</li>
            <li>
              <a
                href="tel:+6224000000"
                className="transition hover:text-indigo-600"
              >
                (024) 000-0000
              </a>
            </li>
            <li>
              <a
                href="mailto:halo@smkmataram.sch.id"
                className="transition hover:text-indigo-600"
              >
                halo@smkmataram.sch.id
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200/70">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-[11px] text-slate-500 sm:flex-row lg:px-12">
          <p>© 2026 SMK Mataram · SiManis</p>
          <div className="flex items-center gap-4 font-semibold">
            <a href="#" className="transition hover:text-slate-800">
              Kebijakan Privasi
            </a>
            <a href="#" className="transition hover:text-slate-800">
              Ketentuan Layanan
            </a>
            <a href="#top" className="transition hover:text-slate-800">
              Kembali ke atas
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function LandingHelpdesk() {
  return (
    <a
      href="#faq"
      aria-label="Butuh bantuan?"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-xl shadow-indigo-300/50 transition hover:bg-indigo-500"
    >
      <LifeBuoy className="size-4" />
      <span className="hidden sm:inline">Butuh bantuan?</span>
    </a>
  );
}
