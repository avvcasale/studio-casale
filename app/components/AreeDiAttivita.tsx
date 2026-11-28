import ArrowLink from "./ArrowLink";

const fasiPenali = [
  {
    numero: "01",
    titolo: "Indagini preliminari e prime iniziative",
    descrizione: null,
    punti: [
      "Consulenza e assistenza nella redazione di denunce e querele.",
      "Assistenza alla persona offesa.",
      "Difesa della persona sottoposta a indagini.",
      "Assistenza durante interrogatori e atti di indagine.",
      "Memorie difensive e istanze.",
    ],
  },
  {
    numero: "02",
    titolo: "Processo penale",
    descrizione: null,
    punti: [
      "Difesa dell'imputato.",
      "Assistenza della persona offesa.",
      "Costituzione di parte civile.",
      "Valutazione dell'opportunità di chiedere riti alternativi.",
      "Attività difensiva.",
    ],
  },
  {
    numero: "03",
    titolo: "Impugnazioni",
    descrizione: null,
    punti: [
      "Appello.",
      "Ricorso per Cassazione.",
      "Revisione e ulteriori strumenti di impugnazione, nei casi previsti dalla legge.",
    ],
  },
  {
    numero: "04",
    titolo: "Esecuzione penale",
    descrizione:
      "L'assistenza prosegue anche dopo la conclusione del processo e la pronuncia di una sentenza definitiva. In particolare:",
    punti: [
      "Richiesta di misure alternative alla detenzione.",
      "Affidamento in prova al servizio sociale.",
      "Detenzione domiciliare.",
      "Semilibertà.",
      "Liberazione anticipata.",
      "Richiesta di continuazione in fase esecutiva.",
      "Incidenti di esecuzione.",
      "Questioni relative al titolo esecutivo e alla rideterminazione della pena.",
    ],
  },
];

const ambitiColpaMedica = [
  "Difesa dei medici e dei professionisti sanitari sottoposti a indagini o imputati per ipotesi di responsabilità colposa nell'esercizio dell'attività professionale.",
  "Tutela dei pazienti e dei familiari nei casi di presunta responsabilità penale sanitaria.",
  "Procedimenti per omicidio colposo e lesioni personali colpose in ambito sanitario.",
  "Casi di errore diagnostico o terapeutico.",
  "Ipotesi di omessa o tardiva diagnosi.",
  "Errori nell'esecuzione di interventi chirurgici e trattamenti sanitari.",
  "Valutazione dei profili di negligenza, imprudenza e imperizia.",
  "Assistenza nelle diverse fasi del procedimento penale, dalle indagini preliminari al giudizio.",
];

const ulterioriAmbiti = [
  {
    titolo: "Diritto di famiglia",
    intro:
      "Lo Studio offre consulenza e assistenza in materia di diritto di famiglia attraverso la collaborazione con avvocati con specifiche competenze nel settore.",
    punti: [
      "Separazione e divorzio.",
      "Affidamento e mantenimento dei figli.",
      "Responsabilità genitoriale.",
      "Tutela dei minori.",
      "Modifica delle condizioni di separazione e divorzio.",
    ],
  },
  {
    titolo: "Risarcimento del danno e recupero crediti",
    intro:
      "Assistenza per la tutela dei diritti patrimoniali e per il conseguimento del risarcimento dei danni, anche attraverso collaborazioni professionali.",
    punti: [
      "Risarcimento del danno.",
      "Sinistri stradali.",
      "Recupero crediti.",
      "Tutela dei diritti patrimoniali.",
    ],
  },
  {
    titolo: "Diritto previdenziale e assistenziale",
    intro:
      "Lo Studio offre consulenza in materia previdenziale e assistenziale attraverso la collaborazione con professionisti dotati di specifiche competenze nel settore.",
    punti: [
      "Riconoscimento dell'invalidità civile.",
      "Prestazioni previdenziali e assistenziali.",
      "Tutela dei diritti in materia previdenziale.",
      "Controversie relative alle prestazioni riconosciute dagli enti competenti.",
    ],
  },
];

