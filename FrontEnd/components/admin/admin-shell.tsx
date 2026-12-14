"use client";

import type { ReactNode } from "react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { AdminBottomNav } from "@/components/admin/bottom-nav";
import { Sidebar } from "@/components/admin/sidebar";

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Sidebar />
      <AdminTopbar />
      <main className="w-full flex-1 px-4 pb-24 pt-16 sm:px-6 sm:pb-28 lg:pb-12 lg:pl-72">
        {children}
      </main>
      <AdminBottomNav />
    </>
  );
}
