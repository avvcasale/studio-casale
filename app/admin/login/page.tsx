import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Accesso amministratore",
  description: "Accesso riservato al pannello dello Studio Legale Attardi.",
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
    <main className="relative flex min-h-screen items-center justify-center bg-[#0a0a0a] px-6 py-16 overflow-hidden">
      {/* Background Subtle Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-200/5 rounded-full blur-3xl pointer-events-none" />

      <section className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-[#121212]/80 backdrop-blur-xl p-8 md:p-10 shadow-2xl">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-200" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-400">
              Studio Legale Attardi
            </p>
          </div>
          <h1 className="font-serif text-2xl md:text-3xl font-light tracking-wide text-stone-100">
            Accesso Riservato
          </h1>
        </div>

        {/* Form */}
        <form action={authenticate} className="mt-8 space-y-6">
          {error === "credentials" && (
            <p
              role="alert"
              className="rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
            >
              Email o password non corretti. Riprova.
            </p>
          )}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-xs uppercase tracking-wider font-medium text-stone-400"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              placeholder="nome@attardilex.it"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-stone-100 placeholder-stone-600 outline-none transition-all duration-300 focus:border-blue-200/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-blue-200/30"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-xs uppercase tracking-wider font-medium text-stone-400"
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
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-stone-100 placeholder-stone-600 outline-none transition-all duration-300 focus:border-blue-200/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-blue-200/30"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-200/90 hover:bg-blue-200 text-stone-950 px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-lg hover:shadow-blue-200/10 cursor-pointer active:scale-[0.99]"
          >
            Accedi al Pannello
          </button>
        </form>

        {/* Footer info */}
        <div className="mt-8 border-t border-white/5 pt-4 text-center">
          <p className="text-[11px] text-stone-500 font-light">
            Sistema di gestione ad uso esclusivo del personale autorizzato.
          </p>
        </div>
      </section>
    </main>
  );
}
