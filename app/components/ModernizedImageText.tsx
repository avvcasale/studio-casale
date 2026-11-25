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
                src="/studio-foto.jpeg"
                fill
                alt="Studio legale Casale"
                className="object-cover object-upper"
                sizes="(max-width: 1024px) 100vw, 450px"
              />
            </div>
          </div>

          {/* Testo Descrittivo a destra */}
          <div className="lg:col-span-7 space-y-6 text-slate-700 text-base md:text-lg leading-relaxed font-light">
            <p>
              Sono l&apos;Avvocata Alessandra Casale e esercito la professione
              forense nell&apos;ambito del Foro di Salerno.
            </p>

            <p>
              Ho scelto di interpretare l&apos;avvocatura come un impegno che va
              oltre la dimensione strettamente giuridica: dietro ogni pratica ci
              sono una persona, una storia e esigenze da comprendere con
              attenzione.
            </p>

            <blockquote className="my-6 pl-4 border-l-4 border-slate-400 text-xl md:text-2xl font-normal italic text-slate-800">
              “Il mio lavoro parte dall&apos;ascolto.”
            </blockquote>
            <p className="pt-2">
              Mi occupo di assistenza e consulenza legale, con particolare
              attenzione al diritto penale, alla tutela della persona e al
              diritto di famiglia, coniugando preparazione giuridica,
              determinazione e sensibilità umana.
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
