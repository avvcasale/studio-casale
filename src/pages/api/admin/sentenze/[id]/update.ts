import { env } from "cloudflare:workers";
import { createDb } from "@/db";
import { sentenze } from "@/db/schema";
import {
  ADMIN_SESSION_COOKIE,
  requireAuthSecret,
  verifyAdminSession,
} from "@/lib/admin-session";
import { parseSentenza } from "@/lib/sentenze-form";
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
  const editPath = `/admin/sentenze/${encodeURIComponent(id)}/edit`;
  if (!isUuid(id)) return new Response("Not found", { status: 404 });

  const parsed = parseSentenza(await request.formData());
  if ("error" in parsed) return redirect(`${editPath}?error=invalid`, 303);

  try {
    const updated = await createDb(env.DB)
      .update(sentenze)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(sentenze.id, id))
      .returning({ id: sentenze.id });
    if (!updated.length) return new Response("Not found", { status: 404 });
  } catch (error) {
    if (error instanceof Error && /UNIQUE constraint failed/i.test(error.message)) {
      return redirect(`${editPath}?error=slug`, 303);
    }
    console.error("Errore nell'aggiornamento della sentenza.", error);
    return redirect(`${editPath}?error=save`, 303);
  }

  return redirect("/admin", 303);
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
