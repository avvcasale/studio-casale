import Link from "next/link";
import { expertises } from "@/lib/data";

export default function HomeExpertises() {
  const featuredExpertise = expertises[0];
  const otherExpertises = expertises.slice(1);

  return (
    <section className="bg-white py-16 md:py-24 border-t border-neutral-100 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Intestazione della Sezione */}
        <div className="mb-16 md:mb-20 grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-black tracking-[0.2em] uppercase text-xs font-bold block mb-4">
                Aree di Competenza
              </span>
            </div>
            <h2 className="text-[1.30rem] md:text-4xl font-serif leading-tight tracking-tight">
              Competenza e Focus <br className="hidden md:block" />
              <span className="text-neutral-500 font-light italic block">
                nel Diritto Penale
              </span>
            </h2>
          </div>
          <p className="text-neutral-800 font-light text-base leading-relaxed md:pb-2">
            Un approccio mirato e rigoroso per ogni ambito del diritto penale.
            Garantiamo assistenza specialistica sin dalle prime fasi di
            indagine, strutturando strategie difensive su misura.
          </p>
        </div>

        {/* CONTAINER CAROSELLO (MOBILE) / GRIGLIA (DESKTOP) */}
        <div className="-mr-6 pl-6 pr-6 flex overflow-x-auto snap-x snap-mandatory gap-6 scrollbar-none pb-6 md:pb-0 md:mr-0 md:px-0 md:grid md:grid-cols-3 md:gap-8">
          {/* 1. IL BLOCCO HERO */}
          {featuredExpertise && (
            <Link
              href={featuredExpertise.url}
              className="group relative bg-black text-white p-8 md:p-10 flex flex-col justify-between h-[320px] md:h-[300px] w-[290px] sm:w-[340px] md:w-full shrink-0 snap-start transition-all duration-700 hover:shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-0 h-0 border-t-40 border-t-transparent border-r-40 border-r-transparent group-hover:border-r-white transition-all duration-500" />

              <div>
                <span className="text-xs font-mono tracking-widest text-white block mb-3">
                  01
                </span>
                <h3 className="text-xl md:text-2xl font-serif leading-tight group-hover:italic transition-all duration-300">
                  {featuredExpertise.title}
                </h3>
                <p className="text-neutral-50 mt-4 text-[15px] leading-relaxed opacity-90 line-clamp-3">
                  {featuredExpertise.textSection}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-white">
                <span>Esplora l&apos;area</span>
                <div className="w-8 h-px bg-white group-hover:w-16 transition-all duration-500" />
              </div>
            </Link>
          )}

          {/* 2. GLI ALTRI ELEMENTI */}
          <div className="flex gap-6 md:contents">
            {otherExpertises.map((item, index) => {
              const realIndex = index + 2;
              const displayIndex = String(realIndex).padStart(2, "0");
              const isAccentCard = realIndex === 5 || realIndex === 8;

              return (
                <Link
                  key={index}
                  href={item.url}
                  className={`group relative p-8 md:p-10 flex flex-col justify-between h-[320px] md:h-[300px] w-[290px] sm:w-[340px] md:w-full shrink-0 snap-start transition-all duration-500 border
                    ${
                      isAccentCard
                        ? "bg-neutral-900 text-white border-neutral-900 hover:bg-black"
                        : "bg-white text-black border-neutral-300 hover:border-black hover:shadow-xl"
                    }`}
                >
                  <div
                    className={`absolute top-0 right-0 w-0 h-0 border-t-40 border-t-transparent border-r-40 border-r-transparent transition-all duration-500
                    ${isAccentCard ? "group-hover:border-r-white" : "group-hover:border-r-black"}`}
                  />

                  <div>
                    <span className="text-xs font-mono block mb-3 text-neutral-500">
                      {displayIndex}
                    </span>
                    <h3 className="text-xl md:text-2xl font-serif group-hover:italic transition-all duration-300">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-4 text-[15px] leading-relaxed line-clamp-3
                      ${isAccentCard ? "text-neutral-300" : "text-neutral-600 group-hover:text-black"}`}
                    >
                      {item.textSection}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 text-xs font-bold uppercase tracking-widest transition-colors">
                    <span>Scopri di più</span>
                    <div
                      className={`w-6 h-px transition-all duration-500 group-hover:w-12 
                      ${isAccentCard ? "bg-white" : "bg-black"}`}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Chiusura elegante */}
        <div className="mt-12 md:mt-20 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row justify-end items-start sm:items-center gap-4">
          <Link
            href="/servizi-per-i-clienti"
            className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-black"
          >
            Vedi tutte le aree di competenza
            <span className="transform group-hover:translate-x-2 transition-transform duration-300">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
