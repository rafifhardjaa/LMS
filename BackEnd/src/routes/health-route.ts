import { Elysia } from "elysia";
import { sql } from "drizzle-orm";
import { db } from "../db";
import { storageDb } from "../db/storage";

export const healthRoute = new Elysia({ prefix: "/api/v1" }).get(
  "/health",
  async ({ status }) => {
    const startedAt = Date.now();
    try {
      await Promise.all([
        db.execute(sql`select 1`),
        storageDb.execute(sql`select 1`),
      ]);
      return status(200, {
        success: true,
        status: "ok",
        db: "ok",
        storage: "ok",
        latencyMs: Date.now() - startedAt,
      });
    } catch (error) {
      return status(503, {
        success: false,
        status: "degraded",
        message: error instanceof Error ? error.message : "health check failed",
      });
    }
  },
  {
    detail: {
      tags: ["Health"],
      summary: "Health check (DB & storage)",
      description:
        "Memeriksa koneksi ke database utama dan storage. Mengembalikan 503 bila salah satu gagal.",
      security: [],
    },
  }
);
