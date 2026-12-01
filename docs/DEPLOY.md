# Deploy SiManis LMS — Full Gratis (Vercel + Render + Neon)

Arsitektur: **FE Vercel** · **BE Render (Docker/Bun)** · **DB #1 Neon** (`simanis`) · **DB #2 Neon** (`storage_simanis`) · email `MAIL_DEV`.

> Region: Singapura untuk semua layanan.

---

## 1. Neon (dua project)

1. Buat **dua project** Neon di region Singapura:
   - Project **#1** untuk `simanis`
   - Project **#2** untuk `storage_simanis`
2. Dari tiap project ambil connection string:
   - **Pooled** → untuk aplikasi (`DATABASE_URL`, `STORAGE_DATABASE_URL`)
   - **Direct** → untuk restore/migrasi
3. Format DSN: `postgresql://USER:PASS@HOST/DB?sslmode=require`

---

## 2. Restore data dari dump

Gunakan file backup terbaru di `BackEnd/backups/`:

- `simanis-20261128-220445.dump`
- `storage_simanis-20261128-220445.dump`

`pg_restore` Windows v17 dapat membaca arsip v16. Restore memakai koneksi **direct**.

```powershell
pg_restore --no-owner --no-privileges --clean --if-exists `
  --dbname "<NEON_SIMANIS_DIRECT_DSN>" `
  "BackEnd/backups/simanis-20261128-220445.dump"

pg_restore --no-owner --no-privileges --clean --if-exists `
  --dbname "<NEON_STORAGE_DIRECT_DSN>" `
  "BackEnd/backups/storage_simanis-20261128-220445.dump"
```

Verifikasi:

```powershell
psql "<NEON_SIMANIS_DIRECT_DSN>" -c "select count(*) from information_schema.tables where table_schema='public';"
psql "<NEON_STORAGE_DIRECT_DSN>" -c "select table_schema, count(*) from information_schema.tables where table_schema not in ('pg_catalog','information_schema') group by 1 order by 1;"
```

> Alternatif DB kosong: jalankan `bun run db:migrate` lalu `bun run seed` dengan env yang menunjuk ke Neon.

---

## 3. Backend → Render

Blueprint `render.yaml` sudah tersedia di root repo (web service Docker, region Singapore, plan Free).

1. Di Render: **New → Blueprint**, hubungkan repo.
2. Isi env yang ditandai `sync: false`:
   - `DATABASE_URL` → Neon #1 pooled
   - `STORAGE_DATABASE_URL` → Neon #2 pooled
   - `APP_URL` → URL Vercel (lihat langkah 5)
   - `CORS_ORIGINS` → URL Vercel (lihat langkah 5)
3. `JWT_SECRET` dibuat otomatis (`generateValue`). `MAIL_DEV=true` dan `NODE_ENV=production` sudah diisi.
4. Deploy. Pastikan hanya **1 instance** (state WebSocket ada di memori).

Tanpa Blueprint: buat **Web Service** manual, runtime **Docker**, Dockerfile `BackEnd/Dockerfile`, context `BackEnd`, region Singapore, plan Free.

---

## 4. Frontend → Vercel

1. Import repo, lalu set **Root Directory** = `FrontEnd` (casing sesuai repo di git).
2. Framework: Next.js (auto). Set **Functions Region = Singapore (sin1)** di Project Settings.
3. Set Environment Variables (Production):
   - `API_URL` = `https://<host-be>`
   - `NEXT_PUBLIC_API_URL` = `https://<host-be>`
   - `NEXT_PUBLIC_WS_URL` = `wss://<host-be>`
4. **Penting:** `NEXT_PUBLIC_*` di-bake saat build. Set sebelum deploy; redeploy jika berubah.

---

## 5. Sinkronkan domain

Setelah URL Vercel diketahui (mis. `https://lms-xxx.vercel.app`):

1. Di Render, set `APP_URL` dan `CORS_ORIGINS` ke URL tersebut.
2. Redeploy backend.
3. Jika domain berubah, ulangi langkah ini.

---

## 6. Smoke test

1. Login `admin@simanis.com` / `password123`, lalu guru & siswa.
2. Buka dashboard (REST via BFF) — pastikan data tampil.
3. Buka chat — pastikan WebSocket tersambung (`wss://`).
4. Upload file < batas (lihat catatan).

---

## Checklist env

**Backend (Render)**

| Key | Nilai |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | Neon #1 pooled DSN |
| `STORAGE_DATABASE_URL` | Neon #2 pooled DSN |
| `JWT_SECRET` | acak (auto-generated) |
| `APP_URL` | URL Vercel |
| `CORS_ORIGINS` | URL Vercel |
| `MAIL_DEV` | `true` |
| `PORT` | diisi otomatis oleh Render |

**Frontend (Vercel)**

| Key | Nilai |
|---|---|
| `API_URL` | `https://<host-be>` (server-side) |
| `NEXT_PUBLIC_API_URL` | `https://<host-be>` |
| `NEXT_PUBLIC_WS_URL` | `wss://<host-be>` |

---

## Batasan & catatan

- **Upload**: kode membatasi **4,5 MB**. Vercel membatasi body function ±4,5 MB **termasuk overhead multipart**, jadi file yang lolos praktis ±4,3–4,4 MB. Jika sering ditolak, turunkan ke 4 MB.
- **Render Free**: sleep setelah 15 menit tanpa trafik → cold start ±1 menit; RAM 512 MB.
- **Neon Free**: 1 GB/project, 100 CU-jam/bulan; koneksi pool backend dapat menahan compute tetap aktif. Render yang sleep membantu Neon ikut sleep.
- **WebSocket**: hanya 1 instance backend (tanpa Redis/sticky jangan scale horizontal).
- **Email**: `MAIL_DEV=true` → tautan aktivasi/reset hanya muncul di log Render.
- **Vercel Hobby**: hanya untuk pemakaian non-komersial.
- **Keamanan**: jangan commit env/secrets. `JWT_SECRET` production harus baru dan acak.
