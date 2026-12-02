import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/landing-page";

export const metadata: Metadata = {
  title: { absolute: "SiManis — LMS SMK Mataram" },
  description:
    "Platform manajemen pembelajaran SMK Mataram: jadwal, materi, tugas, presensi, nilai, dan chat realtime dalam satu portal.",
};

export default function RootPage() {
  return <LandingPage />;
}
