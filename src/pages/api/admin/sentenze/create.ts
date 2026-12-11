import { env } from "cloudflare:workers";
import { createDb } from "@/db";
import { sentenze } from "@/db/schema";
import {
  ADMIN_SESSION_COOKIE,
  requireAuthSecret,
  verifyAdminSession,
} from "@/lib/admin-session";
import { parseSentenza } from "@/lib/sentenze-form";
import type { APIContext } from "astro";

export async function POST(context: APIContext) {
  const { request, cookies, redirect } = context;
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return new Response("Forbidden", { status: 403 });
  }
  const authSecret = requireAuthSecret(env.AUTH_SECRET);
  const session = await verifyAdminSession(
    cookies.get(ADMIN_SESSION_COOKIE)?.value,
    authSecret,
  );
  if (!session) return redirect("/admin/login", 303);

  const parsed = parseSentenza(await request.formData());
  if ("error" in parsed) return redirect("/admin/sentenze/new?error=invalid", 303);

  const now = new Date();
  try {
    await createDb(env.DB)
      .insert(sentenze)
      .values({ ...parsed.data, id: crypto.randomUUID(), createdAt: now, updatedAt: now });
  } catch (error) {
    if (isUniqueViolation(error)) {
      return redirect("/admin/sentenze/new?error=slug", 303);
    }
    console.error("Errore nel salvataggio della sentenza.", error);
    return redirect("/admin/sentenze/new?error=save", 303);
  }

  return redirect("/admin", 303);
}

function isUniqueViolation(error: unknown) {
  return error instanceof Error && /UNIQUE constraint failed/i.test(error.message);
}
