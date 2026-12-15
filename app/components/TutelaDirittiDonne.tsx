import ArrowLink from "./ArrowLink";

const categorieSegnali = [
  {
    numero: "01",
    etichetta: "Campanello d'allarme",
    titolo: "La gelosia che diventa controllo",
    punti: [
      "Pretendere di conoscere continuamente dove ti trovi e con chi sei.",
      "Controllare il telefono, i messaggi e le conversazioni.",
      "Pretendere di conoscere ogni dettaglio della tua giornata.",
      "Reagire con rabbia quando trascorri del tempo senza il partner.",
    ],
  },
  {
    numero: "02",
    etichetta: "Campanello d'allarme",
    titolo: "La limitazione della libertà personale",
    punti: [
      "Impedirti o cercare di impedirti di frequentare amici e familiari.",
      "Criticare o vietarti di indossare determinati abiti.",
      "Decidere come devi comportarti, vestirti o apparire.",
      "Pretendere che tu sia sempre presente e disponibile.",
      "Farti sentire in colpa quando desideri uno spazio personale.",
    ],
  },
  {
    numero: "03",
    etichetta: "Campanello d'allarme",
    titolo: "La violenza psicologica e l'intimidazione",
    punti: [
      "Sminuire continuamente il tuo valore.",
      "Umiliarti, offenderti o attribuirti ogni responsabilità.",
      "Minacciarti, anche indirettamente.",
      "Alternare comportamenti affettuosi a episodi di aggressività.",
      "Indurti a modificare le tue abitudini per evitare reazioni di rabbia.",
    ],
  },
  {
    numero: "04",
    etichetta: "Campanello d'allarme",
    titolo: "La persecuzione e il controllo dopo la fine della relazione",
    punti: [
      "Telefonate e messaggi insistenti e indesiderati.",
      "Pedinamenti e appostamenti.",
      "Contatti continui nonostante la tua richiesta di interromperli.",
      "Minacce o intimidazioni dopo la decisione di interrompere la relazione.",
    ],
  },
];

const reatiPrincipali = [
  {
    norma: "Art. 572 c.p.",
    titolo: "Maltrattamenti contro familiari e conviventi",
    descrizione:
      "Condotte abituali di violenza fisica o psicologica, umiliazione, sopraffazione e vessazione poste in essere nei confronti di un familiare o di una persona convivente.",
  },
  {
    norma: "Art. 612-bis c.p.",
    titolo: "Atti persecutori – stalking",
    descrizione:
      "Condotte reiterate di minaccia o molestia che provocano nella vittima un grave e perdurante stato di ansia o paura, un fondato timore per la propria incolumità o quella di una persona vicina, oppure la costringono ad alterare proprie abitudini di vita.",
  },
  {
    norma: "Art. 609-bis c.p.",
    titolo: "Violenza sessuale",
    descrizione:
      "Atti sessuali compiuti in presenza delle condizioni previste dalla legge, in particolare mediante violenza, minaccia o abuso di autorità, oppure approfittando delle condizioni di inferiorità fisica o psichica della persona offesa.",
  },
  {
    norma: "Artt. 582 e ss. c.p.",
    titolo: "Lesioni personali",
    descrizione:
      "Condotte che provocano una lesione personale, con conseguenze sulla salute fisica o psichica della vittima.",
  },
  {
    norma: "Art. 612 c.p.",
    titolo: "Minaccia",
    descrizione:
      "La condotta di chi prospetta ad altri un danno ingiusto, nei casi e alle condizioni previste dalla legge.",
  },
];

const formeAssistenza = [
  "Un primo colloquio per ascoltare e ricostruire la vicenda.",
  "Una valutazione giuridica dei comportamenti subiti.",
  "Informazioni sui diritti della persona offesa e sugli strumenti di protezione previsti dalla legge.",
  "Assistenza nella predisposizione e nella redazione della denuncia-querela, quando ne ricorrano i presupposti.",
  "Assistenza nelle successive fasi delle indagini e del procedimento penale.",
  "Valutazione delle iniziative necessarie per tutelare la sicurezza e i diritti della persona offesa.",
];

const reatiPatrocinioDeroga = [
  "Maltrattamenti contro familiari e conviventi (art. 572 c.p.).",
  "Violenza sessuale (art. 609-bis c.p.).",
  "Atti sessuali con minorenne (art. 609-quater c.p.).",
  "Violenza sessuale di gruppo (art. 609-octies c.p.).",
  "Atti persecutori – stalking (art. 612-bis c.p.).",
  "Altre specifiche fattispecie espressamente indicate dalla norma.",
];

