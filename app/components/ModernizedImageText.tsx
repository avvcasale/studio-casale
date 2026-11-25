import Image from "next/image";
import ArrowLink from "./ArrowLink";

export const ModernizedImageText = () => {
  return (
    <section className="relative z-20 bg-white text-slate-900 py-16 md:py-20 px-6 md:px-16 border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        {/* Header Sezione */}
        <div className="mb-16 md:mb-24">
          <span className="text-xs uppercase tracking-[0.3em] text-slate-700 font-semibold font-mono block mb-3">
            Chi sono
          </span>
          <h2 className="text-3xl md:text-5xl font-serif mt-3 tracking-tight text-black">
            Professionalità, impegno e dedizione
          </h2>
        </div>

        {/* Griglia Contenuto Principale */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Foto a sinistra */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-sm">
              <Image
                src="/tribunale.jpg"
                fill
                alt="Studio legale Casale"
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 450px"
              />
            </div>
          </div>

          {/* Testo Descrittivo a destra */}
          <div className="lg:col-span-7 space-y-6 text-slate-700 text-base md:text-lg leading-relaxed font-light">
            <p>
              Lo studio legale Attardi è uno studio interdisciplinare che
              garantisce ai suoi clienti un&apos;assistenza specializzata.
            </p>

            <p>
              Quando il lavoro, la famiglia e l&apos;impresa si intrecciano
              serve uno studio che faccia lo stesso. Lo studio legale Attardi si
              avvale della collaborazione di commercialisti, consulenti medici,
              mediatori per garantire agli assistiti una tutela piena, efficace
              e rapida. Accompagniamo il cliente dal contratto, al contenzioso,
              dalla separazione alla successione, nonché negli accertamenti
              tributari.
            </p>

            <blockquote className="my-6 pl-4 border-l-4 border-slate-400 text-xl md:text-2xl font-normal italic text-slate-800">
              “Parliamo di problemi, troviamo risposte.”
            </blockquote>
            <p className="pt-2">
              I clienti vengono difesi nei vari gradi di giudizio con scrupolo,
              professionalità ed aggiornati sullo stato del procedimento.
            </p>
            <p className="pt-2">
              Si offrono, inoltre, a tutti coloro che ne fanno richiesta tramite
              email, consulenze online.
            </p>

            <div className="mt-16 flex justify-start">
              <ArrowLink
                linkName="Scopri di più sul professionista"
                linkUrl="/il-professionista"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
