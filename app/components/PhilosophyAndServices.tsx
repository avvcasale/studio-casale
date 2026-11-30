const valoriStudio = [
  {
    numero: "01",
    parola: "Ascolto",
    descrizione:
      "Ogni assistito ha una storia diversa. Dedico attenzione alla comprensione delle sue esigenze, delle sue preoccupazioni e delle sue aspettative.",
  },
  {
    numero: "02",
    parola: "Competenza",
    descrizione:
      "Affronto ogni questione con serietà, preparazione e attenzione, individuando le strategie giuridiche più adeguate al caso concreto.",
  },
  {
    numero: "03",
    parola: "Fiducia",
    descrizione:
      "Credo nella trasparenza, nella chiarezza delle informazioni e nella condivisione delle scelte. Il cliente deve sentirsi coinvolto e consapevole in ogni fase.",
  },
  {
    numero: "04",
    parola: "Presenza",
    descrizione:
      "Al centro del lavoro vi è la persona, con la sua storia, le sue esigenze e il diritto di ricevere un'assistenza attenta, competente e consapevole.",
  },
];

export default function PhilosophyAndServices() {
  return (
    <section className="relative z-20 bg-white px-6 py-12 text-neutral-950 md:px-16 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-[0.3em] text-[#781826] font-semibold font-mono block mb-3">
              Lo studio
            </span>
            <h2 className="max-w-md font-serif text-3xl leading-[1.12] tracking-tight sm:text-4xl md:text-[3.25rem]">
              Assistenza legale fondata sull&apos;ascolto
            </h2>

            <div className="mt-9 space-y-5 text-justify text-[15px] leading-[1.85] text-neutral-700 sm:text-base">
              <p>
                Lo Studio Legale Casale svolge la propria attività
                principalmente nell&apos;ambito del diritto penale, offrendo
                assistenza e difesa in tutte le fasi del percorso giudiziario.
              </p>
              <p>
                Accanto all&apos;attività penalistica, offre consulenza e
                assistenza in ulteriori settori del diritto, grazie a una rete
                di professionisti con competenze specifiche.
              </p>
              <p>
                Al centro del lavoro vi è la persona, con la sua storia e il
                diritto di ricevere un&apos;assistenza attenta, competente e
                consapevole.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.3em] text-[#781826] font-semibold font-mono block mb-3">
              I valori che guidano il mio lavoro
            </span>

            <div className="border-neutral-900/15">
              {valoriStudio.map((valore) => (
                <div
                  key={valore.numero}
                  className="group grid grid-cols-1 gap-2 border-b border-neutral-900/15 py-5 sm:grid-cols-[150px_1fr] sm:gap-5 sm:py-8 last:border-b-0"
                >
                  <h3 className="font-serif text-xl leading-tight text-neutral-950 sm:text-[1.35rem]">
                    {valore.parola}
                  </h3>
                  <p className="text-justify text-sm leading-[1.75] text-neutral-600 sm:col-start-2 sm:text-[15px]">
                    {valore.descrizione}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
