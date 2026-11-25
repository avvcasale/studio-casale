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
    <main className="min-h-screen bg-white text-neutral-900">
      <SimplePageHeader title="Approfondimenti" />

      <div className="mx-auto max-w-7xl px-6 py-8 md:px-12">
        {/* Main Grid: Content + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Article Main Body (8 Cols) */}
          <article className="lg:col-span-8 min-w-0">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.18] text-neutral-900 tracking-tight break-words">
              {sentenza.title}
            </h1>

            {/* Key Highlight / Abstract */}
            {sentenza.highlight && (
              <section className="mt-8">
                <h2 className="mb-3 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#566b8f]">
                  SENTENZA
                </h2>
                <div className="p-6 bg-neutral-50 border-l-2 border-[#566b8f] rounded-r-sm">
                  <p className="text-base md:text-lg font-light leading-relaxed text-neutral-700 break-words">
                    {sentenza.highlight}
                  </p>
                </div>
              </section>
            )}

            {/* Body Text */}
            <section className="mt-10">
              <h2 className="mb-3 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#566b8f]">
                COMMENTO
              </h2>
              <div className="text-base md:text-lg font-light leading-relaxed text-neutral-800 break-words">
                <PortableTextContent value={sentenza.comment} />
              </div>
            </section>

            {/* Disclaimer */}
            <p className="mt-16 pt-6 border-t border-neutral-100 text-xs font-light text-neutral-800 leading-relaxed">
              Le informazioni contenute in questa pagina hanno finalità
              esclusivamente informative e non costituiscono in alcun modo
              parere o consulenza legale per casi specifici.
            </p>

            {/* Navigation */}
            <div className="flex flex-row-reverse pt-10">
              <Link
                href="/approfondimenti"
                className="group inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-neutral-700 hover:text-[#566b8f] transition-colors"
              >
                <span className="transition-transform duration-200 group-hover:-translate-x-1">
                  ←
                </span>
                <span>Tutti gli approfondimenti</span>
              </Link>
            </div>
          </article>

          {/* Sidebar Info Card (4 Cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="p-6 bg-neutral-50/80 border border-neutral-200/80 rounded-sm space-y-6">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#566b8f]">
                Dettagli Provvedimento
              </h3>

              <div className="space-y-4 text-xs font-mono">
                <div>
                  <span className="block text-neutral-400 uppercase tracking-wider text-[10px]">
                    Materia / Categoria
                  </span>
                  <span className="font-medium text-neutral-800 text-sm">
                    {sentenza.category}
                  </span>
                </div>

                <div className="pt-3 border-t border-neutral-200/60">
                  <span className="block text-neutral-400 uppercase tracking-wider text-[10px]">
                    Data Pubblicazione
                  </span>
                  <time
                    dateTime={sentenza.date}
                    className="font-medium text-neutral-800 text-sm block"
                  >
                    {formatDate(sentenza.date)}
                  </time>
                </div>

                {sentenza.referendum && (
                  <div className="pt-3 border-t border-neutral-200/60">
                    <span className="block text-neutral-400 uppercase tracking-wider text-[10px]">
                      Riferimento / Sentenza
                    </span>
                    <span className="font-medium text-neutral-800 text-sm break-words">
                      {sentenza.referendum}
                    </span>
                  </div>
                )}
              </div>

              {/* Action Box */}
              <div className="pt-4 border-t border-neutral-200/80 space-y-3">
                <p className="text-xs font-sans text-neutral-500 leading-relaxed">
                  Hai bisogno di chiarimenti su questo indirizzo
                  giurisprudenziale?
                </p>
                <Link
                  href="/contatti"
                  className="block w-full py-2.5 text-center bg-[#090a0f] text-white text-xs font-mono uppercase tracking-wider rounded-sm hover:bg-[#566b8f] transition-colors"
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
      <div className="space-y-6 whitespace-pre-wrap leading-relaxed text-neutral-700 break-words">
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
                className="pt-6 font-serif text-2xl md:text-3xl text-neutral-900 tracking-tight font-medium break-words"
              >
                {text}
              </h2>
            );
          }

          if (item.style === "h3") {
            return (
              <h3
                key={index}
                className="pt-4 font-serif text-xl md:text-2xl text-neutral-900 tracking-tight font-medium break-words"
              >
                {text}
              </h3>
            );
          }

          return (
            <p
              key={index}
              className="whitespace-pre-wrap leading-relaxed text-neutral-700 break-words"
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
    <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded bg-neutral-50 p-4 font-mono text-xs text-neutral-600 border border-neutral-200">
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
