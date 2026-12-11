import { ADMIN_SESSION_COOKIE } from "@/lib/admin-session";
import type { APIContext } from "astro";

export function POST({ request, cookies, redirect }: APIContext) {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return new Response("Forbidden", { status: 403 });
  }
  cookies.delete(ADMIN_SESSION_COOKIE, { path: "/" });
  return redirect("/", 303);
}
