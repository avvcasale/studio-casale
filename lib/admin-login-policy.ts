import { createHmac } from "node:crypto";
import { isIP } from "node:net";

export const ADMIN_LOGIN_MAX_ATTEMPTS = 10;
export const ADMIN_LOGIN_WINDOW_MS = 15 * 60 * 1000;
export const ADMIN_LOGIN_LOCK_MS = 15 * 60 * 1000;
export const ADMIN_LOGIN_RECORD_TTL_MS = 24 * 60 * 60 * 1000;

export function getClientIp(headers: Headers): string {
  const cloudflareClientIp = headers.get("cf-connecting-ip")?.trim();
  if (cloudflareClientIp && isIP(cloudflareClientIp) !== 0) {
    return cloudflareClientIp;
  }

  const forwarded = headers.get("x-forwarded-for");
  if (!forwarded) return "unknown";

  const candidates = forwarded.split(",").map((value) => value.trim());
  return candidates.find((candidate) => isIP(candidate) !== 0) ?? "unknown";
}

export function hashClientIp(ip: string, secret: string): string {
  return createHmac("sha256", secret).update(ip).digest("hex");
}

export function getRetryAfterSeconds(
  blockedUntil: Date | null,
  now: Date,
): number {
  if (!blockedUntil || blockedUntil.getTime() <= now.getTime()) return 0;
  return Math.ceil((blockedUntil.getTime() - now.getTime()) / 1000);
}
