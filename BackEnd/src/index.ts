import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { swagger } from "@elysiajs/swagger";
import { jwt } from "@elysiajs/jwt";
import { usersRoute } from "./routes/users-route";
import { authRoute } from "./routes/auth-route";
import { adminUsersRoute } from "./routes/admin-users-route";
import { subjectsRoute } from "./routes/subjects-route";
import { majorsRoute } from "./routes/majors-route";
import { gradeLevelsRoute } from "./routes/grade-levels-route";
import { classesRoute } from "./routes/classes-route";
import { teacherAssignmentsRoute } from "./routes/teacher-assignments-route";
import { teachersRoute } from "./routes/teachers-route";
import { studentsRoute } from "./routes/students-route";
import { jadwalPelajaranRoute } from "./routes/jadwal-pelajaran-route";
import { courseDetailRoute } from "./routes/course-detail-route";
import { attendanceRoute } from "./routes/attendance-route";
import { academicPeriodsRoute } from "./routes/academic-periods-route";
import { gradesRoute } from "./routes/grades-route";
import { dashboardRoute } from "./routes/dashboard-route";
import { modulesRoute } from "./routes/modules-route";
import { discussionsRoute } from "./routes/discussions-route";
import { lessonsRoute } from "./routes/lessons-route";
import { enrollmentsRoute } from "./routes/enrollments-route";
import { reviewsRoute } from "./routes/reviews";
import { notificationsRoute } from "./routes/notifications";
import { progressRoute } from "./routes/progress";
import { uploadsRoute } from "./routes/uploads";
import { assignmentsRoute } from "./routes/assignments-route";
import { studentCourseRoute } from "./routes/student-course-route";
import { chatRoute } from "./routes/chat-route";
import { chatWsRoute } from "./routes/chat-ws-route";
import { healthRoute } from "./routes/health-route";

const documentation = {
  info: {
    title: "SiManis LMS API",
    version: "1.0.0",
    description: `
## SiManis — Learning Management System API

REST API untuk platform manajemen pembelajaran SMK Mataram.
Mendukung master data (jurusan, tingkatan, kelas, mapel), manajemen siswa & guru,
penugasan guru, penetapan wali kelas, jadwal pelajaran, presensi, dashboard,
course detail (pertemuan & materi), tugas/kuis beserta penilaian, modul, lesson,
enrollment, review, notifikasi, progress, dan upload file.

Referensi lengkap seluruh endpoint: \`docs/API.md\` pada repositori.

### Wali kelas
Penetapan wali kelas memakai \`PUT /api/v1/classes/:id/advisor\` (admin).
Kirim \`advisorId\` berupa UUID guru, atau \`null\` untuk melepas wali.
Satu guru hanya boleh menjadi wali satu kelas; guru non-wali tidak dapat membuka
presensi kelas tersebut.

### Autentikasi
Gunakan \`POST /api/v1/auth/login\` (identifier = email atau nomor induk) untuk mendapatkan JWT token, lalu klik tombol **Authorize 🔒** di atas dan masukkan:
\`\`\`
Bearer <token>
\`\`\`

Registrasi mandiri hanya untuk siswa dan harus cocok dengan roster sekolah.
Akun guru dibuat oleh admin melalui \`POST /api/v1/admin/users\`.

### Role
| Role  | Keterangan            |
|-------|-----------------------|
| admin | Akses penuh           |
| guru  | Buat & kelola konten  |
| siswa | Baca konten & enroll  |
    `.trim(),
    contact: {
      name: "Tim RPL SMK Mataram",
      email: "dev@smkmataram.sch.id",
    },
    license: {
      name: "MIT",
      url: "https://opensource.org/licenses/MIT",
    },
  },
  components: {
    securitySchemes: {
      BearerAuth: {
        type: "http" as const,
        scheme: "bearer" as const,
        bearerFormat: "JWT",
        description: "JWT token dari endpoint login. Format: `Bearer <token>`",
      },
    },
  },
  security: [{ BearerAuth: [] }],
  tags: [
    { name: "Health", description: "Health check server" },
    { name: "Auth", description: "Registrasi, login, profil, dan logout" },
    { name: "Admin", description: "Manajemen akun guru & siswa (admin)" },
    { name: "Subjects", description: "Manajemen mata pelajaran" },
    { name: "Majors", description: "Manajemen jurusan" },
    { name: "Grade Levels", description: "Manajemen tingkatan kelas" },
    { name: "Classes", description: "Manajemen kelas" },
    {
      name: "Teacher Assignments",
      description: "Penugasan guru ke mata pelajaran dan kelas",
    },
    { name: "Teachers", description: "Daftar guru dan beban mengajar" },
    { name: "Students", description: "Manajemen data siswa dan kelas" },
    { name: "Dashboard", description: "Statistik grafik dashboard admin" },
    {
      name: "Jadwal Pelajaran",
      description: "Sesi jadwal pelajaran dan statistik bentrok",
    },
    {
      name: "Attendance",
      description: "Tanggal presensi per kelas (wali kelas)",
    },
    {
      name: "Course Detail",
      description: "Pertemuan dan materi course per kelas",
    },
    {
      name: "Assignments",
      description: "Tugas & kuis per pertemuan beserta penilaian submission",
    },
    { name: "Modules", description: "Manajemen modul dalam mata pelajaran" },
    {
      name: "Discussions",
      description: "Diskusi dan balasan pada modul",
    },
    { name: "Lessons", description: "Manajemen lesson dalam modul" },
    { name: "Enrollments", description: "Pendaftaran siswa ke mata pelajaran" },
    { name: "Reviews", description: "Ulasan siswa terhadap mata pelajaran" },
    { name: "Notifications", description: "Notifikasi pengguna" },
    { name: "Progress", description: "Tracking progress belajar siswa" },
    { name: "Uploads", description: "Upload dan akses file" },
  ],
};

