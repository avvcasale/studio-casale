import ArrowLink from "./ArrowLink";

const areeAttivitaHome = [
  {
    numero: "01",
    etichetta: "Difesa e Assistenza",
    titolo: "Diritto Penale",
    descrizione:
      "Assistenza e difesa in ogni fase del percorso giudiziario per persone sottoposte a indagini o imputate e per persone offese dal reato.",
    punti: [
      "Indagini preliminari, denunce, querele e interrogatori",
      "Processo penale, difesa e costituzione di parte civile",
      "Impugnazioni ed esecuzione penale",
    ],
  },
  {
    numero: "02",
    etichetta: "Responsabilità Sanitaria",
    titolo: "Colpa Medica e Responsabilità Penale Sanitaria",
    descrizione:
      "Tutela di medici, professionisti sanitari, pazienti e familiari nei procedimenti per responsabilità colposa, con analisi giuridica e medico-legale.",
    punti: [
      "Difesa di medici e professionisti sanitari",
      "Tutela di pazienti e familiari per lesioni o omicidio colposo",
      "Valutazione di errori diagnostici, terapeutici o chirurgici",
    ],
  },
  {
    numero: "03",
    etichetta: "Collaborazioni Specialistiche",
    titolo: "Ulteriori Ambiti",
    descrizione:
      "Consulenza e assistenza in materie complementari attraverso la collaborazione con avvocati e professionisti con specifiche competenze.",
    punti: [
      "Diritto di famiglia, separazioni, divorzi e tutela dei minori",
      "Risarcimento del danno, sinistri stradali e recupero crediti",
      "Diritto previdenziale, assistenziale e invalidità civile",
    ],
  },
];

export default function AreeDiAttivitaHome() {
  return (
    <section
      aria-labelledby="aree-attivita-home-heading"
      className="relative z-20 border-t border-neutral-900/15 bg-white px-6 py-20 text-neutral-950 md:px-16 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end lg:pb-16">
          <div className="max-w-2xl">
            <span className="mb-3 block font-mono text-xs font-semibold uppercase tracking-[0.3em] text-[#781826]">
              Aree di attività
            </span>
            <h2
              id="aree-attivita-home-heading"
              className="font-serif text-3xl leading-[1.12] tracking-tight sm:text-4xl md:text-[3.25rem]"
            >
              Ambiti di tutela e difesa
            </h2>
          </div>

          <p className="max-w-xl text-justify text-[15px] leading-[1.85] text-neutral-700 sm:text-base">
            Lo Studio Legale Casale affianca assistiti e professionisti in
            procedimenti penali, responsabilità sanitaria e ambiti collegati,
            con un approccio rigoroso e attento alle specificità di ogni caso.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {areeAttivitaHome.map((area) => (
            <article
              key={area.numero}
              className="relative flex flex-col justify-between overflow-hidden border border-neutral-900/15 bg-white p-6 pb-16 md:p-8 md:pb-20"
            >
              <div className="relative z-10">
                <div className="mb-4 border-b border-neutral-900/15 pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A62436]">
                      {area.etichetta}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-neutral-950">
                    {area.titolo}
                  </h3>
                </div>

                <p className="text-sm leading-[1.75] text-neutral-700 sm:text-[15px]">
                  {area.descrizione}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm font-light leading-relaxed text-neutral-800">
                  {area.punti.map((punto) => (
                    <li key={punto} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A62436]" />
                      <span>{punto}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none select-none font-serif text-7xl font-light leading-none text-[#A62436]/15 md:text-8xl absolute bottom-1 right-4 z-0"
              >
                {area.numero}
              </span>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-neutral-900/15 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm leading-[1.75] text-neutral-600 sm:text-[15px]">
            Consulta il dettaglio delle fasi del procedimento penale, della
            responsabilità sanitaria e delle collaborazioni specialistiche.
          </p>

          <ArrowLink
            linkName="Tutte le aree di attività"
            linkUrl="/aree-di-attivita"
          />
        </div>
      </div>
    </section>
  );
}
