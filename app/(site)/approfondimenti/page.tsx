import Link from "next/link";
import { redirect } from "next/navigation";
import SimplePageHeader from "@/app/components/SimplePageHeader";
import SmallTitleSection from "@/app/components/SmallTitleSection";
import { PUBLIC_PAGE_SIZE, parsePageNumber } from "@/lib/pagination";
import { getSentenzePubblichePage } from "@/lib/sentenze";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Approfondimenti e sentenze",
  description:
    "Approfondimenti giuridici e analisi di sentenze a cura dello Studio Legale Casale, avvocato a Salerno.",
  path: "/approfondimenti",
});

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ApprofondimentiPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function ApprofondimentiPage({
  searchParams,
}: ApprofondimentiPageProps) {
  const page = parsePageNumber((await searchParams).page);
  const { entries, total } = await getSentenzePubblichePage(
    page,
    PUBLIC_PAGE_SIZE,
  );
  const totalPages = Math.ceil(total / PUBLIC_PAGE_SIZE);
  const lastPage = Math.max(totalPages, 1);
  if (page > lastPage) {
    redirect(
      lastPage === 1 ? "/approfondimenti" : `/approfondimenti?page=${lastPage}`,
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-neutral-950">
      <SimplePageHeader title="Approfondimenti" />

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-16">
        {/* Intro Section */}
        <div className="mb-12 max-w-5xl">
          <div className="mb-3">
            <SmallTitleSection smallTitleSection="Orientamenti e attualità giuridica" />
          </div>
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-light tracking-tight text-neutral-950 sm:text-4xl">
              Sentenze e analisi
            </h2>
            <p className="mt-4 max-w-4xl text-base font-light leading-relaxed text-neutral-700 md:text-lg text-justify">
              Una selezione ragionata dei principali orientamenti
              giurisprudenziali, analisi di sentenze rilevanti e approfondimenti
              sulle più recenti novità normative.
            </p>
          </div>
        </div>

        {/* Editorial list */}
        {entries.length === 0 ? (
          <div className="my-12 max-w-5xl rounded-sm border border-neutral-900/15 bg-white p-8 text-center sm:p-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-700 sm:text-sm">
              Gli approfondimenti saranno pubblicati a breve.
            </p>
          </div>
        ) : (
          <div className="max-w-5xl divide-y divide-neutral-900/15 border-y border-neutral-900/15">
            {entries.map((entry) => (
              <article key={entry.id}>
                <Link
                  href={`/approfondimenti/${entry.slug}`}
                  className="group block py-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A62436] sm:py-10"
                >
                  {/* Category & Date Header */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="break-all font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A62436] sm:text-xs">
                      {entry.category}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-5 bg-neutral-300"
                    />
                    <time
                      dateTime={entry.date}
                      className="shrink-0 font-mono text-[11px] font-medium text-neutral-600 sm:text-xs"
                    >
                      {formatDate(entry.date)}
                    </time>
                  </div>

                  {/* Reference / Riferimento Giurisprudenziale */}
                  {entry.referendum && (
                    <p className="mt-4 break-words font-mono text-[11px] uppercase tracking-wider text-neutral-500 sm:text-xs">
                      Ref. {entry.referendum}
                    </p>
                  )}

                  {/* Article Title */}
                  <h2 className="mt-3 break-words font-serif text-2xl font-light leading-snug text-[#121010] transition-colors group-hover:text-[#A62436] [hyphens:auto] sm:text-3xl">
                    {entry.title}
                  </h2>

                  {/* Abstract / Highlight */}
                  <p className="mt-3 line-clamp-4 max-w-4xl break-words text-base font-light leading-relaxed text-neutral-700 sm:mt-4 text-justify">
                    {entry.highlight}
                  </p>

                  {/* Article Link */}
                  <span className="mt-5 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-800 transition-colors group-hover:text-[#A62436] sm:tracking-[0.2em]">
                    <span>Leggi la sentenza</span>
                    <span
                      className="text-[#A62436] transition-transform duration-300 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </article>
            ))}
          </div>
        )}
        {totalPages > 1 && (
          <nav
            aria-label="Paginazione approfondimenti"
            className="mt-12 flex max-w-5xl items-center justify-between gap-4 text-sm text-neutral-700"
          >
            <Link
              href={
                page > 2
                  ? `/approfondimenti?page=${page - 1}`
                  : "/approfondimenti"
              }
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
              href={`/approfondimenti?page=${page + 1}`}
              aria-disabled={page === totalPages}
              tabIndex={page === totalPages ? -1 : undefined}
              className={`rounded-sm border border-neutral-900/15 px-4 py-2 transition-colors hover:border-[#A62436]/50 hover:bg-[#A62436]/5 hover:text-[#A62436] ${
                page === totalPages ? "pointer-events-none opacity-40" : ""
              }`}
            >
              Successivi →
            </Link>
          </nav>
        )}
      </section>
    </main>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("it-IT", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
