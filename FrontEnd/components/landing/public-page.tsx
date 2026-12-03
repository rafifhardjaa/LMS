import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LandingNav } from "./landing-nav";
import { LandingFooter } from "./landing-content";

interface PublicPageProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function PublicPage({
  title,
  description,
  children,
}: PublicPageProps) {
  return (
    <div
      id="top"
      className="min-h-screen bg-[#f5faf8] text-[#0b2b27]"
    >
      <LandingNav />
      <section className="relative overflow-hidden bg-[#071f1c] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#f5b74e]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#5eead4]/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 pb-14 pt-28 lg:px-12 lg:pb-16 lg:pt-32">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5eead4] transition hover:text-white"
          >
            <ArrowLeft className="size-3.5" />
            Kembali ke Beranda
          </Link>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
            {description}
          </p>
        </div>
      </section>
      <main className="mx-auto max-w-4xl px-6 py-14 lg:px-12 lg:py-16">
        {children}
      </main>
      <LandingFooter />
    </div>
  );
}
