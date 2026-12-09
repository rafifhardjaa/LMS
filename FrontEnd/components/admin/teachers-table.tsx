"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { masterDataApi } from "@/lib/api/master-data";
import { Subject, TeacherSummary } from "@/lib/api/master-data";
import { SearchableDropdown, type JurusanOption } from "@/components/admin/searchable-dropdown";
import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Search,
  UserPlus,
  UserRoundCheck,
} from "lucide-react";

function teacherGrades(classrooms: string | null): string[] {
  const grades = new Set<string>();
  for (const name of (classrooms ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)) {
    if (name.startsWith("XII ")) grades.add("XII");
    else if (name.startsWith("XI ")) grades.add("XI");
    else if (name.startsWith("X ")) grades.add("X");
  }
  return [...grades];
}

function matchesLoadFilter(scheduleCount: number, filter: string): boolean {
  switch (filter) {
    case "lte10":
      return scheduleCount <= 10;
    case "11-20":
      return scheduleCount >= 11 && scheduleCount <= 20;
    case "21-30":
      return scheduleCount >= 21 && scheduleCount <= 30;
    case "gt30":
      return scheduleCount > 30;
    default:
      return true;
  }
}

function teacherMajors(
  classrooms: string | null,
  majorNameToCode: Record<string, string>
): string[] {
  const majors = new Set<string>();
  for (const name of (classrooms ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)) {
    const parts = name.split(" ");
    const majorLabel =
      parts.length >= 3 ? parts.slice(1, -1).join(" ") : parts.slice(1).join(" ");
    if (!majorLabel) continue;
    majors.add(majorNameToCode[majorLabel] ?? majorLabel);
  }
  return [...majors];
}

type TeachersTableProps = {
  isAdmin: boolean;
  onTeacherAdded?: () => void;
  onAddTeacher: () => void;
  onPlacement: () => void;
};

