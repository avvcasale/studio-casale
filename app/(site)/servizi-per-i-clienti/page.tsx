import Link from "next/link";
import SimplePageHeader from "@/app/components/SimplePageHeader";
import { expertises } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Aree di competenza legale",
  description:
    "Scopri le aree di assistenza dello Studio Legale Studio legale Casale a Salerno: diritto penale, civile, lavoro, previdenza e tributario.",
  path: "/servizi-per-i-clienti",
});

export default function AreeDiCompetenzaPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <SimplePageHeader
        title="Servizi per i clienti"
        subtitle="Un approccio sartoriale e rigoroso per la tutela dei tuoi interessi legali."
      />

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-20">
        {/* Intro Section */}
        <div className="mb-16 max-w-5xl space-y-4">
          <div className="pl-6 border-l-2 border-[#566b8f] space-y-2">
            <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 tracking-tight leading-none">
              Competenze specialistiche
            </h2>
            <p className="text-lg md:text-2xl font-sans font-light tracking-wide text-neutral-500 uppercase">
              Attenzione al caso concreto
            </p>
          </div>

          <p className="text-lg md:text-xl font leading-relaxed text-neutral-600 pt-2">
            Ogni posizione giuridica viene analizzata nelle sue specificità.
            Seleziona un&apos;area per approfondire il nostro metodo operativo.
          </p>
        </div>

        {/* Grid Servizi */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {expertises.map((item, index) => {
            const slug = item.url.split("/").pop();
            return (
              <Link
                key={item.url}
                href={`/servizi-per-i-clienti/${slug}`}
                className="group relative flex flex-col justify-between rounded-sm border border-neutral-200 bg-neutral-50/50 p-8 transition-all duration-300 hover:border-[#566b8f] hover:bg-white hover:shadow-xl hover:shadow-neutral-900/5"
              >
                {/* Accent Top Border on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#566b8f] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-widest text-[#566b8f]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-neutral-800 font-mono">
                      Area Legale
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl leading-snug text-neutral-900 group-hover:text-[#566b8f] transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm font-light leading-relaxed text-neutral-600 line-clamp-3">
                    {item.textSection}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-neutral-200/80 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-neutral-800 group-hover:text-[#566b8f]">
                  <span>Scopri di più</span>
                  <span
                    className="text-[#566b8f] transition-transform duration-300 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
