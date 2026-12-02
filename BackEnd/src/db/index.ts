import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL?.trim();
if (!databaseUrl) {
  throw new Error("DATABASE_URL wajib diisi di environment.");
}

const client = postgres(databaseUrl);

export const db = drizzle(client, { schema });
