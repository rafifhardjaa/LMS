import type { ReactNode } from "react";

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-8 first:mt-0">
      <h2 className="text-lg font-extrabold text-[#0b2b27]">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#536360]">
        {children}
      </div>
    </section>
  );
}
