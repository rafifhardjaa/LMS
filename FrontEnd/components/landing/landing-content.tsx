"use client";

import { Fragment, useEffect, useRef, useState } from "react";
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
  ROLES,
  SECONDARY_CTA,
  SERVICES,
  STEPS,
  type LandingHeroSlide,
} from "./data";
import { HeroBackdrop } from "./hero-backdrop";
import { HeroConstellations } from "./hero-constellations";
import { HeroParticles } from "./hero-particles";

const EYEBROW =
  "inline-flex items-center gap-2 rounded-full border border-[#0d9488]/20 bg-[#ecfdf9] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0f766e]";

const ROLE_ACCENTS: Record<
  "mint" | "amber" | "coral",
  { bar: string; icon: string; link: string; glow: string }
> = {
  mint: {
    bar: "bg-[#0d9488]",
    icon: "bg-[#ecfdf9] text-[#0d9488]",
    link: "text-[#0f766e] hover:text-[#0d9488]",
    glow: "from-[#0d9488]/10",
  },
  amber: {
    bar: "bg-[#d97706]",
    icon: "bg-[#fef3c7] text-[#b45309]",
    link: "text-[#b45309] hover:text-[#d97706]",
    glow: "from-[#f5b74e]/15",
  },
  coral: {
    bar: "bg-[#e2555f]",
    icon: "bg-[#fee2e2] text-[#b91c1c]",
    link: "text-[#b91c1c] hover:text-[#e2555f]",
    glow: "from-[#e2555f]/10",
  },
};

const FEATURED_SERVICES = SERVICES.filter((service) => service.featured);
const OTHER_SERVICES = SERVICES.filter((service) => !service.featured);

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

type HeroOrbit = {
  radius: number;
  start: number;
  duration: number;
  ringClass: string;
};

const HERO_ORBITS: HeroOrbit[] = [
  {
    radius: 130,
    start: 180,
    duration: 42,
    ringClass: "hero-orbit-ring--dashed",
  },
  {
    radius: 152,
    start: 0,
    duration: 56,
    ringClass: "hero-orbit-ring--solid",
  },
  {
    radius: 174,
    start: 135,
    duration: 72,
    ringClass: "hero-orbit-ring--dotted",
  },
];

const HERO_ORBIT_TILT = 0.42;
const HERO_ORBIT_ROTATION_DEG = -24;
const HERO_ORBIT_ROTATION = (HERO_ORBIT_ROTATION_DEG * Math.PI) / 180;
const HERO_ORBIT_COS = Math.cos(HERO_ORBIT_ROTATION);
const HERO_ORBIT_SIN = Math.sin(HERO_ORBIT_ROTATION);
const HERO_ORBIT_PARTICLE_COUNTS = [45, 60, 75] as const;

type OrbitParticle = {
  orbit: number;
  angle: number;
  jitter: number;
  size: number;
  alpha: number;
  color: string;
  drift: number;
  phase: number;
  sparkle: boolean;
};

