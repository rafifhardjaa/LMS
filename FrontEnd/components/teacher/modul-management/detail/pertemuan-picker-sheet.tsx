"use client";

import { useState } from "react";
import moment from "moment";
import "moment/locale/id";
import { Check, ChevronDown } from "lucide-react";
import type { MeetingListItem } from "./course-sidebar";

type Accent = "teacher" | "student";

const ACCENT_STYLES: Record<
  Accent,
  { pill: string; active: string; check: string }
> = {
  teacher: {
    pill: "border-transparent bg-[#b71422] text-white",
    active: "bg-[#FFEBEB] text-[#b71422]",
    check: "text-[#b71422]",
  },
  student: {
    pill: "border-transparent bg-[#0d5c52] text-white",
    active: "bg-[#d4eee7] text-[#0d5c52]",
    check: "text-[#0d5c52]",
  },
};

function formatSheetDate(value: string): string {
  const parsed = moment(value, ["YYYY-MM-DD", "DD-MM-YYYY"]);
  return parsed.isValid() ? parsed.locale("id").format("D MMM YYYY") : value;
}

type PertemuanPickerSheetProps = {
  meetings: MeetingListItem[];
  value: string;
  onSelect: (value: string) => void;
  disabled?: boolean;
  accent?: Accent;
};

/**
 * Pengganti native select pertemuan di mobile. Daftar panjang (lebih dari 8
 * pertemuan) tampil sebagai bottom sheet, bukan menu bawaan browser.
 */
export function PertemuanPickerSheet({
  meetings,
  value,
  onSelect,
  disabled = false,
  accent = "teacher",
}: PertemuanPickerSheetProps) {
  const [open, setOpen] = useState(false);
  const styles = ACCENT_STYLES[accent];
  const selected = meetings.find((meeting) => meeting.label === value);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[12px] font-bold transition-colors disabled:opacity-50 ${
          selected
            ? styles.pill
            : "border-[#E2E8F0] bg-white text-[#475569]"
        }`}
      >
        {selected ? selected.label : "Pertemuan"}
        <ChevronDown className="size-3.5" />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label="Pilih pertemuan"
          className="fixed inset-0 z-[60] flex items-end lg:hidden"
        >
          <button
            type="button"
            aria-label="Tutup pilihan pertemuan"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-[#0d1c2e]/40"
          />
          <div className="pb-safe relative w-full rounded-t-3xl bg-white px-5 pb-5 pt-3 shadow-[0_-8px_32px_rgba(13,28,46,0.18)]">
            <div className="mx-auto h-1 w-10 rounded-full bg-[#eceef3]" />
            <h2 className="mt-3 text-[15px] font-bold text-[#181c20]">
              Pilih Pertemuan
            </h2>
            <div className="mt-2 flex max-h-[60dvh] flex-col gap-1 overflow-y-auto overscroll-contain pb-1">
              {meetings.map((meeting) => {
                const active = meeting.label === value;
                return (
                  <button
                    key={meeting.label}
                    type="button"
                    aria-current={active ? "true" : undefined}
                    onClick={() => {
                      onSelect(meeting.label);
                      setOpen(false);
                    }}
                    className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      active
                        ? styles.active
                        : "text-[#181c20] hover:bg-[#f8f9fc]"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block text-[13px] font-bold">
                        {meeting.label}
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] font-medium text-[#7c8495]">
                        {formatSheetDate(meeting.date)}
                        {meeting.title ? ` · ${meeting.title}` : ""}
                      </span>
                    </span>
                    {active ? (
                      <Check className={`size-4 shrink-0 ${styles.check}`} />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
