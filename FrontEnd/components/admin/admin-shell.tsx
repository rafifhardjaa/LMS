"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { Sidebar } from "@/components/admin/sidebar";

export function AdminShell({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <>
      <Sidebar />
      <AdminTopbar onMenuClick={() => setDrawerOpen(true)} />
      <main className="w-full flex-1 px-4 pb-8 pt-16 sm:px-6 sm:pb-12 lg:pl-72">
        {children}
      </main>

      <AnimatePresence>
        {drawerOpen ? (
          <motion.div
            key="admin-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] lg:hidden"
            role="dialog"
            aria-label="Menu navigasi admin"
          >
            <button
              type="button"
              aria-label="Tutup menu navigasi"
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-[#181c20]/40"
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-0 h-full"
            >
              <Sidebar mobileDrawer />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup menu navigasi"
                className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-[#f4f2ff] text-[#181c20] transition hover:bg-[#e5deff]"
              >
                <X className="size-4" />
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
