import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Accesso amministratore",
  description: "Accesso riservato al pannello dello Studio Legale Casale.",
  path: "/admin/login",
  noIndex: true,
});

async function authenticate(formData: FormData) {
  "use server";

  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/admin",
    });
  } catch (error) {
    if (error instanceof AuthError && error.type === "CredentialsSignin") {
      redirect("/admin/login?error=credentials");
    }
    throw error;
  }
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-white px-6 py-16 overflow-hidden">
      {/* Background Subtle Glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A62436]/10 blur-3xl" />

      <section className="relative z-10 w-full max-w-md rounded-sm border border-[#F7F4EE]/15 bg-[#1a1717]/90 p-8 shadow-2xl backdrop-blur-xl md:p-10">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A62436]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#F7F4EE]/65">
              Studio Legale Casale
            </p>
          </div>
          <h1 className="font-serif text-2xl font-light tracking-wide text-[#F7F4EE] md:text-3xl">
            Accesso Riservato
          </h1>
        </div>

        {/* Form */}
        <form action={authenticate} className="mt-8 space-y-6">
          {error === "credentials" && (
            <p
              role="alert"
              className="rounded-sm border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
            >
              Email o password non corretti. Riprova.
            </p>
          )}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-xs font-medium uppercase tracking-wider text-[#F7F4EE]/65"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              placeholder="casale@admin.com"
              className="w-full rounded-sm border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#F7F4EE] placeholder:text-stone-500 outline-none transition-all duration-300 focus:border-[#A62436] focus:bg-white/[0.07] focus:ring-1 focus:ring-[#A62436]/40"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-xs font-medium uppercase tracking-wider text-[#F7F4EE]/65"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="••••••••"
              className="w-full rounded-sm border border-white/15 bg-white/5 px-4 py-3 text-sm text-[#F7F4EE] placeholder:text-stone-500 outline-none transition-all duration-300 focus:border-[#A62436] focus:bg-white/[0.07] focus:ring-1 focus:ring-[#A62436]/40"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-sm bg-[#A62436] px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7F4EE] transition-all duration-300 hover:bg-[#8F1D2D] hover:shadow-lg hover:shadow-[#A62436]/20 active:scale-[0.99]"
          >
            Accedi al Pannello
          </button>
        </form>

        {/* Footer info */}
        <div className="mt-8 border-t border-white/10 pt-4 text-center">
          <p className="text-[11px] font-light text-[#F7F4EE]/45">
            Sistema di gestione ad uso esclusivo del personale autorizzato.
          </p>
        </div>
      </section>
    </main>
  );
}
