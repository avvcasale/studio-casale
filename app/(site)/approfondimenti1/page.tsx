import Link from "next/link";
import SimplePageHeader from "@/app/components/SimplePageHeader";
import { getSentenzePubbliche } from "@/lib/sentenze";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Approfondimenti e sentenze",
  description:
    "Approfondimenti giuridici e analisi di sentenze a cura dello Studio Legale Studio legale Casale, avvocato a Salerno.",
  path: "/approfondimenti",
});

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function ApprofondimentiPage() {
  const entries = await getSentenzePubbliche();

  return (
    <main className="min-h-screen bg-white text-neutral-900 overflow-x-hidden">
      <SimplePageHeader
        title="Approfondimenti"
        subtitle="Analisi giurisprudenziali, sentenze rilevanti e novità normative."
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:px-12">
        {/* Intro Section */}
        <div className="mb-10 sm:mb-16 max-w-5xl space-y-4">
          <div className="pl-4 sm:pl-6 border-l-2 border-[#566b8f] space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-neutral-900 tracking-tight leading-snug break-words">
              Sentenze e analisi
            </h2>
            <p className="text-base sm:text-lg md:text-2xl font-sans font-light tracking-wide text-neutral-500 uppercase">
              Orientamenti e attualità giuridica
            </p>
          </div>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-neutral-600 pt-2 break-words">
            Una selezione ragionata dei principali orientamenti
            giurisprudenziali, analisi di sentenze rilevanti e approfondimenti
            sulle più recenti novità normative.
          </p>
        </div>

        {/* List / Grid Section */}
        {entries.length === 0 ? (
          <div className="p-8 sm:p-12 text-center rounded-sm border border-neutral-200 bg-neutral-50/50 my-12">
            <p className="text-xs sm:text-sm font-bod tracking-widest uppercase text-neutral-500">
              Gli approfondimenti saranno pubblicati a breve.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            {entries.map((entry) => (
              <Link
                key={entry.id}
                href={`/approfondimenti/${entry.slug}`}
                className="group relative flex flex-col justify-between rounded-sm border border-neutral-200 bg-neutral-50/40 p-5 sm:p-8 transition-all duration-300 hover:border-[#566b8f] hover:bg-white hover:shadow-xl hover:shadow-neutral-900/5 cursor-pointer overflow-hidden"
              >
                {/* Top Border Accent on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#566b8f] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div>
                  {/* Category & Date Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3 sm:pb-4">
                    <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#566b8f] break-all">
                      {entry.category}
                    </span>
                    <time
                      dateTime={entry.date}
                      className="font-mono text-[11px] sm:text-xs text-neutral-800 shrink-0"
                    >
                      {formatDate(entry.date)}
                    </time>
                  </div>

                  {/* Reference / Riferimento Giurisprudenziale */}
                  {entry.referendum && (
                    <p className="mt-3 sm:mt-4 font-mono text-[11px] sm:text-xs text-neutral-500 uppercase tracking-wider break-words">
                      Ref. {entry.referendum}
                    </p>
                  )}

                  {/* Article Title */}
                  <h3 className="mt-3 font-serif text-xl sm:text-2xl leading-snug text-neutral-900 group-hover:text-[#566b8f] transition-colors break-words [hyphens:auto]">
                    {entry.title}
                  </h3>

                  {/* Abstract / Highlight */}
                  <p className="mt-3 sm:mt-4 text-xs sm:text-sm font-light leading-relaxed text-neutral-600 line-clamp-3 break-words">
                    {entry.highlight}
                  </p>
                </div>

                {/* Card Footer Link Visual Indicator */}
                <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-neutral-200/80 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-neutral-800 group-hover:text-[#566b8f]">
                  <span>Leggi la sentenza</span>
                  <span
                    className="text-[#566b8f] transition-transform duration-300 group-hover:translate-x-1.5"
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