function HeroVisual({ slide }: { slide: LandingHeroSlide }) {
  const reduceMotion = useReducedMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const scene = sceneRef.current;
    const canvas = particleCanvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;

    let CW = 0;
    let CH = 0;
    let DPR = 1;
    let elapsed = 0;
    let last = performance.now();
    let raf = 0;

    const particles: OrbitParticle[] = [];
    let seed = 19;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const colors = ["#ffffff", "#d1fae5", "#f5b74e"];

    HERO_ORBIT_PARTICLE_COUNTS.forEach((count, orbitIndex) => {
      for (let i = 0; i < count; i += 1) {
        const sparkle = rnd() < 0.07;

        particles.push({
          orbit: orbitIndex,
          angle: rnd() * Math.PI * 2,
          jitter: (rnd() * 2 - 1) * 3.5,
          size: sparkle ? 1.3 + rnd() * 0.7 : 0.6 + rnd() * 0.7,
          alpha: sparkle ? 0.65 + rnd() * 0.3 : 0.3 + rnd() * 0.45,
          color: colors[Math.floor(rnd() * colors.length)],
          drift: (0.012 + rnd() * 0.02) * (rnd() < 0.5 ? -1 : 1),
          phase: rnd() * Math.PI * 2,
          sparkle,
        });
      }
    });

    const updateCards = (time: number) => {
      slide.icons.forEach((_, index) => {
        const orbit = HERO_ORBITS[index];
        const card = cardRefs.current[index];

        if (!orbit || !card) return;

        const angle =
          (orbit.start * Math.PI) / 180 +
          (Math.PI * 2 * time) / orbit.duration;
        const x0 = Math.cos(angle) * orbit.radius;
        const y0 = Math.sin(angle) * orbit.radius * HERO_ORBIT_TILT;
        const x = x0 * HERO_ORBIT_COS - y0 * HERO_ORBIT_SIN;
        const y = x0 * HERO_ORBIT_SIN + y0 * HERO_ORBIT_COS;
        const depth = Math.min(
          1,
          Math.max(0, y / (2 * orbit.radius) + 0.5),
        );
        const scale = 0.94 + depth * 0.08;

        card.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`;
        card.style.zIndex = String(20 + Math.round(depth * 10));
        card.style.opacity = String(0.9 + depth * 0.1);
      });
    };

    const resizeCanvas = () => {
      if (!scene || !canvas || !ctx) return false;

      const width = scene.clientWidth;
      const height = scene.clientHeight;

      if (!width || !height) return false;

      CW = width;
      CH = height;
      DPR = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(CW * DPR);
      canvas.height = Math.round(CH * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      return true;
    };

    const drawParticles = (time: number) => {
      if (!ctx || !CW || !CH) return;

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, CW, CH);

      const cx = CW / 2;
      const cy = CH / 2;

      particles.forEach((particle) => {
        const orbit = HERO_ORBITS[particle.orbit];

        if (!orbit) return;

        const angle = particle.angle + particle.drift * time;
        const radial = orbit.radius + particle.jitter;
        const x0 = Math.cos(angle) * radial;
        const y0 = Math.sin(angle) * radial * HERO_ORBIT_TILT;
        const x = cx + x0 * HERO_ORBIT_COS - y0 * HERO_ORBIT_SIN;
        const y = cy + x0 * HERO_ORBIT_SIN + y0 * HERO_ORBIT_COS;
        const twinkle =
          0.65 +
          0.35 *
            Math.sin(time * (1.2 + particle.size * 0.7) + particle.phase);

        ctx.globalAlpha = particle.alpha * twinkle;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(x, y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        if (particle.sparkle) {
          ctx.globalAlpha = particle.alpha * twinkle * 0.18;
          ctx.beginPath();
          ctx.arc(x, y, particle.size * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      updateCards(elapsed);
      drawParticles(elapsed);
      raf = requestAnimationFrame(frame);
    };

    resizeCanvas();
    updateCards(elapsed);

    if (reduceMotion) {
      drawParticles(elapsed);
    } else {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    const observer = new ResizeObserver(() => {
      if (!resizeCanvas()) return;
      updateCards(elapsed);
      drawParticles(elapsed);
    });
    if (scene) observer.observe(scene);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [reduceMotion, slide.icons]);

  return (
    <div className="relative mx-auto flex h-[320px] w-full max-w-md items-center justify-center sm:h-[400px]">
      <div ref={sceneRef} className="hero-orbit-scene">
        <div aria-hidden="true" className="hero-orbit-contrast" />
        <canvas
          ref={particleCanvasRef}
          aria-hidden="true"
          className="hero-orbit-particles"
        />
        {HERO_ORBITS.map((orbit) => (
          <div
            key={`orbit-ring-${orbit.radius}`}
            aria-hidden="true"
            className={`hero-orbit-ring ${orbit.ringClass}`}
            style={{
              width: `${orbit.radius * 2}px`,
              height: `${orbit.radius * 2 * HERO_ORBIT_TILT}px`,
              transform: `translate(-50%, -50%) rotate(${HERO_ORBIT_ROTATION_DEG}deg)`,
            }}
          />
        ))}

        <div className="absolute h-40 w-40 rounded-full bg-gradient-to-br from-[#5eead4]/25 via-transparent to-[#f5b74e]/20 blur-2xl" />

        <div className="hero-orbit-center" aria-hidden="true">
          <div className="hero-orbit-sun-glow" />
          <div className="hero-orbit-sun-core" />
          <GraduationCap className="hero-orbit-sun-icon" />
        </div>

        {slide.icons.map((item, index) => {
          const orbit = HERO_ORBITS[index];

          if (!orbit) return null;

          const initialAngle = (orbit.start * Math.PI) / 180;
          const initialX0 = Math.cos(initialAngle) * orbit.radius;
          const initialY0 =
            Math.sin(initialAngle) * orbit.radius * HERO_ORBIT_TILT;
          const initialX =
            initialX0 * HERO_ORBIT_COS - initialY0 * HERO_ORBIT_SIN;
          const initialY =
            initialX0 * HERO_ORBIT_SIN + initialY0 * HERO_ORBIT_COS;
          const initialDepth = Math.min(
            1,
            Math.max(0, initialY / (2 * orbit.radius) + 0.5),
          );
          const initialScale = 0.94 + initialDepth * 0.08;

          return (
            <div
              key={`${slide.id}-${item.label}`}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              className="hero-planet-card flex items-center gap-2 rounded-2xl border px-3 py-2 backdrop-blur-md"
              style={{
                transform: `translate(-50%, -50%) translate(${initialX}px, ${initialY}px) scale(${initialScale})`,
                zIndex: 20 + Math.round(initialDepth * 10),
                opacity: 0.9 + initialDepth * 0.1,
              }}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f5b74e]/20 text-[#f5b74e]">
                <item.icon className="size-4" />
              </span>
              <span className="text-[11px] font-bold text-white">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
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
              <div className="lg:col-span-6">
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
              <div className="lg:col-span-6">
                <HeroVisual slide={slide} />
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
  return (
    <section id="layanan" className="scroll-mt-24 bg-[#f5faf8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            badge="Layanan Terintegrasi"
            title="Semua layanan dalam satu portal"
            highlight="satu portal"
            description="Dirancang untuk memudahkan pekerjaan admin, guru, dan siswa tanpa berpindah-pindah aplikasi."
          />
          <div className="hidden shrink-0 md:block">
            <Link href="/auth/login" className={SECONDARY_CTA}>
              Mulai sekarang
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <StaggerChildren className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {FEATURED_SERVICES.map((service, index) => (
            <StaggerItem key={service.title}>
              <div className="relative h-full overflow-hidden rounded-3xl bg-[#071f1c] p-7 text-white shadow-xl shadow-[#0d5c52]/20">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#f5b74e]/10 blur-2xl" />
                <span className="pointer-events-none absolute right-6 top-5 text-5xl font-extrabold text-white/5">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="relative">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5b74e]/15 text-[#f5b74e]">
                    <service.icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold">{service.title}</h3>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/65">
                    {service.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <StaggerChildren className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {OTHER_SERVICES.map((service, index) => (
            <StaggerItem key={service.title}>
              <div className="group h-full rounded-2xl border border-[#d7ece6] bg-white p-6 transition hover:-translate-y-1 hover:border-[#0d9488]/40 hover:shadow-lg hover:shadow-[#0d9488]/10">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    index % 2 === 0
                      ? "bg-[#ecfdf9] text-[#0d9488]"
                      : "bg-[#fef3c7] text-[#b45309]"
                  }`}
                >
                  <service.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-sm font-bold text-[#0b2b27]">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#536360]">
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

export function Roles() {
  return (
    <section id="peran" className="scroll-mt-24 bg-[#ecfdf9]/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          badge="Peran Pengguna"
          title="Ruang kerja sesuai peran Anda"
          highlight="sesuai peran"
          description="Setiap peran mendapat tampilan dan kewenangan yang relevan, sehingga pekerjaan lebih cepat dan aman."
        />
        <StaggerChildren className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ROLES.map((role) => {
            const accent = ROLE_ACCENTS[role.accent];
            return (
              <StaggerItem key={role.key}>
                <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#d7ece6] bg-white p-6 shadow-sm">
                  <div className={`absolute inset-x-0 top-0 h-1 ${accent.bar}`} />
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${accent.glow} to-transparent blur-2xl`}
                  />
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-xl ${accent.icon}`}
                  >
                    <role.icon className="size-5" />
                  </span>
                  <h3 className="relative mt-4 text-base font-extrabold text-[#0b2b27]">
                    {role.name}
                  </h3>
                  <p className="relative mt-1 text-xs leading-relaxed text-[#536360]">
                    {role.description}
                  </p>
                  <ul className="relative mt-4 space-y-2">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs font-medium text-[#3f5a55]"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-[#0d9488]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/auth/login"
                    className={`relative mt-5 inline-flex items-center gap-1.5 text-xs font-bold transition ${accent.link}`}
                  >
                    Masuk sebagai {role.name}
                    <ChevronRight className="size-3.5" />
                  </Link>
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
          description="Tanpa instalasi tambahan. Cukup masuk dengan akun sekolah dan mulai dari halaman yang Anda butuhkan."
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
            description="Belum menemukan jawaban? Tim helpdesk sekolah siap membantu kendala akun dan akses Anda."
          />
          <FadeIn delay={0.1}>
            <div className="mt-6 rounded-2xl border border-[#0d9488]/20 bg-[#ecfdf9] p-5">
              <p className="text-sm font-bold text-[#0b2b27]">
                Masih butuh bantuan?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#536360]">
                Hubungi operator sekolah untuk bantuan aktivasi akun dan akses.
              </p>
              <Link
                href="/help"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0f766e] transition hover:text-[#0d9488]"
              >
                <LifeBuoy className="size-3.5" />
                Hubungi helpdesk
              </Link>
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
            Portal LMS SMK Mataram untuk jadwal, materi, tugas, presensi, nilai,
            dan komunikasi guru-siswa dalam satu tempat.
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
              <Link href="/#peran" className="transition hover:text-[#f5b74e]">
                Peran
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
                Panduan SSO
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

