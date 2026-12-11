import Link from "next/link";
import { auth, signOut } from "@/auth";
import { getDb } from "@/db";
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
  const db = getDb();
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
    <main className="min-h-screen bg-white px-6 py-12 text-[#121010] md:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-10 flex flex-col gap-6 border-b border-neutral-900/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A62436]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-neutral-600">
                Studio Legale Casale
              </p>
            </div>
            <h1 className="font-serif text-3xl font-light tracking-wide text-[#121010] md:text-4xl">
              Gestione Sentenze
            </h1>
            <p className="pt-1 font-mono text-xs text-neutral-500">
              Account:{" "}
              <span className="text-neutral-800">{session.user.email}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/admin/sentenze/new"
              className="rounded-sm bg-[#A62436] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F7F4EE] shadow-lg shadow-[#A62436]/10 transition-all duration-300 hover:bg-[#8F1D2D] hover:shadow-[#A62436]/20"
            >
              + Aggiungi sentenza
            </Link>
            <Link
              href="/approfondimenti"
              className="rounded-sm border border-neutral-900/15 bg-white px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-neutral-700 transition-all duration-300 hover:border-[#A62436]/50 hover:bg-[#A62436]/5 hover:text-[#A62436]"
            >
              Vedi approfondimenti
            </Link>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button className="cursor-pointer rounded-sm border border-neutral-900/15 bg-white px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-neutral-700 transition-all duration-300 hover:border-[#A62436]/50 hover:bg-[#A62436]/5 hover:text-[#A62436]">
                Esci
              </button>
            </form>
          </div>
        </header>

        {/* Content Section */}
        <section className="overflow-hidden rounded-sm border border-neutral-900/15 bg-white shadow-sm">
          {entries.length === 0 ? (
            <div className="px-6 py-20 text-center">
              <h2 className="font-serif text-2xl font-light text-[#121010]">
                Nessuna sentenza inserita
              </h2>
              <p className="mt-2 text-sm font-light text-neutral-600">
                Crea la prima sentenza usando il pulsante in alto.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-neutral-900/10">
              {entries.map((entry) => (
                <article
                  key={entry.id}
                  className="flex flex-col gap-4 px-6 py-5 transition-colors duration-200 hover:bg-neutral-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1.5">
                    <h2 className="truncate font-serif text-lg font-normal text-[#121010]">
                      {entry.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-500">
                      <span className="rounded-sm border border-[#A62436]/25 bg-[#A62436]/5 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[#A62436]">
                        {entry.category}
                      </span>
                      <span>•</span>
                      <span>{entry.date}</span>
                      <span>•</span>
                      <span className="text-neutral-400">/{entry.slug}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-4 pt-2 sm:pt-0">
                    <Link
                      href={`/admin/sentenze/${entry.id}/edit`}
                      className="rounded-sm border border-neutral-900/15 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition-all duration-200 hover:border-[#A62436]/50 hover:text-[#A62436]"
                    >
                      Modifica
                    </Link>
                    <form action={deleteSentenza.bind(null, entry.id)}>
                      <button
                        type="submit"
                        className="rounded-sm border border-red-400/25 bg-red-400/5 px-3 py-1.5 text-xs font-medium text-red-300 transition-all duration-200 hover:bg-red-400/10 hover:text-red-200"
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
            className="mt-6 flex items-center justify-between gap-4 text-sm text-neutral-700"
          >
            <Link
              href={page > 2 ? `/admin?page=${page - 1}` : "/admin"}
              aria-disabled={page === 1}
              tabIndex={page === 1 ? -1 : undefined}
              className={`rounded-sm border border-neutral-900/15 px-4 py-2 transition-colors hover:border-[#A62436]/50 hover:bg-[#A62436]/5 hover:text-[#A62436] ${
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
              className={`rounded-sm border border-neutral-900/15 px-4 py-2 transition-colors hover:border-[#A62436]/50 hover:bg-[#A62436]/5 hover:text-[#A62436] ${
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
