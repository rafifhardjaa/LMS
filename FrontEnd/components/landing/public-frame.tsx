"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LandingFooter } from "./landing-content";
import { LandingNav } from "./landing-nav";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export function PublicFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);

    syncHash();
    window.addEventListener("hashchange", syncHash);
    const interval = window.setInterval(syncHash, 200);

    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!hash) return;

    let id: string;

    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }

    let attempts = 0;
    let frame = 0;

    const scrollToTarget = () => {
      const target = document.getElementById(id);

      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 96,
          behavior: "instant",
        });
        return;
      }

      if (attempts < 30) {
        attempts += 1;
        frame = requestAnimationFrame(scrollToTarget);
      }
    };

    frame = requestAnimationFrame(scrollToTarget);

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, reduceMotion]);

  return (
    <div
      id="top"
      style={{ fontFamily: plusJakartaSans.style.fontFamily }}
      className="site-scrollbar-hide min-h-screen bg-[#f5faf8] text-[#0b2b27] antialiased"
    >
      <LandingNav />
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
        >
          {children}
        </motion.div>
      </AnimatePresence>
      <LandingFooter />
    </div>
  );
}
