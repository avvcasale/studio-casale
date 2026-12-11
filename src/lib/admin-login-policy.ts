export const ADMIN_LOGIN_MAX_ATTEMPTS = 10;
export const ADMIN_LOGIN_WINDOW_MS = 15 * 60 * 1000;
export const ADMIN_LOGIN_LOCK_MS = 15 * 60 * 1000;
export const ADMIN_LOGIN_RECORD_TTL_MS = 24 * 60 * 60 * 1000;

export function getClientIp(headers: Headers): string {
  const forwarded =
    headers.get("cf-connecting-ip") ?? headers.get("x-forwarded-for");

  if (!forwarded) return "unknown";

  const candidates = forwarded.split(",").map((value) => value.trim());
  return candidates.find(isValidIp) ?? "unknown";
}

export async function hashClientIp(ip: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(ip),
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

function isValidIp(value: string) {
  const parts = value.split(".");
  if (
    parts.length === 4 &&
    parts.every(
      (part) =>
        /^\d{1,3}$/.test(part) &&
        Number(part) >= 0 &&
        Number(part) <= 255,
    )
  ) {
    return true;
  }
  if (!value.includes(":")) return false;

  try {
    return new URL(`http://[${value}]`).hostname.startsWith("[");
  } catch {
    return false;
  }
}

export function getRetryAfterSeconds(
  blockedUntil: Date | null,
  now: Date,
): number {
  if (!blockedUntil || blockedUntil.getTime() <= now.getTime()) return 0;
  return Math.ceil((blockedUntil.getTime() - now.getTime()) / 1000);
}