const AreeDiAttivita = () => {
  return (
    <div className="space-y-20 md:space-y-24">
      <article className="space-y-8">
        <div className="border-b border-neutral-200 pb-6 md:pb-8">
          <h2 className="font-serif text-3xl font-light tracking-tight text-[#121010] md:text-4xl">
            Diritto Penale
          </h2>

          <p className="mt-4 font-serif text-xl font-light leading-snug text-[#121010] md:text-2xl">
            Assistenza e difesa in ogni fase del percorso giudiziario.
          </p>

          <p className="mt-4 max-w-4xl text-base font-light leading-relaxed text-neutral-700 md:text-lg">
            L&apos;assistenza viene offerta sia alle persone sottoposte a
            indagini o imputate, sia alle persone offese dal reato,
            accompagnandole nelle diverse fasi della vicenda giudiziaria.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {fasiPenali.map((fase) => (
            <div
              key={fase.numero}
              className="relative overflow-hidden rounded-sm border border-neutral-300/90 bg-white p-6 pb-16 md:p-7 md:pb-20"
            >
              <div className="relative z-10">
                <div className="mb-3 border-b border-neutral-200 pb-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A62436]">
                    Fase {fase.numero}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-normal leading-snug text-[#121010] md:text-2xl">
                    {fase.titolo}
                  </h3>
                </div>

                {fase.descrizione && (
                  <p className="mb-4 text-sm font-normal leading-relaxed text-neutral-700 md:text-base">
                    {fase.descrizione}
                  </p>
                )}

                <ul className="space-y-2.5 text-sm font-light leading-relaxed text-neutral-800 md:text-base">
                  {fase.punti.map((punto) => (
                    <li key={punto} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A62436]" />
                      <span>{punto}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Numero molto grande in basso */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none font-serif text-7xl font-light leading-none text-[#A62436]/15 md:text-8xl absolute right-4 bottom-1 z-0"
              >
                {fase.numero}
              </span>
            </div>
          ))}
        </div>
      </article>

      {/* =====================================================================
          02. COLPA MEDICA E RESPONSABILITÀ PENALE SANITARIA
         ===================================================================== */}
      <article className="space-y-8 border-t border-neutral-200 pt-14 md:pt-16">
        <div className="max-w-4xl space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#A62436]/50" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A62436]">
              Responsabilità Sanitaria
            </span>
          </div>

          <h2 className="font-serif text-2xl font-light tracking-tight text-[#121010] md:text-4xl">
            Colpa Medica e Responsabilità Penale Sanitaria
          </h2>

          <p className="font-serif text-lg font-normal leading-snug text-[#121010] md:text-xl">
            La tutela dei diritti e la responsabilità nell&apos;esercizio della
            professione sanitaria
          </p>

          <div className="space-y-4 pt-2 text-base font-light leading-relaxed text-neutral-700 md:text-lg">
            <p>
              L&apos;attività medica comporta un elevato livello di
              responsabilità, poiché ogni decisione professionale può incidere
              direttamente sulla salute e sulla vita delle persone.
            </p>
            <p>
              Quando una condotta sanitaria, caratterizzata da negligenza,
              imprudenza o imperizia, determina un evento lesivo, possono
              configurarsi profili di responsabilità penale, da accertare nel
              rispetto delle garanzie previste dall&apos;ordinamento.
            </p>
            <p>
              Lo Studio Legale Casale offre assistenza e tutela nell&apos;ambito
              dei procedimenti penali per responsabilità sanitaria, con
              attenzione sia alla posizione dei professionisti sanitari
              coinvolti sia ai diritti dei pazienti e dei loro familiari.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Ambiti di intervento */}
          <div className="rounded-sm border border-neutral-200/90 bg-white p-6 md:p-8 lg:col-span-7">
            <h3 className="mb-5 border-b border-neutral-200 pb-3 font-serif text-xl font-normal text-[#121010] md:text-2xl">
              Ambiti di intervento
            </h3>
            <ul className="space-y-3 text-sm font-light leading-relaxed text-neutral-800 md:text-base">
              {ambitiColpaMedica.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A62436]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Approccio attento e multidisciplinare */}
          <div className="flex flex-col justify-between rounded-sm border border-[#121010]/15 bg-[#A62436] p-6 text-[#fcfcfc] md:p-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="font-bold text-[10px] uppercase tracking-[0.24em] text-[#fcfcfc]">
                Metodo di Analisi
              </p>
              <h3 className="font-serif text-xl font-light text-[#fcfcfc] md:text-2xl">
                Un approccio attento e multidisciplinare
              </h3>
              <p className="text-sm leading-relaxed text-[#fcfcfc] md:text-base">
                I procedimenti per responsabilità medica richiedono
                un&apos;attenta valutazione degli aspetti giuridici e
                tecnico-scientifici della vicenda.
              </p>
              <p className="text-sm leading-relaxed text-[#fcfcfc] md:text-base">
                Per questo motivo, l&apos;attività di assistenza e difesa può
                richiedere il coinvolgimento di consulenti tecnici e
                professionisti con competenze medico-legali, al fine di
                approfondire le circostanze del caso e gli eventuali profili di
                responsabilità.
              </p>
              <p className="border-l-2 border-white pl-4 text-sm font-normal leading-relaxed text-[#fcfcfc] md:text-base">
                Ogni vicenda sanitaria merita un&apos;analisi approfondita,
                rigorosa e rispettosa dei diritti di tutte le persone coinvolte.
              </p>
            </div>

            <div className="mt-8 border-t border-white/15 pt-5">
              <p className="text-xs font-semibold leading-relaxed text-[#fcfcfc] md:text-sm">
                Per ricevere informazioni o richiedere un appuntamento è
                possibile contattare lo Studio Legale Casale.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* =====================================================================
          03. ULTERIORI AMBITI (Ambiti complementari in collaborazione)
         ===================================================================== */}
      <article className="space-y-8 border-t border-neutral-200 pt-14 md:pt-16">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#A62436]/50" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A62436]">
              Collaborazioni Specialistiche
            </span>
          </div>

          <h2 className="font-serif text-2xl font-light tracking-tight text-[#121010] md:text-3xl">
            Ulteriori Ambiti
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {ulterioriAmbiti.map((ambito) => (
            <div
              key={ambito.titolo}
              className="flex flex-col justify-between rounded-sm border border-neutral-200/80 bg-white p-6"
            >
              <div>
                <h3 className="border-b border-neutral-200/70 pb-3 font-serif text-xl font-normal text-[#121010]">
                  {ambito.titolo}
                </h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-neutral-700">
                  {ambito.intro}
                </p>
                <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#121010]/70">
                  Ambiti di intervento
                </p>
                <ul className="mt-3 space-y-2 text-sm font-light text-neutral-800">
                  {ambito.punti.map((punto) => (
                    <li key={punto} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A62436]" />
                      <span>{punto}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 text-center md:text-left">
          <ArrowLink linkName="Contatta lo studio" linkUrl="/contatti" />
        </div>
      </article>
    </div>
  );
};

export default AreeDiAttivita;
