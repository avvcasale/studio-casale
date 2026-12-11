import Link from "next/link";
import ArrowLink from "./ArrowLink";
import { getSentenzePubblichePage } from "@/lib/sentenze";

/**
 * Componente Server per la Home Page che mostra gli ultimi 3 approfondimenti/sentenze pubblicati.
 * Allineato al container di AreeDiAttivitaHome: card protagonista #A62436 + voci secondarie a flusso.
 */
export default async function HomeApprofondimentiSection() {
  const { entries } = await getSentenzePubblichePage(1, 3);

  if (!entries || entries.length === 0) {
    return null;
  }

  const [leadEntry, ...otherEntries] = entries;

  return (
    <section
      aria-labelledby="home-approfondimenti-heading"
      className="relative z-20 border-t border-neutral-900/15 bg-white px-6 py-12 text-neutral-950 md:px-16 md:py-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header allineato a AreeDiAttivitaHome */}
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end lg:pb-12">
          <div className="max-w-2xl">
            <span className="mb-3 block font-mono text-xs font-semibold uppercase tracking-[0.3em] text-[#A62436]">
              Orientamenti e attualità giuridica
            </span>
            <h2
              id="home-approfondimenti-heading"
              className="font-serif text-3xl leading-[1.12] tracking-tight sm:text-4xl md:text-[3.25rem]"
            >
              Ultimi approfondimenti
            </h2>
          </div>

          <p className="max-w-xl text-justify text-[15px] leading-[1.85] text-neutral-700 sm:text-base">
            Analisi di sentenze rilevanti e aggiornamenti normativi selezionati
            dallo Studio Legale Casale, con commenti alle pronunce più
            significative.
          </p>
        </div>

        {/* 01 — CARD PROTAGONISTA IN #A62436 */}
        <article className="relative">
          <Link
            href={`/approfondimenti/${leadEntry.slug}`}
            className="group relative block overflow-hidden border border-[#A62436] bg-[#A62436] p-6 text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-[#961F30] hover:shadow-[0_24px_50px_-20px_rgba(166,36,54,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A62436] sm:p-10 md:p-12"
          >
            {/* Riflesso luminoso diagonale morbido all'hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-full top-0 block -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent opacity-0 transition-all duration-1000 ease-out group-hover:translate-x-full group-hover:opacity-100"
            />

            {/* Cornice interna sottile che si attiva sull'hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 border border-white/0 transition-colors duration-500 group-hover:border-white/20"
            />

            <div className="relative z-10">
              {/* Metadati */}
              <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/15 pb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/90">
                <span className="inline-flex items-center gap-2 bg-white px-2.5 py-1 text-[10px] font-semibold text-[#A62436] transition-transform duration-300 group-hover:scale-[1.02]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A62436]" />
                  Primo piano
                </span>
                <span className="font-semibold text-white">
                  {leadEntry.category}
                </span>
                <span className="text-white/35">/</span>
                <time dateTime={leadEntry.date} className="text-white/85">
                  {formatDate(leadEntry.date)}
                </time>
                {leadEntry.referendum && (
                  <>
                    <span className="text-white/35">/</span>
                    <span className="text-white/85">
                      Ref. {leadEntry.referendum}
                    </span>
                  </>
                )}
              </div>

              {/* Titolo */}
              <h3 className="max-w-4xl font-serif text-2xl font-normal leading-snug text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 sm:text-4xl md:text-[2.75rem] md:leading-[1.15] [hyphens:auto]">
                {leadEntry.title}
              </h3>

              {/* Estratto + invito alla lettura */}
              <div className="mt-6 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 md:flex-row md:items-end">
                <p className="max-w-3xl text-sm leading-[1.75] text-white/90 sm:text-[15px]">
                  {leadEntry.highlight}
                </p>

                <span className="inline-flex shrink-0 items-center gap-3.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-white">
                  <span className="relative pb-1">
                    Leggi l&apos;analisi
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-50 bg-white/70 transition-transform duration-500 ease-out group-hover:scale-x-100 group-hover:bg-white"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 text-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:border-white group-hover:bg-white group-hover:text-[#A62436]"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </span>
              </div>
            </div>
          </Link>
        </article>

        {/* VOCI SECONDARIE A FLUSSO (SENZA GRIGLIA E SENZA NUMERI) */}
        {otherEntries.length > 0 && (
          <div className="mt-6 divide-y divide-neutral-900/15 border-b border-neutral-900/15">
            {otherEntries.map((entry) => (
              <article key={entry.id} className="relative overflow-hidden">
                <Link
                  href={`/approfondimenti/${entry.slug}`}
                  className="group relative flex flex-col justify-between gap-6 py-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#FAF8F6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A62436] md:flex-row md:items-center md:gap-10 md:px-6 md:py-10"
                >
                  {/* Barra sinistra su hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-3 left-0 w-1 origin-center scale-y-0 bg-[#A62436] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                  />

                  {/* Colonna sinistra: Metadati */}
                  <div className="flex shrink-0 flex-row items-center justify-between gap-4 md:w-48 md:flex-col md:items-start md:justify-start">
                    <time
                      dateTime={entry.date}
                      className="block font-mono text-xs font-medium text-neutral-700 transition-colors duration-300 group-hover:text-neutral-950"
                    >
                      {formatDate(entry.date)}
                    </time>
                    {entry.referendum && (
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-500 md:mt-1.5">
                        Ref. {entry.referendum}
                      </span>
                    )}
                  </div>

                  {/* Categoria + Titolo + Estratto */}
                  <div className="max-w-3xl flex-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#A62436] transition-transform duration-300 group-hover:scale-125" />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A62436]">
                        {entry.category}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-normal leading-snug text-neutral-950 transition-colors duration-300 group-hover:text-[#A62436] sm:text-[1.75rem] [hyphens:auto]">
                      {entry.title}
                    </h3>

                    <p className="mt-2.5 line-clamp-2 text-sm leading-[1.75] text-neutral-700 sm:text-[15px]">
                      {entry.highlight}
                    </p>
                  </div>

                  {/* Azione */}
                  <div className="flex shrink-0 items-center justify-end gap-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-neutral-900 transition-colors duration-300 group-hover:text-[#A62436]">
                      Leggi
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-900/15 text-neutral-950 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:border-[#A62436] group-hover:bg-[#A62436] group-hover:text-white"
                    >
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}

        {/* Footer allineato a AreeDiAttivitaHome */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 pt-6 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm leading-[1.75] text-neutral-600 sm:text-[15px]">
            Consulta l&apos;archivio completo delle pronunce commentate, note a
            sentenza e aggiornamenti normativi dello Studio.
          </p>

          <ArrowLink
            linkName="Tutti gli approfondimenti"
            linkUrl="/approfondimenti"
          />
        </div>
      </div>
    </section>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("it-IT", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
