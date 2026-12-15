import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SimplePageHeader from "@/app/components/SimplePageHeader";
import { getSentenzaPubblicaBySlug } from "@/lib/sentenze";
import { createPageMetadata, getCanonical } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sentenza = await getSentenzaPubblicaBySlug(slug);
  if (!sentenza)
    return {
      title: "Sentenza non trovata",
      robots: { index: false, follow: false },
      alternates: { canonical: getCanonical("/approfondimenti") },
    };

  return createPageMetadata({
    title: sentenza.title,
    description: sentenza.highlight,
    path: `/approfondimenti/${slug}`,
    type: "article",
    publishedTime: new Date(`${sentenza.date}T00:00:00Z`).toISOString(),
  });
}

export default async function SentenzaPage({ params }: Props) {
  const { slug } = await params;
  const sentenza = await getSentenzaPubblicaBySlug(slug);
  if (!sentenza) notFound();

  return (
    <main className="min-h-screen bg-white text-[#121010]">
      <SimplePageHeader title="Approfondimenti" />

      <div className="mx-auto max-w-7xl px-6 py-16 md:px-16">
        {/* Main Grid: Content + Sidebar */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Article Main Body (8 Cols) */}
          <article className="min-w-0 lg:col-span-8">
            <h1 className="break-words font-serif text-3xl font-light leading-[1.12] tracking-tight text-[#121010] sm:text-4xl md:text-5xl text-justify">
              {sentenza.title}
            </h1>

            {/* Key Highlight / Abstract */}
            {sentenza.highlight && (
              <section className="mt-8">
                <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A62436]">
                  SENTENZA
                </h2>
                <div className="rounded-sm border-l-2 border-[#A62436] bg-[#A62436]/[0.04] p-6">
                  <p className="break-words text-base font-light leading-relaxed text-neutral-700 md:text-lg text-justify">
                    {sentenza.highlight}
                  </p>
                </div>
              </section>
            )}

            {/* Body Text */}
            <section className="mt-10">
              <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A62436]">
                COMMENTO
              </h2>
              <div className="break-words text-base font-light leading-relaxed text-neutral-700 md:text-lg text-justify">
                <PortableTextContent value={sentenza.comment} />
              </div>
            </section>

            {/* Disclaimer */}
            <p className="mt-16 border-t border-neutral-900/15 pt-6 text-xs font-light leading-relaxed text-neutral-600">
              Le informazioni contenute in questa pagina hanno finalità
              esclusivamente informative e non costituiscono in alcun modo
              parere o consulenza legale per casi specifici.
            </p>

            {/* Navigation */}
            <div className="flex flex-row-reverse pt-10">
              <Link
                href="/approfondimenti"
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-700 transition-colors hover:text-[#A62436]"
              >
                <span className="transition-transform duration-200 group-hover:-translate-x-1">
                  ←
                </span>
                <span>Tutti gli approfondimenti</span>
              </Link>
            </div>
          </article>

          {/* Sidebar Info Card (4 Cols) */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="space-y-6 rounded-sm border border-neutral-900/15 bg-white p-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A62436]">
                Dettagli Provvedimento
              </h3>

              <div className="space-y-4 font-mono text-xs">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-neutral-500">
                    Materia / Categoria
                  </span>
                  <span className="text-sm font-medium text-neutral-800">
                    {sentenza.category}
                  </span>
                </div>

                <div className="border-t border-neutral-900/10 pt-3">
                  <span className="block text-[10px] uppercase tracking-wider text-neutral-500">
                    Data Pubblicazione
                  </span>
                  <time
                    dateTime={sentenza.date}
                    className="block text-sm font-medium text-neutral-800"
                  >
                    {formatDate(sentenza.date)}
                  </time>
                </div>

                {sentenza.referendum && (
                  <div className="border-t border-neutral-900/10 pt-3">
                    <span className="block text-[10px] uppercase tracking-wider text-neutral-500">
                      Riferimento / Sentenza
                    </span>
                    <span className="break-words text-sm font-medium text-neutral-800">
                      {sentenza.referendum}
                    </span>
                  </div>
                )}
              </div>

              {/* Action Box */}
              <div className="space-y-3 border-t border-neutral-900/10 pt-4">
                <p className="font-sans text-xs leading-relaxed text-neutral-600">
                  Hai bisogno di chiarimenti su questo indirizzo
                  giurisprudenziale?
                </p>
                <Link
                  href="/contatti"
                  className="block w-full rounded-sm bg-[#A62436] py-2.5 text-center font-mono text-xs uppercase tracking-wider text-white transition-colors hover:bg-[#8F1D2D]"
                >
                  Richiedi un parere →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function PortableTextContent({ value }: { value: unknown }) {
  if (typeof value === "string") {
    return (
      <div className="break-words whitespace-pre-wrap leading-relaxed text-neutral-700">
        {value}
      </div>
    );
  }

  if (Array.isArray(value)) {
    return (
      <div className="space-y-6">
        {value.map((block, index) => {
          if (!block || typeof block !== "object") return null;
          const item = block as {
            _type?: string;
            children?: unknown[];
            style?: string;
          };
          if (item._type !== "block" || !Array.isArray(item.children)) {
            return <JsonFallback key={index} value={block} />;
          }

          const text = item.children
            .map((child) =>
              child &&
              typeof child === "object" &&
              "text" in child &&
              typeof child.text === "string"
                ? child.text
                : "",
            )
            .join("");

          if (!text.trim()) return null;

          if (item.style === "h2") {
            return (
              <h2
                key={index}
                className="break-words pt-6 font-serif text-2xl font-light tracking-tight text-[#121010] md:text-3xl"
              >
                {text}
              </h2>
            );
          }

          if (item.style === "h3") {
            return (
              <h3
                key={index}
                className="break-words pt-4 font-serif text-xl font-light tracking-tight text-[#121010] md:text-2xl"
              >
                {text}
              </h3>
            );
          }

          return (
            <p
              key={index}
              className="break-words whitespace-pre-wrap leading-relaxed text-neutral-700"
            >
              {text}
            </p>
          );
        })}
      </div>
    );
  }

  return <JsonFallback value={value} />;
}

function JsonFallback({ value }: { value: unknown }) {
  return (
    <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-sm border border-neutral-200 bg-neutral-50 p-4 font-mono text-xs text-neutral-600">
      {JSON.stringify(value, null, 2)}
    </pre>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("it-IT", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
