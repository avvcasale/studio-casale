import { env } from "cloudflare:workers";
import { createDb } from "@/db";
import { sentenze } from "@/db/schema";
import {
  ADMIN_SESSION_COOKIE,
  requireAuthSecret,
  verifyAdminSession,
} from "@/lib/admin-session";
import { eq } from "drizzle-orm";
import type { APIContext } from "astro";

export async function POST(context: APIContext<{ id?: string }>) {
  const { request, cookies, params, redirect } = context;
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return new Response("Forbidden", { status: 403 });
  }
  const authSecret = requireAuthSecret(env.AUTH_SECRET);
  const session = await verifyAdminSession(
    cookies.get(ADMIN_SESSION_COOKIE)?.value,
    authSecret,
  );
  if (!session) return redirect("/admin/login", 303);

  const id = params.id ?? "";
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return new Response("Not found", { status: 404 });
  }
  await createDb(env.DB).delete(sentenze).where(eq(sentenze.id, id));
  return redirect("/admin", 303);
}
