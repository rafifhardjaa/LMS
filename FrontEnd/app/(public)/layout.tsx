import { PublicFrame } from "@/components/landing/public-frame";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PublicFrame>{children}</PublicFrame>;
}