// ── CORS ─────────────────────────────────────────────────────────────
// Hanya origin frontend yang dikonfigurasi yang boleh memanggil API dari
// browser. Origin tambahan (mis. preview deployment) dapat didaftarkan
// lewat CORS_ORIGINS, dipisah koma.
const appUrl = (process.env.APP_URL ?? "http://localhost:3001").replace(
  /\/+$/,
  ""
);
const allowedOrigins = [
  ...new Set(
    [appUrl, ...(process.env.CORS_ORIGINS ?? "").split(",")]
      .map((origin) => origin.trim().replace(/\/+$/, ""))
      .filter(Boolean)
  ),
];

const jwtSecret = process.env.JWT_SECRET?.trim();
if (!jwtSecret) {
  throw new Error("JWT_SECRET wajib diisi di environment.");
}

const app = new Elysia()
  .use(cors({ origin: allowedOrigins }))
  .use(swagger({ path: "/docs", documentation }))
  .use(swagger({ path: "/swagger", documentation }))
  .use(
    jwt({
      name: "jwt",
      secret: jwtSecret,
    })
  )
  .onError(({ error, request }) => {
    // Log semua error yang tidak ditangani oleh route/middleware
    console.error(`[onError] ${request.method} ${new URL(request.url).pathname}`, error);
  })
  .get("/", () => ({ status: "ok" }), {
    detail: {
      tags: ["Health"],
      summary: "Health check",
      description: "Memastikan server berjalan. Mengembalikan { status: 'ok' }.",
      security: [],
    },
  })
  .use(healthRoute)
  .use(usersRoute)
  .use(authRoute)
  .use(adminUsersRoute)
  .use(subjectsRoute)
  .use(majorsRoute)
  .use(gradeLevelsRoute)
  .use(classesRoute)
  .use(teacherAssignmentsRoute)
  .use(teachersRoute)
  .use(jadwalPelajaranRoute)
  .use(courseDetailRoute)
  .use(assignmentsRoute)
  .use(attendanceRoute)
  .use(academicPeriodsRoute)
  .use(gradesRoute)
  .use(dashboardRoute)
  .use(studentsRoute)
  .use(modulesRoute)
  .use(discussionsRoute)
  .use(lessonsRoute)
  .use(enrollmentsRoute)
  .use(reviewsRoute)
  .use(notificationsRoute)
  .use(progressRoute)
  .use(uploadsRoute)
  .use(studentCourseRoute)
  .use(chatRoute)
  .use(chatWsRoute)
  .listen(Number(process.env.PORT) || 3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
