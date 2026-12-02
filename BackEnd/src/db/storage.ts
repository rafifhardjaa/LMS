import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./storage-schema";

const storageDatabaseUrl = process.env.STORAGE_DATABASE_URL?.trim();
if (!storageDatabaseUrl) {
  throw new Error("STORAGE_DATABASE_URL wajib diisi di environment.");
}

const client = postgres(storageDatabaseUrl);

export const storageDb = drizzle(client, { schema });
