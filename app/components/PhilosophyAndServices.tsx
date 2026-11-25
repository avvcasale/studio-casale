import Link from "next/link";
import { expertises } from "@/lib/data";

export default function PhilosophyAndServices() {
  return (
      <section className="relative z-20 min-h-screen bg-white text-slate-900 px-6 md:px-16  py-16 md:py-20 shadow-[0_-20px_50px_rgba(0,0,0,0.15)] border-t border-slate-200 rounded-t-[2.5rem]">
        <div className="max-w-7xl mx-auto">
          {/* Header Sezione */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-slate-700 font-semibold font-mono">
                La Nostra Missione
              </span>
              <h1 className="text-3xl md:text-5xl font-serif mt-3 tracking-tight text-black">
                Competenza, rigore e tempestività
              </h1>
            </div>
            <p className="text-slate-600 max-w-md font-light text-base leading-relaxed">
              Lo Studio Legale Attardi fornisce un’assistenza legale attenta e
              specifica, traducendo la complessità delle norme in soluzioni
              trasparenti ed efficaci.
            </p>
          </div>

          {/* Citazione Piero Calamandrei */}
          <div className="mb-20 p-8 md:p-12 rounded-2xl bg-white border border-[#566b8f]/20 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 p-8 text-9xl font-serif text-[#566b8f]/10 pointer-events-none select-none">
              “
            </div>
            <blockquote className="relative z-10 text-xl md:text-2xl font-serif italic text-black leading-relaxed max-w-4xl">
              «Che vuol dire grande avvocato? Vuol dire avvocato utile ai
              giudici per aiutarli a decidere secondo giustizia, utile al
              cliente per aiutarlo a far valere le proprie ragioni.»
            </blockquote>
            <p className="mt-6 text-sm uppercase tracking-widest font-mono font-semibold text-[#566b8f]">
              — Piero Calamandrei
            </p>
          </div>

          {/* Grid Aree di Attività (3 colonne per 6 elementi) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertises.map((area, idx) => (
              <div key={idx}>
                <Link
                  href={area.url}
                  className="group flex flex-col justify-between h-full p-8 rounded-xl bg-white border border-black/10 hover:border-[#566b8f] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#566b8f]/5"
                >
                  <div>
                    <h3 className="text-xl font-medium mb-3 text-black group-hover:text-[#566b8f] transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-black/70 text-sm leading-relaxed mb-6">
                      {area.textSection}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest font-semibold text-[#566b8f] group-hover:text-black transition-colors">
                    <span>{area.buttonName || "Overview"}</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
