import ArrowLink from "./ArrowLink";

const pilastriTutela = [
  {
    numero: "01",
    titolo: "Riconoscere i segnali",
    descrizione:
      "Gelosia che diventa controllo, limitazione della libertà personale, violenza psicologica e persecuzione: imparare a cogliere i campanelli d'allarme prima che la situazione degeneri.",
  },
  {
    numero: "02",
    titolo: "Tutela penale e ascolto",
    descrizione:
      "Dalla consulenza preliminare alla redazione della denuncia-querela fino all'assistenza nel procedimento (artt. 572, 612-bis, 609-bis, 582 e 612 c.p.), anche con supporto psicologico.",
  },
  {
    numero: "03",
    titolo: "Gratuito patrocinio",
    descrizione:
      "Accesso al patrocinio a spese dello Stato anche in deroga ai limiti ordinari di reddito per i reati previsti dall'art. 76, comma 4-ter, del D.P.R. 115/2002.",
  },
];

export default function TutelaDirittiDonneHome() {
  return (
    <section
      aria-labelledby="tutela-donne-home-heading"
      className="relative z-20 border-t border-neutral-900/15 bg-white px-6 py-12 text-neutral-950 md:px-16 md:py-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Intestazione superiore */}
        <div className="mb-12 border-b border-neutral-900/15 pb-8 lg:mb-14">
          <span className="mb-3 block font-mono text-xs font-semibold uppercase tracking-[0.3em] text-[#781826]">
            Tutela dei diritti delle donne
          </span>
          <h2
            id="tutela-donne-home-heading"
            className="max-w-3xl font-serif text-3xl leading-[1.12] tracking-tight text-[#121010] sm:text-4xl md:text-[3.25rem]"
          >
            La violenza non ha sempre un segno visibile
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Box cremisi a sinistra */}
          <aside className="rounded-sm border border-[#121010]/15 bg-[#A62436] p-6 text-[#fcfcfc] sm:p-8 lg:sticky lg:top-28 lg:col-span-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#fcfcfc]/90">
              Non sei sola: chiedi aiuto
            </p>

            <h3 className="mt-2 font-serif text-2xl font-light leading-snug text-[#fcfcfc]">
              1522 – Numero nazionale antiviolenza e stalking
            </h3>

            <p className="mt-4 text-sm font-light leading-relaxed text-[#fcfcfc]/95 sm:text-base">
              Servizio pubblico gratuito attivo 24 ore su 24, tutti i giorni
              dell&apos;anno, tramite telefono o chat sul sito ufficiale.
            </p>

            <div className="mt-5 rounded-sm border border-white/25 bg-[#781826] p-4">
              <p className="text-sm font-medium leading-relaxed text-[#fcfcfc]">
                In caso di pericolo immediato, chiama il{" "}
                <span className="font-semibold underline decoration-white/60 underline-offset-4">
                  112
                </span>
                .
              </p>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/20 pt-5 text-sm font-light leading-relaxed text-[#fcfcfc]/95">
              <p className="border-l-2 border-white pl-4 font-normal text-[#fcfcfc] text-justify ">
                Supporto psicologico integrato e valutazione del gratuito
                patrocinio anche senza limiti di reddito nei casi previsti dalla
                legge.
              </p>
            </div>
          </aside>

          {/* Colonna destra: introduzione + blocchi impilati */}
          <div className="space-y-6 lg:col-span-7">
            <p className="text-[15px] font-light leading-[1.85] text-neutral-700 sm:text-base">
              In una relazione l&apos;amore non dovrebbe mai trasformarsi in
              controllo, limitazione della libertà o paura. Lo Studio Legale
              Casale offre ascolto, consulenza e tutela legale sin dal primo
              momento, senza che sia necessario affrontare tutto da sola.
            </p>

            <div className="space-y-4">
              {pilastriTutela.map((pilastro) => (
                <div
                  key={pilastro.numero}
                  className="rounded-sm border border-neutral-900/15 bg-white p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A62436]">
                      {pilastro.numero}
                    </span>
                    <h3 className="font-serif text-xl font-normal text-[#121010]">
                      {pilastro.titolo}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm font-light leading-[1.75] text-neutral-600 sm:text-[15px]">
                    {pilastro.descrizione}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
              <p className="text-sm font-light text-neutral-600">
                Ogni donna ha diritto di vivere libera, senza paura.
              </p>

              <ArrowLink
                linkName="Approfondisci la tutela"
                linkUrl="/tutela-dei-diritti-delle-donne"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