export default function TutelaDirittiDonne() {
  return (
    <div className="space-y-14 sm:space-y-20 md:space-y-24">
      {/* =====================================================================
          01. RICONOSCERE I SEGNALI
         ===================================================================== */}
      <article className="space-y-6 sm:space-y-8">
        <div className="border-b border-neutral-200 pb-6 md:pb-8">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#A62436]/50" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A62436]">
              Tutela dei Diritti delle Donne
            </span>
          </div>

          <h2 className="mt-3 font-serif text-2xl font-light tracking-tight text-[#121010] sm:text-3xl md:text-4xl">
            La violenza non inizia sempre con uno schiaffo.
          </h2>

          <div className="mt-4 max-w-4xl space-y-3.5 text-sm font-light leading-relaxed text-neutral-700 sm:text-base md:text-lg">
            <p>
              A volte inizia lentamente, attraverso comportamenti che possono
              sembrare manifestazioni di gelosia, attenzioni eccessive o
              semplici richieste d&apos;amore.
            </p>
            <p>
              In una relazione, però, l&apos;amore non dovrebbe mai trasformarsi
              in controllo, limitazione della libertà o paura.
            </p>
            <p>
              Ci sono segnali che è importante imparare a riconoscere, perché
              possono rappresentare l&apos;inizio di una dinamica di
              sopraffazione e violenza.
            </p>
          </div>
        </div>

        <div className="max-w-4xl space-y-2.5 sm:space-y-3">
          <h3 className="font-serif text-xl font-normal text-[#121010] sm:text-2xl md:text-3xl">
            Riconoscere i segnali: quando il controllo non è amore
          </h3>
          <p className="text-sm font-light leading-relaxed text-neutral-700 sm:text-base md:text-lg">
            Non poter scegliere liberamente come vestirsi. Dover giustificare
            ogni spostamento. Sentirsi in colpa per aver trascorso del tempo con
            amici o familiari. Sono soltanto alcuni esempi di comportamenti che
            non devono essere sottovalutati.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 md:gap-8">
          {categorieSegnali.map((categoria) => (
            <div
              key={categoria.numero}
              className="relative overflow-hidden rounded-sm border border-neutral-300/90 bg-white p-5 pb-14 sm:p-6 sm:pb-16 md:p-7 md:pb-20"
            >
              <div className="relative z-10">
                <div className="mb-3 border-b border-neutral-200 pb-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A62436]">
                    {categoria.etichetta} {categoria.numero}
                  </span>
                  <h4 className="mt-1 font-serif text-lg font-normal leading-snug text-[#121010] sm:text-xl md:text-2xl">
                    {categoria.titolo}
                  </h4>
                </div>

                <ul className="space-y-2.5 text-sm font-light leading-relaxed text-neutral-800 md:text-base">
                  {categoria.punti.map((punto) => (
                    <li key={punto} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A62436]" />
                      <span>{punto}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/*   <span
                aria-hidden="true"
                className="pointer-events-none select-none font-serif text-6xl font-light leading-none text-[#A62436]/15 sm:text-7xl md:text-8xl absolute right-4 bottom-1 z-0"
              >
                {categoria.numero}
              </span> */}
            </div>
          ))}
        </div>

        <p className="max-w-4xl rounded-sm border border-neutral-200 bg-white p-4 text-sm font-light leading-relaxed text-neutral-700 sm:p-5 md:text-base">
          Questi comportamenti, considerati nel loro insieme e in relazione alle
          circostanze concrete, possono rappresentare campanelli d&apos;allarme.
          Non costituiscono automaticamente un reato, ma meritano attenzione e,
          quando necessario, una valutazione professionale.
        </p>
      </article>

      {/* =====================================================================
          02. QUANDO LA VIOLENZA DIVENTA REATO
         ===================================================================== */}
      <article className="space-y-6 border-t border-neutral-200 pt-10 sm:space-y-8 sm:pt-14 md:pt-16">
        <div className="max-w-4xl space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#A62436]/50" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A62436]">
              Profili Penali
            </span>
          </div>

          <h2 className="font-serif text-2xl font-light tracking-tight text-[#121010] sm:text-3xl md:text-4xl">
            Quando la violenza diventa reato
          </h2>

          <p className="text-sm font-light leading-relaxed text-neutral-700 sm:text-base md:text-lg">
            La violenza contro le donne può assumere diverse forme.
            L&apos;ordinamento prevede specifiche fattispecie di reato per
            tutelare la libertà, l&apos;integrità fisica e psicologica e la
            dignità della persona. Tra i principali reati rientrano:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {reatiPrincipali.map((reato) => (
            <div
              key={reato.titolo}
              className="rounded-sm border border-neutral-300/90 bg-white p-5 sm:p-6"
            >
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A62436]">
                {reato.norma}
              </span>
              <h3 className="mt-1.5 border-b border-neutral-200 pb-3 font-serif text-lg font-normal leading-snug text-[#121010] sm:text-xl">
                {reato.titolo}
              </h3>
              <p className="mt-3.5 text-sm font-light leading-relaxed text-neutral-700">
                {reato.descrizione}
              </p>
            </div>
          ))}
        </div>

        <p className="max-w-4xl text-sm font-light leading-relaxed text-neutral-700 md:text-base">
          Possono inoltre venire in rilievo altre fattispecie di reato, a
          seconda delle modalità e delle circostanze della vicenda.
        </p>
      </article>

      {/* =====================================================================
          03. ASSISTENZA LEGALE E SUPPORTO PSICOLOGICO
         ===================================================================== */}
      <article className="space-y-6 border-t border-neutral-200 pt-10 sm:space-y-8 sm:pt-14 md:pt-16">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="space-y-5 rounded-sm border border-neutral-200/90 bg-white p-5 sm:space-y-6 sm:p-6 md:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#A62436]/50" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A62436]">
                  Ascolto e Tutela Legale
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-light tracking-tight text-[#121010] md:text-3xl">
                Non è necessario affrontare tutto da sola
              </h2>
            </div>

            <div className="space-y-3.5 text-sm font-light leading-relaxed text-neutral-700 md:text-base">
              <p>
                Non sempre è facile comprendere se i comportamenti subiti
                abbiano rilevanza penale. Spesso la donna tende a minimizzare
                ciò che accade, a giustificare il comportamento del partner o a
                chiedersi se quello che sta vivendo sia davvero abbastanza grave
                da chiedere aiuto.
              </p>
              <p>
                Non occorre attendere che la situazione degeneri per rivolgersi
                a un professionista.
              </p>
              <p>
                Lo Studio Legale Casale offre ascolto e assistenza legale sin
                dal primo momento, anche attraverso una semplice consulenza
                preliminare, finalizzata a ricostruire i fatti e valutare
                l&apos;eventuale sussistenza di profili di rilevanza penale.
              </p>
            </div>

            <div className="border-t border-neutral-200 pt-5">
              <h3 className="mb-3.5 font-serif text-lg font-normal text-[#121010] sm:text-xl">
                L&apos;assistenza può comprendere:
              </h3>
              <ul className="space-y-2.5 text-sm font-light leading-relaxed text-neutral-800 md:text-base">
                {formeAssistenza.map((voce) => (
                  <li key={voce} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A62436]" />
                    <span>{voce}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="border-l-2 border-[#A62436] pl-4 text-sm font-normal leading-relaxed text-neutral-800 md:text-base">
              Chiedere una consulenza non significa necessariamente aver già
              deciso di presentare una denuncia o una querela. Significa poter
              comprendere la propria situazione e conoscere le possibilità di
              tutela.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-sm border border-[#121010]/15 bg-[#A62436] p-5 text-[#fcfcfc] sm:p-6 md:p-8 lg:sticky lg:top-28 lg:col-span-5">
            <div className="space-y-4">
              <p className="font-bold text-[10px] uppercase tracking-[0.24em] text-[#fcfcfc]">
                Accompagnamento Emotivo
              </p>
              <h3 className="font-serif text-xl font-light text-[#fcfcfc] md:text-2xl">
                Il supporto psicologico: un percorso che non ti lascia sola
              </h3>
              <p className="text-sm leading-relaxed text-[#fcfcfc] md:text-base">
                Affrontare una situazione di violenza può comportare conseguenze
                profonde sul piano emotivo e psicologico.
              </p>
              <p className="text-sm leading-relaxed text-[#fcfcfc] md:text-base">
                Per questo motivo, lo Studio si avvale della collaborazione di
                professionisti psicologi, che possono offrire alla persona
                offesa uno spazio di ascolto e un supporto qualificato durante
                il percorso di tutela.
              </p>
              <p className="border-l-2 border-white pl-4 text-sm font-normal leading-relaxed text-[#fcfcfc] md:text-base">
                La protezione della persona non riguarda soltanto gli aspetti
                giuridici: è importante che chi subisce violenza possa sentirsi
                ascoltato, sostenuto e accompagnato anche sul piano psicologico.
              </p>
            </div>

            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="text-xs font-semibold leading-relaxed text-[#fcfcfc] md:text-sm">
                Un percorso integrato che unisce tutela legale e ascolto
                qualificato in ogni fase.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* =====================================================================
          04. GRATUITO PATROCINIO E CONTATTI DI EMERGENZA
         ===================================================================== */}
      <article className="space-y-6 border-t border-neutral-200 pt-10 sm:space-y-8 sm:pt-14 md:pt-16">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="space-y-5 rounded-sm border border-neutral-300/90 bg-white p-5 sm:p-6 md:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#A62436]/50" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A62436]">
                  Accesso alla Giustizia
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-light tracking-tight text-[#121010] md:text-3xl">
                Il gratuito patrocinio: difendere i propri diritti anche senza
                limiti di reddito
              </h2>
            </div>

            <p className="text-sm font-light leading-relaxed text-neutral-700 md:text-base">
              La condizione economica non deve rappresentare un ostacolo
              all&apos;accesso alla giustizia. La legge prevede, per alcune
              specifiche categorie di reati, la possibilità per la persona
              offesa di accedere al patrocinio a spese dello Stato anche in
              deroga ai limiti ordinari di reddito.
            </p>

            <p className="text-sm font-light leading-relaxed text-neutral-700 md:text-base">
              In particolare, l&apos;art. 76, comma 4-ter, del D.P.R. 115/2002
              prevede questa possibilità per le persone offese da determinati
              reati, tra cui:
            </p>

            <ul className="space-y-2 text-sm font-light leading-relaxed text-neutral-800 md:text-base">
              {reatiPatrocinioDeroga.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A62436]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 border-t border-neutral-200 pt-4 text-sm font-light leading-relaxed text-neutral-700 md:text-base">
              <p className="font-normal text-[#121010]">Che cosa significa?</p>
              <p>
                Per le persone offese dai reati espressamente individuati dalla
                disposizione, l&apos;ammissione al patrocinio a spese dello
                Stato può avvenire anche senza rispettare il limite reddituale
                ordinariamente previsto.
              </p>
              <p>
                Lo Studio offre assistenza anche nella valutazione dei
                presupposti per l&apos;accesso al beneficio e nella
                predisposizione della domanda.
              </p>
            </div>
          </div>

          <div className="space-y-5 sm:space-y-6 lg:sticky lg:top-28 lg:col-span-5">
            <div className="space-y-4 rounded-sm border border-neutral-300/90 bg-white p-5 sm:p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#A62436]/50" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A62436]">
                  Non Sei Sola: Chiedi Aiuto
                </span>
              </div>

              <h3 className="font-serif text-xl font-normal text-[#121010] sm:text-2xl">
                1522 – Numero nazionale antiviolenza e stalking
              </h3>

              <p className="text-sm font-light leading-relaxed text-neutral-700 md:text-base">
                Il 1522 è un servizio pubblico gratuito, attivo 24 ore su 24,
                tutti i giorni dell&apos;anno, che accoglie le richieste di
                aiuto e sostegno delle donne vittime di violenza e stalking.
              </p>

              <p className="text-sm font-light leading-relaxed text-neutral-700 md:text-base">
                È possibile contattarlo telefonicamente oppure attraverso la
                chat disponibile sul sito ufficiale.
              </p>

              <p className="rounded-sm border border-[#A62436]/30 bg-[#A62436]/[0.04] p-4 text-sm font-normal leading-relaxed text-[#121010]">
                In caso di pericolo immediato, è necessario chiamare il{" "}
                <span className="font-semibold text-[#A62436]">112</span>.
              </p>
            </div>

            <div className="space-y-3 rounded-sm border border-neutral-300/90 bg-white p-5 sm:p-6 md:p-8">
              <p className="font-serif text-lg font-normal text-[#121010]">
                Ogni donna ha diritto di vivere libera, senza paura.
              </p>
              <p className="text-sm font-light leading-relaxed text-neutral-700">
                Lo Studio Legale Casale offre ascolto, consulenza e assistenza
                legale alle donne che desiderano conoscere i propri diritti e
                individuare gli strumenti più adeguati per tutelarsi. Il primo
                passo può essere semplicemente quello di parlarne.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2 text-center sm:pt-4 md:text-left">
          <ArrowLink linkName="Richiedi una consulenza" linkUrl="/contatti" />
        </div>
      </article>
    </div>
  );
}
