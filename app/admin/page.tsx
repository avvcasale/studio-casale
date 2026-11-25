import Link from "next/link";
import { auth, signOut } from "@/auth";
import { db } from "@/db";
import { sentenze } from "@/db/schema";
import { count, desc } from "drizzle-orm";
import { redirect } from "next/navigation";
import { deleteSentenza } from "./actions";
import { ADMIN_PAGE_SIZE, parsePageNumber } from "@/lib/pagination";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type AdminPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    redirect("/admin/login");
  }

  const page = parsePageNumber((await searchParams).page);
  const [countResult, entries] = await Promise.all([
    db.select({ total: count() }).from(sentenze),
    db
      .select({
        id: sentenze.id,
        title: sentenze.title,
        category: sentenze.category,
        date: sentenze.date,
        slug: sentenze.slug,
      })
      .from(sentenze)
      .orderBy(desc(sentenze.date), desc(sentenze.createdAt))
      .limit(ADMIN_PAGE_SIZE)
      .offset((page - 1) * ADMIN_PAGE_SIZE),
  ]);
  const [{ total }] = countResult;
  const totalPages = Math.ceil(total / ADMIN_PAGE_SIZE);
  const lastPage = Math.max(totalPages, 1);
  if (page > lastPage) redirect(`/admin?page=${lastPage}`);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-stone-100 px-6 py-12 md:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-10 flex flex-col gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-200" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-400">
                Studio Legale Attardi
              </p>
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-light tracking-wide text-white">
              Gestione Sentenze
            </h1>
            <p className="text-xs text-stone-400 font-mono pt-1">
              Account:{" "}
              <span className="text-stone-300">{session.user.email}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/admin/sentenze/new"
              className="rounded-lg bg-blue-200/90 hover:bg-blue-200 text-stone-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-blue-200/5 hover:shadow-blue-200/15"
            >
              + Aggiungi sentenza
            </Link>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button className="rounded-lg cursor-pointer border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-stone-300 transition-all duration-300">
                Esci
              </button>
            </form>
          </div>
        </header>

        {/* Content Section */}
        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212]/70 backdrop-blur-md shadow-2xl">
          {entries.length === 0 ? (
            <div className="px-6 py-20 text-center">
              <h2 className="font-serif text-2xl font-light text-stone-200">
                Nessuna sentenza inserita
              </h2>
              <p className="mt-2 text-sm text-stone-400 font-light">
                Crea la prima sentenza usando il pulsante in alto.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {entries.map((entry) => (
                <article
                  key={entry.id}
                  className="flex flex-col gap-4 px-6 py-5 transition-colors duration-200 hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1.5">
                    <h2 className="truncate font-serif text-lg font-normal text-stone-100">
                      {entry.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-400 font-mono">
                      <span className="rounded bg-blue-200/10 px-2 py-0.5 text-[10px] uppercase font-sans font-semibold tracking-wider text-blue-200/90 border border-blue-200/20">
                        {entry.category}
                      </span>
                      <span>•</span>
                      <span>{entry.date}</span>
                      <span>•</span>
                      <span className="text-stone-500">/{entry.slug}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-4 pt-2 sm:pt-0">
                    <Link
                      href={`/admin/sentenze/${entry.id}/edit`}
                      className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-stone-300 hover:text-blue-200 hover:border-blue-200/30 transition-all duration-200"
                    >
                      Modifica
                    </Link>
                    <form action={deleteSentenza.bind(null, entry.id)}>
                      <button
                        type="submit"
                        className="rounded-md border border-red-500/20 bg-red-500/5 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200"
                      >
                        Elimina
                      </button>
                    </form>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        {totalPages > 1 && (
          <nav
            aria-label="Paginazione sentenze"
            className="mt-6 flex items-center justify-between gap-4 text-sm text-stone-300"
          >
            <Link
              href={page > 2 ? `/admin?page=${page - 1}` : "/admin"}
              aria-disabled={page === 1}
              tabIndex={page === 1 ? -1 : undefined}
              className={`rounded-md border border-white/10 px-4 py-2 transition-colors hover:bg-white/10 ${
                page === 1 ? "pointer-events-none opacity-40" : ""
              }`}
            >
              ← Precedenti
            </Link>
            <span aria-current="page">
              Pagina {page} di {totalPages}
            </span>
            <Link
              href={`/admin?page=${page + 1}`}
              aria-disabled={page === totalPages}
              tabIndex={page === totalPages ? -1 : undefined}
              className={`rounded-md border border-white/10 px-4 py-2 transition-colors hover:bg-white/10 ${
                page === totalPages ? "pointer-events-none opacity-40" : ""
              }`}
            >
              Successive →
            </Link>
          </nav>
        )}
      </div>
    </main>
  );
}
