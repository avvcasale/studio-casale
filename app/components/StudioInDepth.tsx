import Image from "next/image";
import PageTitleSection from "./PageTitleSection";

const StudioInDepth = () => {
  const team = [
    { name: "Avv. Andrea Criscuolo", role: "Esperto in diritto del lavoro" },
    { name: "Avv. Carlo Pacileo", role: "Specializzato in diritto penale" },
    {
      name: "Avv. Davide De Prisco",
      role: "Esperto in diritto bancario e tributario",
    },
    {
      name: "Avv. Massimiliano Granozi",
      role: "Esperto in diritto tributario",
    },
  ];

  const qualifiche = [
    "Master in Giurista d'Impresa",
    "Mediatore",
    "Specializzazione in materia condominiale",
    "Avvocato fiduciario ARAG Assicurazioni (Tutela Legale)",
    "Avvocato Associazione Consumatori AECI Salerno 1",
    "Avvocato - Domiciliatario - Collaboratore Studio Legale Associato Tributario Forzati",
    "Consulente Legale ACSI Salerno",
    "Master in Diritto e Management dello Sport",
    "Aderente alla piattaforma legale Avvocatoforyou",
  ];

  const studioImages = [
    {
      src: "/image1.jpeg", // Sostituisci con il percorso reale della prima foto
      alt: "Interni dello Studio Legale Attardi",
    },
    {
      src: "/image2.jpeg", // Sostituisci con il percorso reale della seconda foto
      alt: "Mobile dello Studio Legale Attardi",
    },
  ];

  return (
    <section className="w-full space-y-20 md:space-y-28">
      {/* SEZIONE PRINCIPALE (CONTENUTO E SIDEBAR) */}
      <div className="flex flex-col lg:flex-row gap-16 md:gap-24">
        {/* LEFT COLUMN: Main Content */}
        <div className="flex-1 space-y-12 md:space-y-16">
          <div className="space-y-10">
            {/* Sezione Intro Studio */}
            <div className="text-justify hyphens-none space-y-6">
              <PageTitleSection title="Lo Studio Legale Attardi" />
              <p className="text-neutral-800 font-light text-lg md:text-xl leading-relaxed max-w-3xl">
                Lo Studio Legale Attardi si avvale della collaborazione di
                molteplici professionisti, tutti altamente specializzati in uno
                specifico ambito del diritto, al fine di tutelare sempre la
                globalità degli interessi dei nostri clienti.
              </p>
              <p className="text-neutral-800 font-light text-lg md:text-xl leading-relaxed max-w-3xl">
                I nostri assistiti, previa un&apos;attenta ed esaminata
                valutazione della documentazione e del preventivo, vengono
                seguiti con massima professionalità, tempestività e
                costantemente aggiornati sullo stato della pratica.
              </p>
              <p className="text-neutral-800 font-light text-lg md:text-xl leading-relaxed max-w-3xl">
                La formazione e l&apos;aggiornamento continui sono al centro
                della nostra attività quotidiana: la consultazione costante
                della giurisprudenza su tutto il territorio nazionale ci
                garantisce di essere sempre all&apos;avanguardia circa gli
                sviluppi normativi.
              </p>
            </div>

            {/* Visual Quote / Highlight Section */}
            <div className="p-8 bg-neutral-50 border-l-2 border-neutral-800 my-8">
              <p className="text-xl md:text-2xl font-serif italic text-neutral-800 leading-snug">
                “Un team coeso e collaborativo è alla base del successo.”
              </p>
            </div>

            {/* Sezione Avv. Studio legale Casale */}
            <div className="space-y-6 pt-4">
              <PageTitleSection title="Avv. Studio legale Casale" />
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-500">
                Iscritto nell&apos;Albo del Consiglio dell&apos;Ordine degli
                Avvocati di Salerno
              </p>

              {/* Qualifiche Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {qualifiche.map((q, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-neutral-50 border border-neutral-100 rounded-sm text-sm text-neutral-700 flex items-start space-x-2"
                  >
                    <span className="text-neutral-400 font-mono text-xs">
                      •
                    </span>
                    <span>{q}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sezione Legal Counsel */}
            <div className="space-y-6 pt-8">
              <PageTitleSection title="Legal Counsel dello Studio" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {team.map((member, idx) => (
                  <div
                    key={idx}
                    className="p-5 border border-neutral-200 rounded-sm space-y-1"
                  >
                    <h4 className="font-serif text-lg text-neutral-900 font-medium">
                      {member.name}
                    </h4>
                    <p className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">
                      {member.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sidebar */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="lg:sticky lg:top-24 space-y-16">
            <div className="space-y-10">
              {/* Vertical Image */}
              <div className="relative w-full max-w-md mx-auto aspect-[3/4] overflow-hidden bg-neutral-100 shadow-sm rounded-sm mb-8">
                <Image
                  src="/atta.jpg"
                  fill
                  alt="Studio Legale Attardi"
                  className="object-cover object-center grayscale"
                  sizes="(max-width: 768px) 100vw, 320px"
                />
              </div>

              {/* Values List */}
              <div className="space-y-8">
                {[
                  {
                    t: "Specializzazione",
                    d: "Competenze trasversali e mirate per ogni branca del diritto.",
                  },
                  {
                    t: "Trasparenza",
                    d: "Esame preventivo della documentazione e chiarezza totale.",
                  },
                  {
                    t: "Tempestività",
                    d: "Aggiornamento costante del cliente sullo stato della pratica.",
                  },
                  {
                    t: "Aggiornamento",
                    d: "Consultazione continua delle sentenze su scala nazionale.",
                  },
                ].map((val, i) => (
                  <div key={i} className="group">
                    <h4 className="font-serif text-xl text-neutral-900 mb-1 italic">
                      {val.t}
                    </h4>
                    <p className="text-[11px] text-neutral-500 uppercase tracking-widest leading-relaxed font-semibold group-hover:text-neutral-800 transition-colors">
                      {val.d}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Presenza Territoriale */}
            <div className="pt-8 border-t border-neutral-300">
              <h4 className="text-[10px] text-neutral-800 uppercase tracking-[0.3em] mb-3 font-bold">
                Sede & Ordine
              </h4>
              <p className="text-sm font-light text-neutral-600 leading-relaxed">
                Ordine degli Avvocati di{" "}
                <span className="text-neutral-900 font-medium border-b border-neutral-300">
                  Salerno
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SEZIONE FINE / GALLERIA DELLO STUDIO */}
      <div className="pt-12 border-t border-neutral-200 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
            Gli Spazi dello Studio
          </h3>
          <p className="text-xs font-serif italic text-neutral-500">
            Un ambiente professionale riservato ed accogliente
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {studioImages.map((img, idx) => (
            <div key={idx} className="group space-y-3">
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-100 rounded-sm border border-neutral-200/60 shadow-xs">
                <Image
                  src={img.src}
                  fill
                  loading="eager"
                  alt={img.alt}
                  className="object-cover object-center grayscale contrast-[1.02] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudioInDepth;
