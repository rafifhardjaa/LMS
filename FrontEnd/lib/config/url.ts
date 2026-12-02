export function normalizeBaseUrl(
  raw: string | undefined,
  fallback: string
): string {
  const value = (raw ?? fallback).trim();
  const cleaned = value.replace(/\/+$/, "");
  const withoutApiSuffix = cleaned.replace(/\/api\/v1\/?$/i, "");
  return withoutApiSuffix || fallback;
}

export function toWsBase(raw: string | undefined, fallback: string): string {
  return normalizeBaseUrl(raw, fallback).replace(/^http/i, "ws");
}
