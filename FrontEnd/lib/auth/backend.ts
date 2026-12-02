import { normalizeBaseUrl } from "@/lib/config/url";

/** Base URL backend Elysia, hanya dipakai di server (route handler). */
export const BACKEND_URL = normalizeBaseUrl(
  process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL,
  "http://localhost:3000"
);

if (
  process.env.NODE_ENV === "production" &&
  /localhost|127\.0\.0\.1/.test(BACKEND_URL)
) {
  console.warn(
    "[config] BACKEND_URL menunjuk localhost di production. Set API_URL ke URL backend publik."
  );
}

/** Fetch ke backend tanpa cache — dipakai oleh route handler BFF. */
export async function backendFetch(path: string, init: RequestInit = {}) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return fetch(`${BACKEND_URL}${normalizedPath}`, {
    ...init,
    cache: "no-store",
  });
}

export async function readJson<T>(res: Response): Promise<T | null> {
  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}
