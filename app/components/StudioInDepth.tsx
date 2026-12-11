import Image from "next/image";
import ArrowLink from "./ArrowLink";

export const StudioInDepth = () => {
  return (
    <section className="w-full bg-[#fcfcfc] text-[#1a1a1a]">
      <div className="mx-auto max-w-6xl">
        {/* Header stile ModernizedImageText */}
        <div className="mb-6 text-left md:mb-10">
          <h1 className="font-serif text-2xl font-light leading-[1.45] tracking-tight text-[#121010] md:text-[2.1rem]">
            Sono l&apos;Avvocata Alessandra Casale, esercito la professione
            forense nell&apos;ambito del Foro di Salerno
          </h1>
        </div>

        {/* Prima parte del testo */}
        <div className="space-y-6 hyphens-none text-justify">
          <p className="text-lg font-light leading-relaxed text-neutral-800">
            Ho scelto di interpretare la professione di avvocato come un impegno
            che va oltre la dimensione strettamente giuridica. Credo, infatti,
            che dietro ogni controversia, ogni procedimento e ogni richiesta di
            assistenza ci sia una persona con una storia, esigenze e aspettative
            che meritano attenzione.
          </p>
          <p className="text-lg font-light leading-relaxed text-neutral-800">
            Il mio lavoro parte dall&apos;ascolto: comprendere a fondo la
            situazione di chi si rivolge a me è il primo passo per individuare
            il percorso giuridico più adeguato.
          </p>
        </div>

        {/* SEZIONE AFFIANCATA: Foto a sinistra, testo a destra */}
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-12 md:py-6">
          {/* Foto a sinistra (5 colonne) */}
          <div className="md:col-span-5">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-sm bg-neutral-100 shadow-sm md:max-w-none">
              <Image
                src="/casale.jpeg"
                fill
                alt="Avvocata iscritta all'Ordine degli Avvocati di Salerno"
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </div>
            <p className="mt-3 text-left text-xs tracking-wide text-neutral-500">
              Ordine degli Avvocati di Salerno
            </p>
          </div>

          {/* Testo a destra (7 colonne) */}
          <div className="space-y-6 hyphens-none text-justify md:col-span-7">
            <p className="text-lg font-light leading-relaxed text-neutral-800">
              Mi occupo di assistenza e consulenza legale in diversi ambiti, con
              particolare attenzione al diritto penale, alla tutela della
              persona e al diritto di famiglia.
            </p>
            <p className="text-lg font-light leading-relaxed text-neutral-800">
              Nel mio esercizio professionale cerco di coniugare preparazione
              giuridica, determinazione e sensibilità umana, nella convinzione
              che la competenza debba sempre accompagnarsi alla capacità di
              comprendere le esigenze concrete dell&apos;assistito.
            </p>
            <p className="text-lg font-light leading-relaxed text-neutral-800">
              Ritengo fondamentale che ogni cliente sia informato, coinvolto e
              consapevole delle scelte da compiere. Per questo motivo, il mio
              impegno non si esaurisce nella gestione della singola pratica, ma
              si traduce in un accompagnamento costante durante le diverse fasi
              del percorso e, quando necessario, anche successivamente.
            </p>
            <p className="text-lg font-light leading-relaxed text-neutral-800">
              Credo in una professione fatta di responsabilità, presenza e
              dedizione, nella quale il rapporto con il cliente si costruisce
              attraverso la fiducia e si alimenta con la trasparenza.
            </p>
          </div>
        </div>

        {/* Seconda parte del testo: Sedi, Formazione e Abilitazioni */}
        <div className="space-y-6 hyphens-none text-justify">
          <p className="border-l-2 border-[#6b2737] pl-5 text-lg font-medium leading-relaxed text-neutral-900">
            Perché il mio compito non è soltanto affrontare una questione
            giuridica, ma offrire alle persone un riferimento professionale al
            quale affidare la propria storia.
          </p>

          <div className="mt-8 space-y-8 border-t border-neutral-500 pt-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <figure className="space-y-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-neutral-100 shadow-sm">
                  <Image
                    src="/studio.jpeg"
                    fill
                    alt='Sede a Salerno, "indirizzo indicativo"'
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 480px"
                  />
                </div>
                <figcaption className="border-l-2 border-[#6b2737]/60 pl-3 text-left text-xs tracking-wide text-neutral-500">
                  Sede a Salerno, &quot;indirizzo indicativo&quot;
                </figcaption>
              </figure>

              <figure className="space-y-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-neutral-100 shadow-sm">
                  <Image
                    src="/studio.jpeg"
                    fill
                    alt='Sede ad Avellino, "indirizzo indicativo"'
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 480px"
                  />
                </div>
                <figcaption className="border-l-2 border-[#6b2737]/60 pl-3 text-left text-xs tracking-wide text-neutral-500">
                  Sede ad Avellino, &quot;indirizzo indicativo&quot;
                </figcaption>
              </figure>
            </div>

            <div className="space-y-5 text-base font-light leading-relaxed text-neutral-800 md:text-lg">
              <p>
                Ho conseguito la laurea in Giurisprudenza presso
                l&apos;Università degli Studi di Salerno, con sede a Fisciano,
                discutendo una tesi in materia di esecuzione penale dal titolo
                <span className="italic">
                  {" "}
                  “Le garanzie dell&apos;individuo nell&apos;esecuzione penale”
                </span>
                .
              </p>
              <p>
                Nel corso della mia formazione professionale ho approfondito la
                materia penalistica, frequentando il corso di formazione per
                difensori d&apos;ufficio e quello specifico per la difesa
                d&apos;ufficio davanti agli organi giudiziari minorili.
              </p>
              <p>
                Sono inoltre iscritta negli elenchi degli avvocati ammessi al
                patrocinio a spese dello Stato in materia penale.
              </p>
              <p>
                Dedico particolare attenzione alla formazione e
                all&apos;aggiornamento professionale, attraverso la
                partecipazione a corsi e percorsi di approfondimento, nella
                consapevolezza che lo studio costante sia parte integrante
                dell&apos;esercizio della professione forense.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioInDepth;
