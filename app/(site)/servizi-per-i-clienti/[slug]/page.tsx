import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SimplePageHeader from "@/app/components/SimplePageHeader";
import { expertises } from "@/lib/data";
import { createPageMetadata, getCanonical } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const expertise = findExpertise(slug);
  return expertise
    ? createPageMetadata({
        title: expertise.title,
        description: `${expertise.textSection} Assistenza legale a Salerno.`,
        path: `/servizi-per-i-clienti/${slug}`,
      })
    : {
        title: "Area non trovata",
        robots: { index: false, follow: false },
        alternates: { canonical: getCanonical("/servizi-per-i-clienti") },
      };
}

export default async function CompetenzaPage({ params }: Props) {
  const { slug } = await params;
  const expertise = findExpertise(slug);
  if (!expertise) notFound();

  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <SimplePageHeader
        title={expertise.title}
        subtitle="Dettaglio e approfondimento dell'area di assistenza legale."
      />

      <div className="mx-auto max-w-7xl px-6 py-8 md:px-12">
        {/* Main Grid: Content + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Article Main Body (8 Cols) */}
          <article className="lg:col-span-8 min-w-0">
            {/* Header / Category Accent */}
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#566b8f]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#566b8f]">
                Assistenza Legale
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.18] text-neutral-900 tracking-tight break-words">
              {expertise.title}
            </h1>

            {/* Key Highlight / Abstract */}
            <div className="mt-8 p-6 bg-neutral-50 border-l-2 border-[#566b8f] rounded-r-sm">
              <p className="text-base md:text-lg font-light leading-relaxed text-neutral-700 break-words">
                {expertise.textSection}
              </p>
            </div>

            {/* Main Article Content */}
            <div className="mt-10 space-y-6 text-base md:text-lg font-light leading-relaxed text-neutral-800 break-words border-t border-neutral-100 pt-8">
              {expertise.article.map((paragraph, index) => (
                <p key={index} className="whitespace-pre-wrap">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Disclaimer */}
            <p className="mt-16 pt-6 border-t border-neutral-100 text-xs font-light text-neutral-800 leading-relaxed">
              L&apos;assistenza professionale offerta si adatta alle specificità
              del caso concreto previa valutazione della documentazione fornita.
            </p>
            {/* Navigation */}
            <div className="pt-10 flex flex-row-reverse">
              <Link
                href="/servizi-per-i-clienti"
                className="group inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-neutral-700 hover:text-[#566b8f] transition-colors"
              >
                <span className="transition-transform duration-200 group-hover:-translate-x-1">
                  ←
                </span>
                <span>Tutte le competenze</span>
              </Link>
            </div>
          </article>

          {/* Sidebar Info Card (4 Cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="p-6 bg-neutral-50/80 border border-neutral-200/80 rounded-sm space-y-6">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#566b8f]">
                Info Area Legale
              </h3>

              <div className="space-y-4 text-xs font-mono">
                <div>
                  <span className="block text-neutral-400 uppercase tracking-wider text-[10px]">
                    Ambito
                  </span>
                  <span className="font-medium text-neutral-800 text-sm">
                    Diritto Penale & Consulenza
                  </span>
                </div>

                <div className="pt-3 border-t border-neutral-200/60">
                  <span className="block text-neutral-400 uppercase tracking-wider text-[10px]">
                    Servizio
                  </span>
                  <span className="font-medium text-neutral-800 text-sm block">
                    Assistenza Giudiziale e Straordinaria
                  </span>
                </div>
              </div>

              {/* Action Box */}
              <div className="pt-4 border-t border-neutral-200/80 space-y-3">
                <p className="text-xs font-sans text-neutral-500 leading-relaxed">
                  Hai bisogno di consulenza o valutazione della tua posizione in
                  merito a quest&apos;area?
                </p>
                <Link
                  href="/contatti"
                  className="block w-full py-2.5 text-center bg-[#090a0f] text-white text-xs font-mono uppercase tracking-wider rounded-sm hover:bg-[#566b8f] transition-colors"
                >
                  Richiedi consulenza →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function findExpertise(slug: string) {
  return expertises.find((entry) => entry.url.split("/").pop() === slug);
}
