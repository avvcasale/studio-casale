import Link from "next/link";
import SimplePageHeader from "@/app/components/SimplePageHeader";
import SmallTitleSection from "@/app/components/SmallTitleSection";
import { getSentenzePubbliche } from "@/lib/sentenze";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Approfondimenti e sentenze",
  description:
    "Approfondimenti giuridici e analisi di sentenze a cura dello Studio Legale Casale, avvocato a Salerno.",
  path: "/approfondimenti",
});

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function ApprofondimentiPage() {
  const entries = await getSentenzePubbliche();

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-neutral-950">
      <SimplePageHeader title="Approfondimenti" />

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-0">
        {/* Intro Section */}
        <div className="mb-12 max-w-5xl">
          <div className="mb-3">
            <SmallTitleSection smallTitleSection="Orientamenti e attualità giuridica" />
          </div>
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-light tracking-tight text-neutral-950 sm:text-4xl">
              Sentenze e analisi
            </h2>
            <p className="mt-4 max-w-4xl text-base font-light leading-relaxed text-neutral-700 md:text-lg">
              Una selezione ragionata dei principali orientamenti
              giurisprudenziali, analisi di sentenze rilevanti e approfondimenti
              sulle più recenti novità normative.
            </p>
          </div>
        </div>

        {/* List / Grid Section */}
        {entries.length === 0 ? (
          <div className="my-12 rounded-sm border border-neutral-900/15 bg-white p-8 text-center sm:p-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-700 sm:text-sm">
              Gli approfondimenti saranno pubblicati a breve.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            {entries.map((entry) => (
              <Link
                key={entry.id}
                href={`/approfondimenti/${entry.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-neutral-900/15 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#A62436] hover:shadow-xl hover:shadow-[#A62436]/8 sm:p-8"
              >
                {/* Top Border Accent on Hover */}
                <div className="absolute left-0 right-0 top-0 h-[2px] bg-[#A62436] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div>
                  {/* Category & Date Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-900/10 pb-3 sm:pb-4">
                    <span className="break-all font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A62436] sm:text-xs">
                      {entry.category}
                    </span>
                    <time
                      dateTime={entry.date}
                      className="shrink-0 font-mono text-[11px] font-medium text-neutral-600 sm:text-xs"
                    >
                      {formatDate(entry.date)}
                    </time>
                  </div>

                  {/* Reference / Riferimento Giurisprudenziale */}
                  {entry.referendum && (
                    <p className="mt-3 break-words font-mono text-[11px] uppercase tracking-wider text-neutral-500 sm:mt-4 sm:text-xs">
                      Ref. {entry.referendum}
                    </p>
                  )}

                  {/* Article Title */}
                  <h2 className="mt-3 break-words font-serif text-xl font-normal leading-snug text-[#121010] transition-colors group-hover:text-[#A62436] [hyphens:auto] sm:text-2xl">
                    {entry.title}
                  </h2>

                  {/* Abstract / Highlight */}
                  <p className="mt-3 line-clamp-3 break-words text-sm font-light leading-relaxed text-neutral-700 sm:mt-4">
                    {entry.highlight}
                  </p>
                </div>

                {/* Card Footer Link Visual Indicator */}
                <div className="mt-6 flex items-center gap-3 border-t border-neutral-900/10 pt-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-800 transition-colors group-hover:text-[#A62436] sm:mt-8 sm:pt-6 sm:tracking-[0.2em]">
                  <span>Leggi la sentenza</span>
                  <span
                    className="text-[#A62436] transition-transform duration-300 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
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
