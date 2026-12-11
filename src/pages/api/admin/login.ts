import { env } from "cloudflare:workers";
import { createDb } from "@/db";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE,
  createAdminSession,
  requireAuthSecret,
} from "@/lib/admin-session";
import {
  clearAdminLoginAttempts,
  reserveAdminLoginAttempt,
} from "@/lib/admin-login-rate-limit";
import { authenticateAdmin } from "@/lib/authenticate-admin";
import { getClientIp, hashClientIp } from "@/lib/admin-login-policy";
import type { APIContext } from "astro";

export async function POST(context: APIContext) {
  const { request, redirect, cookies } = context;
  if (!isSameOrigin(request)) return new Response("Forbidden", { status: 403 });
  const authSecret = requireAuthSecret(env.AUTH_SECRET);
  if (!env.ADMIN_EMAIL) throw new Error("ADMIN_EMAIL non è impostata nell'ambiente.");

  const db = createDb(env.DB);
  const rateLimitKey = await hashClientIp(getClientIp(request.headers), authSecret);
  const rateLimit = await reserveAdminLoginAttempt(db, rateLimitKey);
  if (!rateLimit.allowed) return redirect("/admin/login?error=locked", 303);

  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");
  if (typeof email !== "string" || typeof password !== "string") {
    return redirect("/admin/login?error=credentials", 303);
  }

  const admin = await authenticateAdmin(db, env.ADMIN_EMAIL, email, password);
  if (!admin) return redirect("/admin/login?error=credentials", 303);
  await clearAdminLoginAttempts(db, rateLimitKey);

  const token = await createAdminSession(admin, authSecret);
  cookies.set(ADMIN_SESSION_COOKIE, token, {
    path: "/",
    httpOnly: true,
    secure: new URL(request.url).protocol === "https:",
    sameSite: "lax",
    maxAge: ADMIN_SESSION_MAX_AGE,
  });
  return redirect("/admin", 303);
}

function isSameOrigin(request: Request) {
  return request.headers.get("origin") === new URL(request.url).origin;
}