export function TeachersTable({
  onAddTeacher,
  onPlacement,
}: TeachersTableProps) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [fieldFilter, setFieldFilter] = useState("");
  const [gradeFilter, setGradeFilter] = useState("");
  const [loadFilter, setLoadFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [page, setPage] = useState(1);
  const [teachers, setTeachers] = useState<TeacherSummary[]>([]);
  const [allSubjects, setAllSubjects] = useState<Subject[]>([]);
  const subjectsLoadedRef = useRef(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fetchNonce, setFetchNonce] = useState(0);
  const debouncedQueryRef = useRef("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (debouncedQueryRef.current === query) return;

      debouncedQueryRef.current = query;
      setDebouncedQuery(query);
      setLoading(true);
      setError(null);
    }, 250);

    return () => {
      window.clearTimeout(timer);
    };
  }, [query]);

  useEffect(() => {
    let active = true;

    const run = async () => {
      try {
        const res = await masterDataApi.teachers.list(
          debouncedQuery || undefined,
          statusFilter || undefined,
        );

        if (!active) return;

        if (res.error) {
          throw new Error(
            (res.error as { message?: string }).message ?? "Gagal memuat guru",
          );
        }

        setTeachers(res.data?.data ?? []);
        setError(null);

        if (!subjectsLoadedRef.current) {
          const subjectRes = await masterDataApi.subjects.list();
          if (!active) return;

          if (!subjectRes.error) {
            subjectsLoadedRef.current = true;
            setAllSubjects(subjectRes.data?.data ?? []);
          }
        }
      } catch (e) {
        if (!active) return;
        setError(e instanceof Error ? e.message : "Gagal memuat guru");
      } finally {
        if (active) setLoading(false);
      }
    };

    void run();

    return () => {
      active = false;
    };
  }, [debouncedQuery, statusFilter, fetchNonce]);

  const majorNameToCode = useMemo(() => {
    const map: Record<string, string> = {};
    for (const subject of allSubjects) {
      if (subject.majorCode && subject.majorName) {
        map[subject.majorName] = subject.majorCode;
      }
    }
    return map;
  }, [allSubjects]);

  const subjectOptions: JurusanOption[] = useMemo(() => {
    const names = allSubjects.length
      ? allSubjects
          .filter(
            (s) =>
              (!fieldFilter || s.majorCode === fieldFilter || s.majorCode === null) &&
              (!gradeFilter || s.gradeCode === gradeFilter)
          )
          .map((s) => s.name)
      : teachers
          .flatMap((t) => (t.subjects ?? "").split(","))
          .map((name) => name.trim())
          .filter(Boolean);
    return [
      { value: "", label: "Semua Mapel" },
      ...[...new Set(names)].filter(Boolean).sort().map((name) => ({ value: name, label: name })),
    ];
  }, [allSubjects, teachers, fieldFilter, gradeFilter]);

  const effectiveSubjectFilter = subjectOptions.some((option) => option.value === subjectFilter)
    ? subjectFilter
    : "";

  const rows = useMemo(() => teachers.filter((t) => {
    const q = debouncedQuery.trim().toLowerCase();
    const subjectQuery = effectiveSubjectFilter.trim().toLowerCase();
    return (!q || [t.fullName, t.nomorInduk, t.kodeGuru, t.email].some((v) => (v ?? "").toLowerCase().includes(q)))
      && (!statusFilter || (t.isActive ? "Aktif" : "Nonaktif") === statusFilter)
      && (!fieldFilter || teacherMajors(t.classrooms, majorNameToCode).includes(fieldFilter))
      && (!gradeFilter || teacherGrades(t.classrooms).includes(gradeFilter))
      && matchesLoadFilter(t.scheduleCount, loadFilter)
      && (!subjectQuery || (t.subjects ?? "").toLowerCase().includes(subjectQuery));
  }), [teachers, debouncedQuery, statusFilter, fieldFilter, gradeFilter, loadFilter, effectiveSubjectFilter, majorNameToCode]);

  const pageSize = 10;
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const paged = rows.slice((page - 1) * pageSize, page * pageSize);

  const reset = () => {
    setQuery("");
    setDebouncedQuery("");
    debouncedQueryRef.current = "";
    setStatusFilter("");
    setFieldFilter("");
    setGradeFilter("");
    setLoadFilter("");
    setSubjectFilter("");
    setPage(1);
    setError(null);
    setLoading(true);
    setFetchNonce((nonce) => nonce + 1);
  };

  const statusOptions: JurusanOption[] = [
    { value: "", label: "Semua Status" },
    { value: "Aktif", label: "Aktif" },
    { value: "Nonaktif", label: "Nonaktif" },
  ];
  const fieldOptions: JurusanOption[] = [
    { value: "", label: "Semua Bidang" },
    ...[...new Set(teachers.map((t) => t.majorCode).filter(Boolean))].map((code) => ({ value: code as string, label: code as string })),
  ];
  const gradeOptions: JurusanOption[] = [
    { value: "", label: "Semua Tingkat" },
    { value: "X", label: "Kelas X" },
    { value: "XI", label: "Kelas XI" },
    { value: "XII", label: "Kelas XII" },
  ];
  const loadOptions: JurusanOption[] = [
    { value: "", label: "Semua Beban" },
    { value: "lte10", label: "≤ 10 sesi/mgg" },
    { value: "11-20", label: "11–20 sesi/mgg" },
    { value: "21-30", label: "21–30 sesi/mgg" },
    { value: "gt30", label: "> 30 sesi/mgg" },
  ];

  return (
    <section className="overflow-hidden rounded-2xl border border-[#e0e2e7] bg-white shadow-[0_1px_1px_rgba(0,0,0,0.03)]">
      <div className="flex flex-col gap-3 border-b border-[#eceef3] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-bold text-[#181c20]">Daftar Pendidik & Pengampu</h2>
          <span className="rounded-full bg-[#e5deff] px-2.5 py-1 text-[11px] font-semibold text-[#4331a8]">{loading ? "Memuat data…" : `Total ${rows.length} Guru`}</span>
          {error ? (
            <span className="text-[11px] font-semibold text-[#b91c1c]">{error}</span>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <motion.button
            type="button"
            onClick={onPlacement}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#e0e2e7] bg-white px-4 text-sm font-semibold text-[#181c20] shadow-[0_1px_1px_rgba(0,0,0,0.05)] hover:bg-[#f8f9fc]"
          >
            <UserRoundCheck className="size-4 text-[#6c5dd3]" /> Penempatan
          </motion.button>
          <motion.button
            type="button"
            onClick={onAddTeacher}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#6c5dd3] px-5 text-sm font-semibold text-white shadow-[0_6px_14px_-2px_rgba(108,93,211,0.35)] hover:bg-[#5343b9]"
          >
            <UserPlus className="size-4" /> + Tambah Guru Baru
          </motion.button>
        </div>
      </div>
      <div className="flex flex-col gap-3 border-b border-[#eceef3] px-5 py-4 md:flex-row md:flex-wrap md:items-center">
        <label className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-[#787584]" aria-hidden="true" />
          <input aria-label="Cari guru" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); setError(null); }} placeholder="Cari nama guru, kode guru, NIP, atau email..." className="h-11 w-full rounded-full bg-[#f1f4f9] pl-10 pr-4 text-sm text-[#181c20] outline-none placeholder:text-[#787584] focus:ring-2 focus:ring-[#6c5dd3]/30" />
        </label>
        <div className="w-full shrink-0 md:w-[190px]">
          <SearchableDropdown value={fieldFilter} onChange={(v) => { setFieldFilter(v); setPage(1); }} options={fieldOptions} label="Semua Bidang" />
        </div>
        <div className="w-full shrink-0 md:w-[190px]">
          <SearchableDropdown value={gradeFilter} onChange={(v) => { setGradeFilter(v); setPage(1); }} options={gradeOptions} label="Semua Tingkat" />
        </div>
        <div className="w-full shrink-0 md:w-[190px]">
          <SearchableDropdown value={loadFilter} onChange={(v) => { setLoadFilter(v); setPage(1); }} options={loadOptions} label="Semua Beban" />
        </div>
        <div className="w-full shrink-0 md:w-[190px]">
          <SearchableDropdown value={subjectFilter} onChange={(v) => { setSubjectFilter(v); setPage(1); }} options={subjectOptions} label="Semua Mapel" />
        </div>
        <div className="w-full shrink-0 md:w-[190px]">
          <SearchableDropdown value={statusFilter} onChange={(v) => { setStatusFilter(v); setPage(1); setLoading(true); setError(null); }} options={statusOptions} label="Semua Status" />
        </div>
        <button type="button" onClick={reset} aria-label="Reset filter" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f1f4f9] text-[#4e566c] hover:bg-[#e5deff] hover:text-[#6c5dd3]"><RefreshCw className="size-[18px]" /></button>
      </div>
      <div className="flex flex-col gap-2.5 p-3 sm:p-4 lg:hidden max-h-[476px] overflow-y-auto">
          {paged.map((teacher) => (
            <div
              key={teacher.id}
              className="rounded-2xl border border-[#eceef3] bg-white p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="min-w-0 truncate text-sm font-semibold text-[#181c20]">
                  {teacher.fullName}
                </p>
                <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium ${teacher.isActive ? "bg-[#ecfdf5] text-[#047857]" : "bg-[#fff7ed] text-[#b45309]"}`}>
                  <span className="size-1.5 rounded-full bg-current" />
                  {teacher.isActive ? "Aktif" : "Nonaktif"}
                </span>
              </div>
              <p className="mt-0.5 truncate text-[11px] font-semibold tracking-wide text-[#4331a8]">
                {teacher.kodeGuru ?? "—"}
                <span className="font-medium text-[#787584]"> • NIP {teacher.nomorInduk ?? "—"}</span>
              </p>
              <p className="mt-1 truncate text-xs text-[#4e566c]">
                {teacher.majorName ?? "—"} • {teacher.classCount} kelas •{" "}
                {teacher.scheduleCount} sesi
              </p>
              <p className="truncate text-[11px] text-[#787584]">
                {teacher.email ?? "—"}
              </p>
            </div>
          ))}
          {!paged.length ? (
            <p className="px-4 py-10 text-center text-sm text-[#787584]">
              Tidak ada guru yang cocok dengan filter.
            </p>
          ) : null}
        </div>

        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-[#f8f9fc] text-[10px] font-semibold uppercase tracking-wide text-[#4e566c]">
              <tr><th className="px-5 py-3">Nama</th><th className="px-5 py-3">Kode Guru</th><th className="px-5 py-3">Email</th><th className="px-5 py-3">NIP</th><th className="px-5 py-3">Jurusan</th><th className="px-5 py-3">Kelas</th><th className="px-5 py-3">Jam/Mgg</th><th className="px-5 py-3">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-[#eceef3]">
              {paged.map((teacher) => (
                <tr key={teacher.id} className="align-middle hover:bg-[#fbfcfd]">
                  <td className="px-5 py-4 text-sm font-medium text-[#181c20]">{teacher.fullName}</td>
                  <td className="px-5 py-4 text-xs font-semibold tracking-wide text-[#4331a8]">{teacher.kodeGuru ?? "—"}</td>
                  <td className="px-5 py-4 text-sm font-medium text-[#181c20]">{teacher.email ?? "—"}</td>
                  <td className="px-5 py-4 text-sm font-medium text-[#181c20]">{teacher.nomorInduk ?? "—"}</td>
                  <td className="px-5 py-4 text-sm font-medium text-[#181c20]">{teacher.majorName ?? "—"}</td>
                  <td className="px-5 py-4" title={teacher.classrooms ?? undefined}>
                    <span className="text-sm font-semibold text-[#181c20]">{teacher.classCount}</span>
                    <span className="ml-1 text-[10px] text-[#787584]">kelas</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm font-semibold text-[#181c20]">{teacher.scheduleCount}</span>
                    <span className="ml-1 text-[10px] text-[#787584]">sesi</span>
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-[#181c20]"><span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium ${teacher.isActive ? "bg-[#ecfdf5] text-[#047857]" : "bg-[#fff7ed] text-[#b45309]"}`}><span className="size-1.5 rounded-full bg-current" />{teacher.isActive ? "Aktif" : "Nonaktif"}</span></td>
                </tr>
              ))}
              {!paged.length && <tr><td colSpan={8} className="px-5 py-12 text-center text-sm text-[#787584]">Tidak ada guru yang cocok dengan filter.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-2 border-t border-[#eceef3] px-5 py-3 text-[11px] text-[#787584] sm:flex-row sm:items-center sm:justify-between">
          <span>Halaman {page} dari {pageCount}</span>
          <nav aria-label="Paginasi guru" className="flex items-center gap-2">
            <button type="button" aria-label="Halaman sebelumnya" disabled={page <= 1} onClick={() => setPage(page - 1)} className="flex size-8 items-center justify-center rounded-full text-[#787584] hover:bg-[#f1f4f9] disabled:opacity-40"><ChevronLeft className="size-4" /></button>
            <label className="flex items-center gap-2">
              <span className="sr-only">Nomor halaman</span>
              <input
                type="number"
                min={1}
                max={pageCount}
                value={page}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  if (!Number.isFinite(next)) return;
                  setPage(Math.min(pageCount, Math.max(1, Math.round(next))));
                }}
                className="h-8 w-16 rounded-full border border-[#e0e2e7] bg-white px-3 text-center text-[11px] font-semibold text-[#4e566c] outline-none focus:ring-2 focus:ring-[#6c5dd3]/30"
              />
            </label>
            <button type="button" aria-label="Halaman berikutnya" disabled={page >= pageCount} onClick={() => setPage(page + 1)} className="flex size-8 items-center justify-center rounded-full text-[#4e566c] hover:bg-[#f1f4f9] disabled:opacity-40"><ChevronRight className="size-4" /></button>
          </nav>
        </div>
    </section>
  );
}
